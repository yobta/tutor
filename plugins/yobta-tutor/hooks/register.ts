import type { EngineInterface, Register } from 'claude-code'

const CONFIG = '.yobta/tutor.json'

/** Git's own listing skips ignored files, other worktrees and nested repositories. */
const SEARCH = ['git', 'ls-files', '-z', '-co', '--exclude-standard', '--full-name', `:(top,glob)**/${CONFIG}`]

/** A skill is named `skill` or `plugin:skill`. No other form has a correction. */
const SKILL = /^[\p{L}\p{N}_-][\p{L}\p{N}_.-]*(:[\p{L}\p{N}_-][\p{L}\p{N}_.-]*)?$/u

/** Order paths by depth and then by name. */
const closestFirst = (a: string, b: string) =>
  a.split('/').length - b.split('/').length || (a < b ? -1 : 1)

/** Ask Git for the root of the active checkout and all configs in it; `undefined` without a repository or the program. */
const askGit = async ($: EngineInterface) => {
  const cwd = await $.session.cwd()
  const [top, listing] = await Promise.all([
    $.process.run(['git', 'rev-parse', '--show-toplevel'], { cwd }),
    $.process.run(SEARCH, { cwd }),
  ]).catch(() => [])
  if (top?.exitCode !== 0 || listing?.exitCode !== 0) return undefined
  return { root: top.stdout.replace(/\n$/, ''), configs: listing.stdout.split('\0').filter(Boolean) }
}

/** Without Git, only the starting directory and its immediate subdirectories count. */
const lookAround = async ($: EngineInterface) => {
  const root = await $.session.root()
  const directories = (await $.fs.list(root)).filter(entry => entry.kind === 'dir')
  return { root, configs: [CONFIG, ...directories.map(entry => `${entry.name}/${CONFIG}`)] }
}

/** Find the project's root and its config, a path from that root. */
const findConfig = async ($: EngineInterface) => {
  const { root, configs } = await askGit($) ?? await lookAround($)
  for (const config of configs.sort(closestFirst)) {
    // Git also lists a tracked file that is gone from the disk.
    if (await $.fs.exists(`${root}/${config}`)) return { root, config }
  }
  return undefined
}

/** The directory that holds the corrections of the project. */
const correctionsDirectory = async ($: EngineInterface) => {
  const found = await findConfig($)
  if (!found) return undefined
  const { root, config } = found
  const { corrections } = JSON.parse(await $.fs.read(`${root}/${config}`))
  return `${root}/${corrections ?? config.replace(/tutor\.json$/, 'tutor')}`
}

/** The text of a skill's correction, or `undefined` if the skill has none. */
const correction = async ($: EngineInterface, skill: string): Promise<string | undefined> => {
  if (!SKILL.test(skill)) return undefined
  let path = await correctionsDirectory($)
  if (path === undefined) return undefined
  for (const step of `${skill}.md`.split(':')) {
    // Opening the path directly would accept another case on a case-insensitive disk.
    if (!(await $.fs.list(path)).some(entry => entry.name === step)) return undefined
    path += `/${step}`
  }
  return $.fs.read(path)
}

export const register: Register = on => {
  on('prompt.submit', async ($, e, next) => {
    const text = e.command && await correction($, e.command.name)
    return text ? next({ ...e, context: [...(e.context ?? []), text] }) : next(e)
  })

  on('tool.call', { tool: 'Skill' }, async ($, e, next) => {
    const answer = await next(e)
    if (answer.deny !== undefined) return answer
    const text = await correction($, e.skill)
    return text ? { ...answer, context: [...(answer.context ?? []), text] } : answer
  })
}
