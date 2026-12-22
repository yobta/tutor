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

/** How many milliseconds a skill waits for its correction, and a tool call for its reminder. */
const LIMIT = 5000

/** The outcome of some work, or the fault `late` once `ms` are up. Claude Code does not limit the calls of a hook. */
const inTime = <T>($: EngineInterface, work: Promise<T>,
  late = 'corrections could not be looked up and read within 5 seconds: Git or the disk is too slow',
  ms = LIMIT,
) => new Promise<T>((resolve, reject) => {
  const timer = $.clock.after(ms, () => reject(new Fault(late)))
  // After the time is up, neither the answer nor an error has an effect.
  work.then(resolve, reject).finally(() => timer.cancel())
})

/**
 * What Git prints, or `undefined` if the program is missing or the directory belongs to no repository.
 * A fault names the problem first.
 */
const askGit = async ($: EngineInterface, cwd: string, command: string[], problem = 'config could not be looked up') => {
  const answer = await $.process.run(command, { cwd, timeoutMs: LIMIT, env: { LC_ALL: 'C' } }).catch(error => {
    if (codeOf(error) === 'ENOENT') return undefined
    throw new Fault(`${problem}: git could not be run or took longer than 5 seconds in ${cwd}`)
  })
  if (!answer || answer.stderr.startsWith('fatal: not a git repository (or any')) return undefined
  if (answer.exitCode === 0) return answer.stdout
  throw new Fault(`${problem}: git failed with exit code ${answer.exitCode} in ${cwd}`)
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

/**
 * The project's root and all its configs, or `undefined` outside the project the session was started in.
 * The search starts in the session's current directory unless another directory is named.
 */
const findConfigs = async ($: EngineInterface, from?: string) => {
  // Git answers with a path relative to the real directory.
  const cwd = await follow($, from ?? await $.session.cwd())
  const start = await follow($, await $.session.root())
  const [active, started, listing] = await Promise.all([
    findCheckout($, cwd), findCheckout($, start), askGit($, cwd, SEARCH),
  ])
  if (!active && !started) return lookAround($, cwd, start)
  if (!active || active.repository !== started?.repository) return undefined
  return { root: active.root, configs: (listing ?? '').split('\0').filter(Boolean) }
}

/** A setting as it is in the config, whatever its type. */
const readSetting = async ($: EngineInterface, root: string, config: string, key: string): Promise<unknown> => {
  const path = (await look($, config))?.realPath
  if (path && await isInside($, root, path)) {
    const content = JSON.parse(await $.fs.read(path))
    if (content && typeof content === 'object' && !Array.isArray(content)) return content[key]
  }
  throw new Error('no usable config')
}

/** The project's root and the path of its config from there, or `undefined` outside the project. */
const findConfig = async ($: EngineInterface, from?: string) => {
  const found = await findConfigs($, from)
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
  const setting = await readSetting($, root, config, 'corrections').catch(() => {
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

/**
 * Show the operator one line: a fault's message, or `otherwise` for any other error.
 * Claude Code puts the name of the plugin in front, and the model does not get it.
 */
const warn = ($: EngineInterface, error: unknown,
  otherwise = 'the hook could not run, so no project corrections were applied',
) => {
  const line = error instanceof Fault ? error.message : otherwise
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

/** The pending changes of the list of used skills. One starts when the one before is done, so that no two overwrite each other. */
let listChanges = Promise.resolve()

/** Change the list of this session in the background, because a skill must not wait for the disk. */
const changeList = ($: EngineInterface, change: Change, text?: string) => {
  listChanges = listChanges.then(async () => {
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
  await listChanges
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

/** The tools that write the one file they name, with the argument that names it. The hook's matcher and tests use it. */
export const WRITERS = { Write: 'file_path', Edit: 'file_path', MultiEdit: 'file_path', NotebookEdit: 'notebook_path' } as const

/** The list of the main conversation. A sub-agent's list goes by its ID. */
const MAIN = ''

/** The real paths of the files each agent was reminded of since the operator's last prompt. Kept in memory, never on disk. */
const reminded = new Map<string, Set<string>>()

/** The sessions whose operator was told that a reminder failed. */
const warned = new Set<string>()

const reminder = (files: string[]) => `You have just written ${files.join(' ')}. Before you end this turn, `
  + 'call the Skill tool: yobta-tutor:think-in-math with --rethink and these files. '
  + 'Skip it only if this write was itself the fix from a rethink. The hook started this rethink: '
  + 'write only the files the command of this turn lets you write, and give the proposed text for the rest.'

/**
 * The root of the checkout around a directory and the extensions that `lintWithMath` lists in its config,
 * or `undefined` if the reminder is off there. Only an array turns it on, and only its strings that start with a dot count.
 */
const readExtensions = async ($: EngineInterface, directory: string) => {
  const found = await findConfig($, directory)
  if (!found) return undefined
  const setting = await readSetting($, found.root, `${found.root}/${found.config}`, 'lintWithMath')
  if (!Array.isArray(setting)) return undefined
  const extensions = setting.filter((item): item is string => typeof item === 'string' && item.startsWith('.'))
  return { root: found.root, extensions }
}

/** Whether a file's name ends with one of the extensions, case included. */
const isListed = (file: string, extensions: string[]) => {
  const name = file.slice(file.lastIndexOf('/') + 1)
  return extensions.some(extension => name.endsWith(extension))
}

/**
 * A file inside the session's current directory by its path from there, any other by its absolute path.
 * The directory counts by its own spelling and by its real path, which Git answers with.
 */
const nameOf = (file: string, cwds: string[]) => {
  const cwd = cwds.find(place => file.startsWith(`${place}/`))
  return cwd ? file.slice(cwd.length + 1) : file
}

/** Whether the key was read, whether the time is up, and a fault that left the outcome of the work usable. */
type State = { on: boolean; late: boolean; fault?: { error: unknown } }

/** The files whose own config lists their extension. A fault while a config is looked up keeps it off without a line. */
const keepListed = async ($: EngineInterface, files: string[], state: State) => {
  const listed: string[] = []
  for (const file of files) {
    const found = await readExtensions($, file.slice(0, file.lastIndexOf('/')) || '/').catch(() => undefined)
    if (found) state.on = true
    if (found && isListed(file, found.extensions)) listed.push(file)
  }
  return listed
}

/** The reminder for the listed files a call of an agent wrote, or `undefined` if none of them needs one. */
const readReminder = async ($: EngineInterface, agent: string, listed: string[], state: State) => {
  if (!listed.length) return undefined
  const cwd = await $.session.cwd()
  const cwds = [cwd, await follow($, cwd).catch(() => cwd)]
  // A file counts once, whether its path goes through a symlink or is Git's real one.
  const real = new Map(await Promise.all(listed.map(async file => [file, await follow($, file).catch(() => file)] as const)))
  // After the time is up, no file counts as reminded.
  if (state.late) return undefined
  const list = reminded.get(agent) ?? new Set<string>()
  reminded.set(agent, list)
  // Checked only now, so that two calls at the same time do not both name a file.
  const fresh: string[] = []
  for (const file of listed) {
    const path = real.get(file) ?? file
    if (!list.has(path)) fresh.push(file)
    list.add(path)
  }
  return fresh.length ? reminder(fresh.map(file => nameOf(file, cwds))) : undefined
}

/** The beginning of every line about a reminder that could not be given. */
const MISSED = 'no reminder to rethink a written file'

/** What some work for a reminder gave, `undefined` after a fault, and the fault to show if the key was read. */
type Attempt<T> = { value: T | undefined; fault?: { error: unknown } }

/** Some work for a reminder within `ms`. A fault is returned, not shown. */
const attempt = async <T>($: EngineInterface, work: (state: State) => Promise<T>, on = false, ms = LIMIT,
): Promise<Attempt<T>> => {
  const state: State = { on, late: false }
  const late = `${MISSED}: Git or the disk did not answer within 5 seconds`
  return inTime($, work(state), late, ms).then(value => ({ value, fault: state.on ? state.fault : undefined }), error => {
    state.late = true
    return { value: undefined, fault: state.on ? { error } : undefined }
  })
}

/** Show the operator the line of a fault, once per session. */
const report = async ($: EngineInterface, fault: Attempt<unknown>['fault']) => {
  if (!fault) return
  const session = await $.session.id().catch(() => '')
  if (warned.has(session)) return
  warned.add(session)
  warn($, fault.error, `${MISSED}: the hook could not run`)
}

/** Some work for a reminder within `ms`, or `undefined` after a fault, which is shown at once. */
const guard = async <T>($: EngineInterface, work: (state: State) => Promise<T>, on = false, ms = LIMIT) => {
  const { value, fault } = await attempt($, work, on, ms)
  await report($, fault)
  return value
}

/** The reminder for the files a call of an agent wrote, within the time limit. */
const remindOrWarn = ($: EngineInterface, agent: string, files: string[]) =>
  guard($, async state => readReminder($, agent, await keepListed($, files, state), state))

/** The command that names each changed and each untracked file of a checkout, also inside an untracked directory. */
const STATUS = ['git', 'status', '--porcelain', '-z', '--untracked-files=all']

/** The files with a listed extension that Git names in a checkout, each with its status and modification time, or its status alone if it cannot be read. */
type Changes = Map<string, string>

/** What Git names in a checkout, or `undefined` without Git. */
const readChanges = async ($: EngineInterface, root: string, extensions: string[], state: State,
): Promise<Changes | undefined> => {
  const answer = await askGit($, root, STATUS, MISSED)
  if (answer === undefined) return undefined
  const changes: Changes = new Map()
  const entries = answer.split('\0')
  for (let at = 0; at < entries.length; at++) {
    const entry = entries[at] ?? ''
    if (entry.length < 4) continue
    // A rename or a copy names its source in the next entry.
    if (/[RC]/.test(entry.slice(0, 2))) at++
    const file = `${root}/${entry.slice(3)}`
    if (!isListed(file, extensions)) continue
    const status = entry.slice(0, 2)
    // A file that cannot be read counts by its status alone, so that it does not hide the others.
    const known = await look($, file).then(stat => stat && `${status} ${stat.mtimeMs}`, error => {
      state.fault ??= { error: new Fault(`${MISSED}: a changed file could not be read in ${root} (${reasonOf(error)})`) }
      return status
    })
    // A file that is gone was not written.
    changes.set(file, known ?? '')
  }
  return changes
}

/** Whether a file changed between two looks. Without a modification time on either side, only its status counts. */
const differs = (before: string | undefined, after: string) =>
  !before || (before.length > 2 && after.length > 2 ? before !== after : before.slice(0, 2) !== after.slice(0, 2))

/** The files that a call wrote, by name: new in the list, or with another state or modification time than before. */
const compare = (before: Changes, after: Changes) =>
  [...after].filter(([file, state]) => state && differs(before.get(file), state)).map(([file]) => file).sort()

/** What the active checkout's changes are before a `Bash` call, or `undefined` if the reminder is off there. */
const lookBefore = ($: EngineInterface) => attempt($, async state => {
  const found = await readExtensions($, await $.session.cwd()).catch(() => undefined)
  // Projects without the key pay nothing more.
  if (!found?.extensions.length) return undefined
  state.on = true
  const changes = await readChanges($, found.root, found.extensions, state)
  return changes && { ...found, changes }
})
export const register: Register = on => {
  on('prompt.submit', async ($, e, next) => {
    // Only the operator's own prompt starts a new list. A task notification or a plugin's prompt does not.
    if (OPERATOR.includes(e.origin.kind)) reminded.delete(MAIN)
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

  on('tool.call', { tool: new RegExp(`^(${Object.keys(WRITERS).join('|')})$`) }, async ($, e, next) => {
    // The tool runs first, so that the reminder never costs the call.
    const answer = await next(e)
    if (answer.deny !== undefined || answer.isError) return answer
    const file = (e as Record<string, unknown>)[WRITERS[e.tool as keyof typeof WRITERS]]
    if (typeof file !== 'string' || !file.startsWith('/')) return answer
    const text = await remindOrWarn($, e.agentId ?? MAIN, [file])
    return text ? { ...answer, context: [...(answer.context ?? []), text] } : answer
  })

  on('tool.call', { tool: 'Bash' }, async ($, e, next) => {
    // Both looks share one limit, and the command's own time does not count. Without a clock, each gets the whole limit.
    const started = await $.clock.now().catch(() => NaN)
    // A first look that runs out of time lets the command run without it.
    const { value: before, fault } = await lookBefore($)
    const left = LIMIT - (await $.clock.now().catch(() => NaN) - started)
    const answer = await next(e)
    // A command counts whether or not it ended with an error. A denied call gets nothing, not even the line.
    if (answer.deny !== undefined) return answer
    await report($, fault)
    if (!before) return answer
    const { root, extensions, changes } = before
    const text = await guard($, async state => {
      const after = await readChanges($, root, extensions, state)
      return readReminder($, e.agentId ?? MAIN, after ? compare(changes, after) : [], state)
    }, true, Number.isNaN(left) ? LIMIT : Math.max(0, left))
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
