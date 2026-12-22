/** A stand-in for the project, Git and Claude Code below the mod. */
import { mock } from 'claude-code/testing'

export const ROOT = '/work'

const CHECKOUT = 'git rev-parse --show-toplevel --git-common-dir'
const SEARCH = 'git ls-files -z -co --exclude-standard --full-name :(top,glob)**/.yobta/tutor.json'
const STATUS = 'git status --porcelain -z --untracked-files=all'

/** Every path below is relative to the project's root or absolute. */
export type Project = {
  /** Path to content. A test may change it between two events. */
  files: Record<string, string>
  /** Symlinks: path to target. */
  links?: Record<string, string>
  /** The error of the disk for a path, such as `EACCES`. A directory can still be found, but nothing in it. */
  errors?: Record<string, string>
  /** How many milliseconds each answer about a path takes. For `.git` this includes the answers of Git. */
  delays?: Record<string, number>
  /** What Git does in the project. */
  git?: 'repository' | 'no repository' | 'missing' | 'failing' | 'too slow'
  /** Checkouts other than the project: their root to the directory that holds their repository. */
  checkouts?: Record<string, string>
  /** Files that Git still tracks although they are gone from the disk. */
  deleted?: string[]
  /** The content of each file in the last commit. Every other file of the disk is untracked. */
  committed?: Record<string, string>
  /** Files and directories that Git ignores. */
  ignored?: string[]
  /** The modification time of a file, 0 unless given. */
  times?: Record<string, number>
  /** The listing of changed files fails, or takes this many milliseconds. Other answers of Git are unchanged. */
  listing?: 'failing' | number
  /** How many milliseconds a `Bash` call runs. */
  runs?: number
  /** What a `Bash` call does to the project while it runs. */
  shell?: (project: Project) => void
  /** What other processes do to the project while any tool call is decided or runs. */
  others?: (project: Project) => void
  /** The directory in which the session works now. */
  cwd?: string
  /** Claude Code fails to answer the hook. */
  broken?: true
  /** The tool reports an error. */
  failed?: true
  /** The operator or a rule refuses the tool call. */
  denied?: true
  /** Another hook stops commands and compactions. */
  stopped?: true
  /** The ID of the session. */
  session?: string
  /** What Claude Code keeps for the plugin between sessions, or how it fails to. */
  store?: Map<string, unknown> | 'read-only' | 'unreadable' | 'stuck'
}

/** What came out at the other end: the model's side, the operator's side and the skill or the summary. */
export type Seen = { context: string[]; warnings: string[]; ran: number }

const exited = (exitCode: number, stdout = '', stderr = '') =>
  ({ value: { exitCode, stdout, stderr, isStdoutTruncated: false, isStderrTruncated: false } })

const absolute = (path: string) => {
  const parts: string[] = []
  for (const part of (path.startsWith('/') ? path : `${ROOT}/${path}`).split('/')) {
    if (part === '..') parts.pop()
    else if (part && part !== '.') parts.push(part)
  }
  return '/' + parts.join('/')
}

const table = <T>(entries: Record<string, T> = {}) =>
  new Map(Object.entries(entries).map(([path, value]) => [absolute(path), value]))

/** Each checkout by its root, with the directory that holds its repository. */
const checkouts = (project: Project): Record<string, string> =>
  ({ ...project.checkouts, ...project.git !== 'no repository' && { [ROOT]: `${ROOT}/.git` } })

/** The disk of a project. Like the one of a Mac, it opens a file by any case of its name. */
const disk = (project: Project) => {
  const files = table(project.files)
  for (const repository of Object.values(checkouts(project))) files.set(`${repository}/HEAD`, 'ref: refs/heads/main')
  const links = table(project.links)
  const errors = table(project.errors)
  const paths = [...files.keys(), ...links.keys()]
  const kind = (path: string) =>
    files.has(path) ? 'file' : paths.some(other => other.startsWith(path + '/')) ? 'dir' : undefined

  /** Where a path leads, every symlink followed; `undefined` if one of them leads nowhere. */
  const follow = (path: string, hops = 0): string | undefined => {
    let place = ''
    for (const part of absolute(path).split('/').slice(1)) {
      const wanted = `${place}/${part}`
      const names = paths.map(other => other.split('/').slice(0, wanted.split('/').length).join('/'))
      const spelled = names.includes(wanted) ? wanted
        : names.find(name => name.toLowerCase() === wanted.toLowerCase()) ?? wanted
      const target = links.get(spelled)
      if (target === undefined) place = spelled
      else {
        const next = hops < 9 ? follow(target, hops + 1) : undefined
        if (next === undefined || !kind(next)) return undefined
        place = next
      }
    }
    return place
  }
  /** The error for a path and everything below it. */
  const refusal = (path: string) =>
    [...errors].find(([place]) => path === place || path.startsWith(place + '/'))?.[1]
  return { files, links, errors, kind, follow, refusal }
}

/**
 * Register all stand-ins. Call it before the first event of a test. `received` collects the input of each skill.
 * Time stands still unless the test moves the clock.
 */
export const open = (on: any, project: Project, received: unknown[] = [], clock = mock.clock(on)): Seen => {
  const seen: Seen = { context: [], warnings: [], ran: 0 }

  const stored = project.store instanceof Map ? project.store : new Map<string, unknown>()

  on('session.id', () => ({ value: project.session ?? 'this session' }))
  on('store.get', ($: any, e: any) =>
    project.store === 'unreadable' ? { deny: 'store.get failed: EACCES' } : { value: stored.get(e.key) })
  on('store.set', ($: any, e: any) => {
    if (project.store === 'stuck') return new Promise(() => {})
    if (typeof project.store === 'string') return { deny: 'store.set failed: EACCES' }
    stored.set(e.key, JSON.parse(JSON.stringify(e.value)))
    return { value: undefined }
  })
  on('store.delete', ($: any, e: any) => {
    stored.delete(e.key)
    return { value: undefined }
  })
  on('store.keys', () => ({ value: [...stored.keys()] }))
  on('command.list', () => ({ value: [
    { name: 'init', description: '', source: 'builtin' },
    { name: 'implement', description: '', source: 'user' },
  ] }))
  on('session.append', ($: any, e: any, next: any) => {
    seen.context.push(e.message.content[0].text)
    return next(e)
  })
  on('session.compact', () => {
    if (project.stopped) return { skip: 'stopped' }
    seen.ran++
    return { messages: [{ role: 'user', text: 'summary', toolUses: [] }] }
  })
  on('session.cwd', () => project.broken ? { deny: 'no session' } : { value: absolute(project.cwd ?? '') })
  on('session.root', () => ({ value: ROOT }))
  on('process.run', async ($: any, e: any) => {
    await wait('.git')
    if (e.init?.timeoutMs === undefined || e.init.timeoutMs > 5000) return { deny: 'Git may take too long' }
    if (project.git === 'missing') return { deny: 'failed to start: ENOENT: Executable not found in $PATH: "git"' }
    if (project.git === 'failing') return exited(128, '', 'fatal: bad config line 1 in file .git/config\n')
    if (project.git === 'too slow') return { deny: `aborted: still running after ${e.init.timeoutMs}ms` }
    const repositories = checkouts(project)
    const cwd = disk(project).follow(e.init.cwd) ?? e.init.cwd
    const root = Object.keys(repositories).sort((a, b) => b.length - a.length)
      .find(root => cwd === root || cwd.startsWith(root + '/'))
    if (!root) return exited(128, '', 'fatal: not a git repository (or any of the parent directories): .git\n')
    const command = e.argv.join(' ')
    if (command === CHECKOUT) {
      // Like Git, which names the directory of the repository from where it was asked.
      const up = cwd.slice(root.length).split('/').slice(1).map(() => '../').join('')
      return exited(0, `${root}\n${repositories[root] === `${root}/.git` ? `${up}.git` : repositories[root]}\n`)
    }
    // In reverse, because the mod must not rely on Git's order.
    if (command === SEARCH) {
      const { files, links } = disk(project)
      const found = [...files.keys(), ...links.keys(), ...(project.deleted ?? []).map(absolute)]
        .filter(file => file.startsWith(root + '/') && file.endsWith('/.yobta/tutor.json'))
      return exited(0, found.sort().reverse().map(file => file.slice(root.length + 1) + '\0').join(''))
    }
    // Like Git, which names each untracked file on its own, from the root of the checkout and without ignored ones.
    if (command === STATUS) {
      if (typeof project.listing === 'number') await clock.sleep(project.listing)
      if (project.listing === 'failing') return exited(128, '', 'fatal: unable to read the index\n')
      const { files } = disk(project)
      const committed = table(project.committed)
      const ignored = (project.ignored ?? []).map(absolute)
      const nested = Object.keys(repositories).filter(other => other.startsWith(root + '/'))
      const inside = (file: string) => file.startsWith(root + '/') && !file.startsWith(`${root}/.git/`)
        && !nested.some(other => file.startsWith(other + '/'))
      const stateOf = (file: string) => {
        if (!files.has(file)) return ' D'
        if (committed.has(file)) return committed.get(file) === files.get(file) ? undefined : ' M'
        return ignored.some(place => file === place || file.startsWith(place + '/')) ? undefined : '??'
      }
      const entries = [...new Set([...files.keys(), ...committed.keys()])].filter(inside)
        .flatMap(file => stateOf(file) ? [`${stateOf(file)} ${file.slice(root.length + 1)}\0`] : [])
      return exited(0, entries.sort().reverse().join(''))
    }
    return { deny: 'unexpected command: ' + command }
  })
  const wait = async (path: string) => {
    const delay = table(project.delays).get(absolute(path))
    if (delay) await clock.sleep(delay)
  }
  on('fs.stat', async ($: any, e: any) => {
    await wait(e.path)
    const { links, errors, kind, follow, refusal } = disk(project)
    const isLink = links.has(absolute(e.path))
    const target = follow(e.path)
    const error = errors.has(target ?? '') ? undefined : refusal(target ?? absolute(e.path))
    if (error) return { deny: `fs.stat(${e.path}) failed: ${error}` }
    if (target !== undefined && kind(target)) {
      const mtimeMs = table(project.times).get(target) ?? 0
      return { value: { kind: kind(target), size: 1, mtimeMs, isLink, realPath: target } }
    }
    return isLink ? { value: { kind: 'other', size: 0, mtimeMs: 0, isLink } } : { deny: `fs.stat(${e.path}) failed: ENOENT` }
  })
  on('fs.read', async ($: any, e: any) => {
    await wait(e.path)
    const { files, errors, kind, follow } = disk(project)
    const target = follow(e.path) ?? ''
    const error = errors.get(target) ?? (files.has(target) ? undefined : kind(target) ? 'EISDIR' : 'ENOENT')
    return error ? { deny: `fs.read(${e.path}) failed: ${error}` } : { value: files.get(target) }
  })
  on('fs.list', async ($: any, e: any) => {
    await wait(e.path)
    const { files, links, errors, kind, follow } = disk(project)
    const target = follow(e.path) ?? ''
    const error = errors.get(target) ?? (kind(target) === 'dir' ? undefined : kind(target) ? 'ENOTDIR' : 'ENOENT')
    if (error) return { deny: `fs.list(${e.path}) failed: ${error}` }
    const names = new Set([...files.keys(), ...links.keys()]
      .filter(path => path.startsWith(target + '/')).map(path => path.slice(target.length + 1).split('/')[0]))
    return { value: [...names].map(name => {
      const isLink = links.has(`${target}/${name}`)
      return { name, kind: isLink ? 'other' : kind(`${target}/${name}`), size: 0, mtimeMs: 0, isLink }
    }) }
  })
  on('ui.log', ($: any, e: any) => {
    seen.warnings.push(e.text)
    return { value: undefined }
  })
  on('prompt.submit', ($: any, e: any) => {
    if (project.stopped) return { drop: 'stopped' }
    seen.ran++
    seen.context.push(...(e.context ?? []))
    received.push(e)
    return { text: e.text, context: e.context }
  })
  on('tool.call', async ($: any, e: any) => {
    received.push(e)
    project.others?.(project)
    if (project.denied) return { deny: 'denied' }
    seen.ran++
    if (e.tool === 'Bash' && project.runs) await clock.sleep(project.runs)
    if (e.tool === 'Bash') project.shell?.(project)
    const done = e.tool === 'Skill' ? 'skill' : e.tool === 'Bash' ? 'command' : 'file'
    return project.failed ? { result: `${done} failed`, isError: true } : { result: `${done} ran` }
  })
  return seen
}

/** The operator types the command of a skill, or another sender gives it. */
export const type = ($: any, name: string, sender = 'composer') =>
  $.prompt.submit({ text: '/' + name, command: { name, args: '' }, wait: false, origin: { kind: sender } })

/** The model calls a skill. The answer is what it gets back. */
export const call = ($: any, name: string) => $.tool.call({ tool: 'Skill', skill: name })

/** The main conversation is compacted. The answer is what stands in its place. */
export const compact = ($: any, change: object = {}) =>
  $.session.compact({ trigger: 'manual', messages: [{ role: 'user', text: 'a long task', toolUses: [] }], ...change })

/** The tools that write the file they name, with the argument that names it. */
export const WRITERS = { Write: 'file_path', Edit: 'file_path', MultiEdit: 'file_path', NotebookEdit: 'notebook_path' } as const

/** The model writes a file with a tool, `Write` unless named. A path from the project's root is made absolute. */
export const write = ($: any, file: string, tool: keyof typeof WRITERS = 'Write', change: object = {}) =>
  $.tool.call({ tool, [WRITERS[tool]]: file.startsWith('/') ? file : `${ROOT}/${file}`, ...change })

/** The model runs a command with `Bash`, which does what the project's `shell` says. */
export const bash = ($: any, change: object = {}) => $.tool.call({ tool: 'Bash', command: 'make docs', ...change })

/** A program writes a file: its content and its modification time change. */
export const put = (project: Project, file: string, text: string) => {
  project.files[file] = text
  project.times = { ...project.times, [file]: (project.times?.[file] ?? 0) + 1 }
}

/** A prompt that is no command, from the operator unless another sender gives it. */
export const say = ($: any, sender = 'composer') =>
  $.prompt.submit({ text: 'go on', wait: false, origin: { kind: sender } })
