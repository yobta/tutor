import { expect, mock, test } from 'claude-code/testing'
import { open, say, write, WRITERS, type Project } from './project'

const CONFIG = '.docs/.yobta/tutor.json'

/** What the model reads after writing the files, as the spec quotes it. */
const reminder = (files: string) => `You have just written ${files}. Before you end this turn, call the Skill tool: `
  + 'yobta-tutor:think-in-math with --rethink and these files. Skip it only if this write was itself the fix from a rethink. '
  + 'The hook started this rethink: write only the files the command of this turn lets you write, and give the proposed text for the rest.'

/** A project whose config sets `lintWithMath`, unless a test changes it. */
const project = (change: Partial<Project> = {}): Project =>
  ({ ...change, files: { [CONFIG]: '{"lintWithMath": [".md"]}', ...change.files } })

test('a written Markdown file brings the reminder to the model and nothing to the operator', async ($, on) => {
  const seen = open(on, project())
  expect(await write($, 'docs/a.md')).toEqual({ result: 'file ran', context: [reminder('docs/a.md')] })
  expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
})

test('only the strings of `lintWithMath` that start with a dot count, and they match the end of the name with its case', async ($, on) => {
  const where = project({ files: { [CONFIG]: '{"lintWithMath": [".md", 1, "mdx", ".mdx"]}' } })
  const seen = open(on, where)
  expect((await write($, 'a.md')).context).toEqual([reminder('a.md')])
  expect((await write($, 'b.mdx')).context).toEqual([reminder('b.mdx')])
  expect((await write($, 'c.MD')).context).toBeUndefined()
  expect((await write($, 'd.txt')).context).toBeUndefined()
  where.files[CONFIG] = '{"lintWithMath": []}'
  expect((await write($, 'e.md')).context).toBeUndefined()
  where.files[CONFIG] = '{"lintWithMath": [1, "mdx", "md", null]}'
  expect((await write($, 'f.mdx')).context).toBeUndefined()
  expect((await write($, 'g.md')).context).toBeUndefined()
  expect(seen).toEqual({ context: [], warnings: [], ran: 7 })
})

for (const [what, files] of [
  ['no config', {}],
  ['a config that is not JSON', { [CONFIG]: '{ "lintWithMath": [".md"]' }],
  ['a config without the key', { [CONFIG]: '{}' }],
  ['`lintWithMath` that is `true`', { [CONFIG]: '{"lintWithMath": true}' }],
  ['`lintWithMath` that is a string', { [CONFIG]: '{"lintWithMath": ".md"}' }],
] as const) {
  test(`${what} gives the model nothing and the operator no line`, async ($, on) => {
    const seen = open(on, { files })
    expect(await write($, 'a.md')).toEqual({ result: 'file ran' })
    expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
  })
}

test('a file in another worktree of the repository follows that worktree\'s config and is named by its absolute path', async ($, on) => {
  const where = project({ checkouts: { '/tree': '/work/.git' }, files: { '/tree/.yobta/tutor.json': '{"lintWithMath": [".txt"]}' } })
  const seen = open(on, where)
  expect((await write($, '/tree/docs/a.md')).context).toBeUndefined()
  expect((await write($, '/tree/docs/a.txt')).context).toEqual([reminder('/tree/docs/a.txt')])
  where.files['/tree/.yobta/tutor.json'] = '{}'
  expect((await write($, '/tree/docs/b.txt')).context).toBeUndefined()
  expect(seen.warnings).toEqual([])
})

test('a sub-agent in a worktree of its own names its files from there', async ($, on) => {
  open(on, project({ cwd: '/tree', checkouts: { '/tree': '/work/.git' }, files: { '/tree/.yobta/tutor.json': '{"lintWithMath": [".md"]}' } }))
  expect((await write($, '/tree/docs/a.md', 'Write', { agentId: 'a1' })).context).toEqual([reminder('docs/a.md')])
})

const own = { [CONFIG]: '{"lintWithMath": [".md"]}' }
const other = { '/other/.yobta/tutor.json': '{"lintWithMath": [".md"]}' }
for (const [where, file, change] of [
  ['an unrelated repository', '/other/a.md', { checkouts: { '/other': '/other/.git' }, files: { ...own, ...other } }],
  ['a nested repository', 'lib/a.md', { checkouts: { '/work/lib': '/work/lib/.git' }, files: { ...own, 'lib/.yobta/tutor.json': '{"lintWithMath": [".md"]}' } }],
  ['a directory outside every repository', '/other/a.md', { files: { ...own, ...other } }],
] as [string, string, Partial<Project>][]) {
  test(`a file in ${where} gets no reminder, though the session's config sets the key`, async ($, on) => {
    const seen = open(on, project(change))
    expect(await write($, file)).toEqual({ result: 'file ran' })
    expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
  })
}

for (const tool of Object.keys(WRITERS) as (keyof typeof WRITERS)[]) {
  test(`a finished ${tool} brings the reminder`, async ($, on) => {
    open(on, project())
    expect((await write($, 'docs/a.md', tool)).context).toEqual([reminder('docs/a.md')])
  })
}

test('a Write inside a sub-agent brings the reminder', async ($, on) => {
  open(on, project())
  expect((await write($, 'docs/a.md', 'Write', { agentId: 'a1' })).context).toEqual([reminder('docs/a.md')])
})

test('a denied call gives nothing, and the tool does not run', async ($, on) => {
  const seen = open(on, project({ denied: true }))
  expect(await write($, 'docs/a.md')).toEqual({ deny: 'denied' })
  expect(seen).toEqual({ context: [], warnings: [], ran: 0 })
})

test('a Write that ended with an error gives nothing and keeps its result', async ($, on) => {
  const seen = open(on, project({ failed: true }))
  expect(await write($, 'docs/a.md')).toEqual({ result: 'file failed', isError: true })
  expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
})

test('a file is named once per prompt of the operator, and a task notification starts no new prompt', async ($, on) => {
  const seen = open(on, project())
  expect((await write($, 'docs/a.md')).context).toEqual([reminder('docs/a.md')])
  expect((await write($, 'docs/a.md')).context).toBeUndefined()
  await say($)
  expect((await write($, 'docs/a.md')).context).toEqual([reminder('docs/a.md')])
  await say($, 'task-notification')
  expect((await write($, 'docs/a.md')).context).toBeUndefined()
  for (const sender of ['bridge', 'sdk']) {
    await say($, sender)
    expect((await write($, 'docs/a.md')).context).toEqual([reminder('docs/a.md')])
  }
  await say($, 'scheduled-trigger')
  expect((await write($, 'docs/a.md')).context).toBeUndefined()
  expect(seen.warnings).toEqual([])
})

test('two writes of a file at the same time bring one reminder', async ($, on) => {
  open(on, project())
  const answers = await Promise.all([write($, 'docs/a.md'), write($, 'docs/a.md', 'Edit')])
  expect(answers.map(answer => answer.context)).toEqual([[reminder('docs/a.md')], undefined])
})

test('each agent has its own list, and a sub-agent keeps its list across prompts', async ($, on) => {
  open(on, project())
  expect((await write($, 'docs/a.md')).context).toEqual([reminder('docs/a.md')])
  expect((await write($, 'docs/a.md', 'Write', { agentId: 'a1' })).context).toEqual([reminder('docs/a.md')])
  expect((await write($, 'docs/a.md', 'Write', { agentId: 'a1' })).context).toBeUndefined()
  await say($)
  expect((await write($, 'docs/a.md', 'Write', { agentId: 'a1' })).context).toBeUndefined()
  expect((await write($, 'docs/a.md', 'Write', { agentId: 'a2' })).context).toEqual([reminder('docs/a.md')])
})

for (const git of ['missing', 'no repository'] as const) {
  test(`without Git (${git}), the config of the starting directory counts`, async ($, on) => {
    open(on, project({ git }))
    expect((await write($, 'docs/a.md')).context).toEqual([reminder('docs/a.md')])
    expect((await write($, '/other/a.md')).context).toBeUndefined()
  })
}

for (const [fault, change] of [
  ['a failing Git', { git: 'failing' }],
  ['a Git that exceeds its time limit', { git: 'too slow' }],
  ['an unreadable config', { errors: { [CONFIG]: 'EACCES' } }],
] as [string, Partial<Project>][]) {
  test(`${fault} while the config is looked up costs the Write nothing and gives no line`, async ($, on) => {
    const received: any[] = []
    const seen = open(on, project(change), received)
    expect(await write($, 'docs/a.md')).toEqual({ result: 'file ran' })
    expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
    expect(received.map(e => e.file_path)).toEqual(['/work/docs/a.md'])
  })
}

test('a look that exceeds five seconds before the key is read gives no reminder and no line, and the file stays due', async ($, on) => {
  const clock = mock.clock(on)
  const where = project({ delays: { [CONFIG]: 12_000 } })
  const seen = open(on, where, [], clock)
  const writing = write($, 'docs/a.md')
  await clock.advance(4999)
  let done = false
  writing.then(() => { done = true })
  await clock.advance(0)
  expect(done).toBe(false)
  await clock.advance(1)
  expect(await writing).toEqual({ result: 'file ran' })
  await clock.advance(60_000)
  expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
  where.delays = undefined
  expect((await write($, 'docs/a.md')).context).toEqual([reminder('docs/a.md')])
})

test('an error inside the hook after the key is read costs no Write and gives one line for the session', async ($, on) => {
  const received: any[] = []
  const seen = open(on, project({ broken: true }), received)
  const line = 'no reminder to rethink a written file: the hook could not run'
  expect(await write($, 'docs/a.md')).toEqual({ result: 'file ran' })
  expect(await write($, 'docs/b.md', 'Edit')).toEqual({ result: 'file ran' })
  expect(seen).toEqual({ context: [], warnings: [line], ran: 2 })
  expect(received.map(e => e.file_path)).toEqual(['/work/docs/a.md', '/work/docs/b.md'])
})
