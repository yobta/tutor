/** A stand-in for the project, Git and Claude Code below the mod. */
export const ROOT = '/work'

const SEARCH = 'git ls-files -z -co --exclude-standard --full-name :(top,glob)**/.yobta/tutor.json'

export type Project = {
  /** Path from the root to content. A test may change it between two events. */
  files: Record<string, string>
  /** Without Git, the project is no repository or the program is missing. */
  git?: 'repository' | 'no repository' | 'missing'
  /** Files that Git still tracks although they are gone from the disk. */
  deleted?: string[]
  /** The directory in which the session works now, from the root. */
  cwd?: string
}

/** What came out at the other end: the model's side, the operator's side and the skill. */
export type Seen = { context: string[]; warnings: string[]; ran: number }

const exited = (exitCode: number, stdout = '') =>
  ({ value: { exitCode, stdout, stderr: '', isStdoutTruncated: false, isStderrTruncated: false } })

/** Register all stand-ins. Call it before the first event of a test. */
export const open = (on: any, project: Project): Seen => {
  const seen: Seen = { context: [], warnings: [], ran: 0 }
  const git = project.git ?? 'repository'
  const inProject = (path: string) => path === ROOT ? '' : path.startsWith(ROOT + '/') ? path.slice(ROOT.length + 1) : undefined
  const below = (path: string) => {
    const relative = inProject(path)
    if (relative === undefined) return []
    const prefix = relative && relative + '/'
    return Object.keys(project.files).filter(file => file.startsWith(prefix)).map(file => file.slice(prefix.length))
  }

  on('session.cwd', () => ({ value: project.cwd ? `${ROOT}/${project.cwd}` : ROOT }))
  on('session.root', () => ({ value: ROOT }))
  on('process.run', ($: any, e: any) => {
    if (git === 'missing') return { deny: 'spawn git ENOENT' }
    if (git === 'no repository') return exited(128)
    const command = e.argv.join(' ')
    if (command === 'git rev-parse --show-toplevel') return exited(0, ROOT + '\n')
    // In reverse, because the mod must not rely on Git's order.
    if (command === SEARCH) {
      const found = [...Object.keys(project.files), ...(project.deleted ?? [])].filter(file => ('/' + file).endsWith('/.yobta/tutor.json'))
      return exited(0, found.sort().reverse().map(file => file + '\0').join(''))
    }
    return { deny: 'unexpected command: ' + command }
  })
  on('fs.read', ($: any, e: any) => {
    // Like a disk on macOS, which opens a file by any case of its name.
    const wanted = (inProject(e.path) ?? '').toLowerCase()
    const text = project.files[Object.keys(project.files).find(file => file.toLowerCase() === wanted) ?? '']
    return text === undefined ? { deny: 'ENOENT: ' + e.path } : { value: text }
  })
  on('fs.exists', ($: any, e: any) =>
    ({ value: project.files[inProject(e.path) ?? ''] !== undefined || below(e.path).length > 0 }))
  on('fs.list', ($: any, e: any) => {
    const files = below(e.path)
    if (!files.length) return { deny: 'ENOENT: ' + e.path }
    const names = [...new Set(files.map(file => file.split('/')[0]))]
    return { value: names.map(name =>
      ({ name, kind: files.includes(name) ? 'file' : 'dir', size: 1, mtimeMs: 0, isLink: false })) }
  })
  on('ui.log', ($: any, e: any) => {
    seen.warnings.push(e.text)
    return { value: undefined }
  })
  on('prompt.submit', ($: any, e: any) => {
    seen.ran++
    seen.context.push(...(e.context ?? []))
    return { text: e.text, context: e.context }
  })
  on('tool.call', () => {
    seen.ran++
    return { result: 'skill ran' }
  })
  return seen
}

/** The operator types the command of a skill. */
export const type = ($: any, name: string) =>
  $.prompt.submit({ text: '/' + name, command: { name, args: '' }, wait: false, origin: { kind: 'user' } })

/** The model calls a skill. The answer is what it gets back. */
export const call = ($: any, name: string) => $.tool.call({ tool: 'Skill', skill: name })
