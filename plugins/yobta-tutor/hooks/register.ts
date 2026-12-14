import type { EngineInterface, Register } from 'claude-code'

const CONFIG = '.yobta/tutor.json'

/** Git's own listing skips ignored files, other worktrees and nested repositories. */
const SEARCH = ['git', 'ls-files', '-z', '-co', '--exclude-standard', '--full-name', `:(top,glob)**/${CONFIG}`]
const CHECKOUT = ['git', 'rev-parse', '--show-toplevel', '--git-common-dir']

/** A skill is named `skill` or `plugin:skill`. No other form has a correction. */
const SKILL = /^[\p{L}\p{N}_-][\p{L}\p{N}_.-]*(:[\p{L}\p{N}_-][\p{L}\p{N}_.-]*)?$/u

/** Something the operator can fix. The message names the problem and never quotes a file. */
class Fault extends Error {}

/** One correction that exists but cannot be used. */
class Unreadable extends Fault {
  file: string
  reason: string
  constructor(file: string, reason: string) {
    super(`correction could not be read: ${file} (${reason})`)
    this.file = file
    this.reason = reason
  }
}

/** The code of a system error, which Claude Code puts after the path, as in `$.fs.read(path) failed: EACCES`. */
const codeOf = (error: unknown) => /.*\b(E[A-Z]{2,})\b/s.exec(String(error))?.[1]

const isMissing = (error: unknown) => ['ENOENT', 'ENOTDIR'].includes(codeOf(error) ?? '')

const REASONS: Record<string, string> = {
  EACCES: 'Permission denied', EPERM: 'Permission denied', ENOENT: 'No such file or directory',
}

const reasonOf = (error: unknown) => {
  const code = codeOf(error) ?? 'it cannot be opened'
  return REASONS[code] ?? code
}

/** Turn an error into a fault that says what went wrong and why. */
const blame = (problem: string) => (error: unknown): never => {
  throw new Fault(`${problem} (${reasonOf(error)})`)
}

/** What a path leads to and where, or `undefined` if nothing is there. Without `realPath`, a symlink leads nowhere. */
const look = ($: EngineInterface, path: string) =>
  $.fs.stat(path, { resolve: true }).catch(error => {
    if (isMissing(error)) return undefined
    throw error
  })

/** A path with every symlink followed, or the path itself if nothing is there. */
const follow = async ($: EngineInterface, path: string) => (await look($, path))?.realPath ?? path

/** Whether a path without symlinks is in this checkout, outside `.git` and outside every nested repository. */
const isInside = async ($: EngineInterface, root: string, path: string) => {
  if (path === root) return true
  if (!path.startsWith(`${root}/`)) return false
  let place = root
  for (const part of path.slice(root.length + 1).split('/')) {
    place += `/${part}`
    // A case-insensitive disk opens the same directory as `.GIT`.
    if (part.toLowerCase() === '.git' || await look($, `${place}/.git`)) return false
  }
  return true
}

/** Order paths by depth and then by name. */
const closestFirst = (a: string, b: string) =>
  a.split('/').length - b.split('/').length || (a < b ? -1 : 1)

/** How many milliseconds a skill waits for its correction. */
const LIMIT = 5000

/** The outcome of some work, or a fault once the time is up. Claude Code does not limit the calls of a hook. */
const inTime = <T>($: EngineInterface, work: Promise<T>) => new Promise<T>((resolve, reject) => {
  const timer = $.clock.after(LIMIT, () =>
    reject(new Fault('corrections could not be looked up and read within 5 seconds: Git or the disk is too slow')))
  // After the time is up, neither the answer nor an error has an effect.
  work.then(resolve, reject).finally(() => timer.cancel())
})

/** What Git prints, or `undefined` if the program is missing or the directory belongs to no repository. */
const askGit = async ($: EngineInterface, cwd: string, command: string[]) => {
  const answer = await $.process.run(command, { cwd, timeoutMs: LIMIT, env: { LC_ALL: 'C' } }).catch(error => {
    if (codeOf(error) === 'ENOENT') return undefined
    throw new Fault(`config could not be looked up: git could not be run or took longer than 5 seconds in ${cwd}`)
  })
  if (!answer || answer.stderr.startsWith('fatal: not a git repository (or any')) return undefined
  if (answer.exitCode === 0) return answer.stdout
  throw new Fault(`config could not be looked up: git failed with exit code ${answer.exitCode} in ${cwd}`)
}

/** The root of the checkout around a directory and the repository it shares with its other worktrees. */
const findCheckout = async ($: EngineInterface, directory: string) => {
  const answer = await askGit($, directory, CHECKOUT)
  if (answer === undefined) return undefined
  const [root = '', repository = ''] = answer.split('\n')
  return {
    root: await follow($, root),
    repository: await follow($, repository.startsWith('/') ? repository : `${directory}/${repository}`),
  }
}

/** Without Git, only the starting directory and its immediate subdirectories count. */
const lookAround = async ($: EngineInterface, cwd: string, root: string) => {
  const blocked = (path: string) => blame(`config could not be looked up: ${path} could not be read`)
  if (!await isInside($, root, cwd).catch(blocked(cwd))) return undefined
  const configs = [CONFIG]
  for (const { name, kind } of await $.fs.list(root).catch(blocked(root))) {
    if (kind === 'dir' && await isInside($, root, `${root}/${name}`).catch(() => false)) configs.push(`${name}/${CONFIG}`)
  }
  return { root, configs }
}

/** The project's root and all its configs, or `undefined` outside the project the session was started in. */
const findConfigs = async ($: EngineInterface) => {
  // Git answers with a path relative to the real directory.
  const cwd = await follow($, await $.session.cwd())
  const start = await follow($, await $.session.root())
  const [active, started, listing] = await Promise.all([
    findCheckout($, cwd), findCheckout($, start), askGit($, cwd, SEARCH),
  ])
  if (!active && !started) return lookAround($, cwd, start)
  if (!active || active.repository !== started?.repository) return undefined
  return { root: active.root, configs: (listing ?? '').split('\0').filter(Boolean) }
}

/** The `corrections` setting as it is in the config, whatever its type. */
const readSetting = async ($: EngineInterface, root: string, config: string): Promise<unknown> => {
  const path = (await look($, config))?.realPath
  if (path && await isInside($, root, path)) {
    const content = JSON.parse(await $.fs.read(path))
    if (content && typeof content === 'object' && !Array.isArray(content)) return content.corrections
  }
  throw new Error('no usable config')
}

/** The project's root and the path of its config from there, or `undefined` outside the project. */
const findConfig = async ($: EngineInterface) => {
  const found = await findConfigs($)
  if (!found) return undefined
  const { root, configs } = found
  for (const config of configs.sort(closestFirst)) {
    // Git also lists a tracked file that is gone from the disk. One that exists and cannot be read is a fault.
    if (await look($, `${root}/${config}`).catch(() => true)) return { root, config }
  }
  throw new Fault(`config not found: ${CONFIG} in ${root}`)
}

/** The project's root and the directory that holds its corrections. */
type Corrections = { root: string; directory: string }

/** Where the corrections are, or `undefined` outside the project. */
const findCorrections = async ($: EngineInterface): Promise<Corrections | undefined> => {
  const found = await findConfig($)
  if (!found) return undefined
  const { root } = found
  const config = `${root}/${found.config}`
  const setting = await readSetting($, root, config).catch(() => {
    throw new Fault(`config could not be parsed: ${config}`)
  })
  const invalid = new Fault(`the \`corrections\` setting is invalid in ${config}: `
    + 'expected the path of a directory inside the project, relative to its root')
  const path = setting === undefined ? found.config.replace(/tutor\.json$/, 'tutor') : setting
  if (typeof path !== 'string' || !path || /^\/|\0/.test(path) || path.split('/').includes('..')) throw invalid
  const directory = `${root}/${path}`
  const target = await look($, directory).catch(() => undefined)
  const unreadable = blame(`corrections directory could not be read: ${directory}`)
  if (target?.realPath && !await isInside($, root, target.realPath).catch(unreadable)) {
    throw setting === undefined ? new Fault(`corrections directory is outside the project: ${directory}`) : invalid
  }
  if (target?.kind !== 'dir') throw new Fault(`corrections directory not found: ${directory}`)
  return { root, directory }
}

/** The text of a skill's correction, or `undefined` if the skill has none. */
const readCorrection = async ($: EngineInterface, { root, directory }: Corrections, skill: string) => {
  const unreadable = (reason: string) => new Unreadable(`${directory}/${skill.replace(':', '/')}.md`, reason)
  try {
    let path = directory
    let kind = 'dir'
    for (const step of `${skill}.md`.split(':')) {
      // Opening the path directly would accept another case on a case-insensitive disk.
      if (kind !== 'dir' || !(await $.fs.list(path)).some(entry => entry.name === step)) return undefined
      const target = await look($, `${path}/${step}`)
      if (!target?.realPath) throw unreadable('No such file or directory')
      if (!await isInside($, root, target.realPath)) throw unreadable('it is outside the project')
      path = target.realPath
      kind = target.kind
    }
    if (kind !== 'file') throw unreadable('it is not a file')
    if (!path.endsWith('.md')) throw unreadable('it is not a .md file')
    const text = await $.fs.read(path)
    // Claude Code puts this character in place of bytes that are not UTF-8.
    if (text.includes('\uFFFD')) throw unreadable('it is not UTF-8')
    if (!text.trim()) throw unreadable('it is empty')
    return text
  } catch (error) {
    if (error instanceof Fault) throw error
    throw unreadable(reasonOf(error))
  }
}

/** Show the operator one line. Claude Code puts the name of the plugin in front, and the model does not get it. */
const warn = ($: EngineInterface, error: unknown) => {
  const line = error instanceof Fault ? error.message : 'the hook could not run, so no project corrections were applied'
  $.ui.log(line.replace(/[\p{C}\p{Zl}\p{Zp}]/gu, '?'))
}

/** The correction to deliver with a skill. Whatever is wrong becomes a line for the operator, so the skill always runs. */
const readOrWarn = async ($: EngineInterface, skill: string) => {
  const reading = findCorrections($).then(found => found && readCorrection($, found, skill))
  return inTime($, reading).catch(error => {
    warn($, error)
    return undefined
  })
}

/** How many sessions have their list kept. */
const SESSIONS = 1000

/** A list with one more skill, at its end unless it is there already. */
const add = (skills: string[], skill: string) => [...new Set([...skills, skill])]

/** The skills whose corrections return after a compaction, in the order of their first use. */
const readList = async ($: EngineInterface, session: string) =>
  (await $.store.get(session) ?? []) as string[]

const writeList = async ($: EngineInterface, session: string, skills: string[]) => {
  await $.store.set(session, skills)
  const sessions = await $.store.keys()
  for (const old of sessions.slice(0, Math.max(0, sessions.length - SESSIONS))) await $.store.delete(old)
}

type Change = (skills: string[]) => string[] | Promise<string[]>

/** The changes of the list so far. One starts when the one before is done, so that no two overwrite each other. */
let changes = Promise.resolve()

/** Change the list of this session in the background, because a skill must not wait for the disk. */
const changeList = ($: EngineInterface, change: Change, text?: string) => {
  changes = changes.then(async () => {
    const session = await $.session.id()
    const skills = await readList($, session)
    const changed = await change(skills)
    if (changed.join() !== skills.join()) await writeList($, session, changed)
  }).catch(() => {
    if (text) warn($, new Fault('the correction may not be restored after compaction: the list of used skills could not be stored'))
  })
}

/** Only these senders give a command the operator typed. A schedule or another plugin gives one too. */
const OPERATOR = ['composer', 'bridge', 'sdk']

/** Whether a command is part of Claude Code, such as `/init`. */
const isBuiltIn = async ($: EngineInterface, name: string) =>
  (await $.command.list()).some(command => command.name === name && command.source === 'builtin')

/** Collect the corrections of the listed skills, two equal ones once, and the faults of those that cannot be read. */
const readListed = async ($: EngineInterface, texts: Set<string>, failures: Unreadable[]) => {
  await changes
  const skills = await readList($, await $.session.id()).catch(() => {
    throw new Fault('the corrections could not be restored after compaction: the list of used skills could not be read')
  })
  const found = skills.length > 0 && await findCorrections($)
  if (found) for (const skill of skills) {
    try {
      const text = await readCorrection($, found, skill)
      if (text) texts.add(text)
    } catch (error) {
      if (!(error instanceof Unreadable)) throw error
      failures.push(error)
    }
  }
}

/** Send the corrections of the listed skills again, each as a message of its own. */
const restore = async ($: EngineInterface) => {
  const texts = new Set<string>()
  const failures: Unreadable[] = []
  // What was read before a fault or the end of the time is still sent.
  const fault = await inTime($, readListed($, texts, failures)).catch((error: unknown) => error)
  for (const text of [...texts]) await $.session.append({ message: { type: 'user', content: [{ type: 'text', text }] } })
  if (fault) throw fault
  if (failures.length === 1) throw failures[0]
  if (failures.length) {
    throw new Fault(`corrections could not be read: ${failures.map(({ file, reason }) => `${file} (${reason})`).join('; ')}`)
  }
}

export const register: Register = on => {
  on('prompt.submit', async ($, e, next) => {
    const skill = e.command?.name
    if (skill === undefined || !SKILL.test(skill)) return next(e)
    const text = await readOrWarn($, skill)
    let before: string[] | undefined
    // Before the turn starts, because the turn can begin with a compaction.
    changeList($, async skills => {
      before = skills
      if (!text && await isBuiltIn($, skill)) return skills
      return OPERATOR.includes(e.origin.kind) ? [skill] : add(skills, skill)
    }, text)
    const answer = await (text ? next({ ...e, context: [...(e.context ?? []), text] }) : next(e))
    if (answer.drop !== undefined) changeList($, skills => before ?? skills)
    return answer
  })

  on('tool.call', { tool: 'Skill' }, async ($, e, next) => {
    const answer = await next(e)
    if (answer.deny !== undefined || answer.isError || !SKILL.test(e.skill)) return answer
    const text = await readOrWarn($, e.skill)
    if (!e.agentId) changeList($, skills => add(skills, e.skill), text)
    return text ? { ...answer, context: [...(answer.context ?? []), text] } : answer
  })

  on('session.compact', async ($, e, next) => {
    const answer = await next(e)
    // A summary made ahead of time is not in use yet, and a sub-agent has its own conversation.
    if (answer.skip === undefined && e.trigger !== 'precompute' && !e.agentId) {
      await restore($).catch(error => warn($, error))
    }
    return answer
  })
}
