import { expect, mock, test } from 'claude-code/testing'
import { bash, open, put, say, write, type Project } from './project'

const CONFIG = '.docs/.yobta/tutor.json'

/** What the model reads after writing the files, as the spec quotes it. */
const reminder = (files: string) => `You have just written ${files}. Before you end this turn, call the Skill tool: `
  + 'yobta-tutor:think-in-math with --rethink and these files. Skip it only if this write was itself the fix from a rethink. '
  + 'The hook started this rethink: write only the files the command of this turn lets you write, and give the proposed text for the rest.'

/** A project whose committed config sets `lintWithMath`, and whose `Bash` calls do what a test gives. */
const project = (shell: (project: Project) => void, change: Partial<Project> = {}): Project => ({
  shell,
  ...change,
  files: { [CONFIG]: '{"lintWithMath": [".md"]}', ...change.files },
  committed: { [CONFIG]: '{"lintWithMath": [".md"]}', ...change.committed },
})

test('a Bash call that creates a Markdown file brings the reminder to the model and nothing to the operator', async ($, on) => {
  const seen = open(on, project(it => put(it, 'new.md', 'new')))
  expect(await bash($)).toEqual({ result: 'command ran', context: [reminder('new.md')] })
  expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
})

for (const [what, shell, named, change] of [
  ['writes again to a file that was already changed', it => put(it, 'dirty.md', 'twice'), 'dirty.md',
    { committed: { 'dirty.md': 'old' }, files: { 'dirty.md': 'once' }, times: { 'dirty.md': 1 } }],
  ['writes two files', it => { put(it, 'a.md', 'a'); put(it, 'b.md', 'b') }, 'a.md b.md', {}],
  ['creates a file in a new directory', it => put(it, 'fresh/dir/y.md', 'y'), 'fresh/dir/y.md', {}],
  ['appends to a file that is still untracked', it => put(it, 'fresh/dir/y.md', 'y and more'), 'fresh/dir/y.md',
    { files: { 'fresh/dir/y.md': 'y' }, times: { 'fresh/dir/y.md': 1 } }],
  ['changes a tracked file', it => put(it, 'docs/c.md', 'new'), 'docs/c.md', { committed: { 'docs/c.md': 'old' }, files: { 'docs/c.md': 'old' } }],
] as [string, (project: Project) => void, string, Partial<Project>][]) {
  test(`a Bash call that ${what} names exactly the written files`, async ($, on) => {
    const untouched = { 'other.md': 'other', 'docs/clean.md': 'clean' }
    const where = project(shell, { ...change, files: { ...untouched, ...change.files }, committed: { 'docs/clean.md': 'clean', ...change.committed } })
    const seen = open(on, where)
    expect(await bash($)).toEqual({ result: 'command ran', context: [reminder(named)] })
    expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
  })
}

for (const [what, shell, change] of [
  ['changes nothing', () => {}, {}],
  ['writes a file whose extension is not listed', (it: Project) => put(it, 'notes.txt', 'x'), {}],
  ['writes a file that Git ignores', (it: Project) => put(it, 'build/page.md', 'x'), { ignored: ['build'] }],
  ['deletes a listed file', (it: Project) => { delete it.files['gone.md'] }, { committed: { 'gone.md': 'x' }, files: { 'gone.md': 'x' } }],
  ['leaves a changed file as it was', () => {}, { committed: { 'dirty.md': 'old' }, files: { 'dirty.md': 'once' }, times: { 'dirty.md': 1 } }],
] as [string, (project: Project) => void, Partial<Project>][]) {
  test(`a Bash call that ${what} gives nothing`, async ($, on) => {
    const seen = open(on, project(shell, change))
    expect(await bash($)).toEqual({ result: 'command ran' })
    expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
  })
}

test('a Bash call that ended with an error still brings the reminder and keeps its result', async ($, on) => {
  const seen = open(on, project(it => put(it, 'new.md', 'new'), { failed: true }))
  expect(await bash($)).toEqual({ result: 'command failed', isError: true, context: [reminder('new.md')] })
  expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
})

test('a denied Bash call gives nothing, though another process writes meanwhile, and the command does not run', async ($, on) => {
  const seen = open(on, project(it => put(it, 'new.md', 'new'), { denied: true, others: it => put(it, 'other.md', 'other') }))
  expect(await bash($)).toEqual({ deny: 'denied' })
  expect(seen).toEqual({ context: [], warnings: [], ran: 0 })
})

test('a denied Bash call whose first look fails gives no line, and the next call that runs gives it', async ($, on) => {
  const where = project(it => put(it, 'new.md', 'new'), { denied: true, listing: 'failing' })
  const seen = open(on, where)
  expect(await bash($)).toEqual({ deny: 'denied' })
  expect(seen).toEqual({ context: [], warnings: [], ran: 0 })
  where.denied = undefined
  expect(await bash($)).toEqual({ result: 'command ran' })
  expect(seen.warnings).toEqual(['no reminder to rethink a written file: git failed with exit code 128 in /work'])
})

test('a Bash call inside a sub-agent brings the reminder from the sub-agent\'s list', async ($, on) => {
  const where = project(it => put(it, 'new.md', `${it.files['new.md']}+`))
  open(on, where)
  expect((await bash($)).context).toEqual([reminder('new.md')])
  expect((await bash($, { agentId: 'a1' })).context).toEqual([reminder('new.md')])
  expect((await bash($, { agentId: 'a1' })).context).toBeUndefined()
})

test('a sub-agent in a worktree of its own sees the writes there and names them from there', async ($, on) => {
  const tree = '/tree/.yobta/tutor.json'
  const where = project(it => put(it, '/tree/docs/a.md', 'a'), {
    cwd: '/tree', checkouts: { '/tree': '/work/.git' }, files: { [tree]: '{"lintWithMath": [".md"]}' },
  })
  open(on, where)
  expect((await bash($, { agentId: 'a1' })).context).toEqual([reminder('docs/a.md')])
})

test('a file is named once per prompt of the operator, whichever tool wrote it', async ($, on) => {
  const where = project(it => put(it, 'docs/a.md', `${it.files['docs/a.md'] ?? ''}+`))
  open(on, where)
  expect((await write($, 'docs/a.md')).context).toEqual([reminder('docs/a.md')])
  expect((await bash($)).context).toBeUndefined()
  where.shell = it => { put(it, 'docs/a.md', 'again'); put(it, 'docs/b.md', 'b') }
  expect((await bash($)).context).toEqual([reminder('docs/b.md')])
  await say($)
  expect((await bash($)).context).toEqual([reminder('docs/a.md docs/b.md')])
})

for (const config of ['{}', '{"lintWithMath": []}']) {
  test(`with ${config} in the active checkout, a Bash call does not ask Git for the changes`, async ($, on) => {
    // A failing listing would show the operator a line.
    const seen = open(on, project(it => put(it, 'new.md', 'new'), { files: { [CONFIG]: config }, listing: 'failing' }))
    expect(await bash($)).toEqual({ result: 'command ran' })
    expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
  })
}

for (const [what, change] of [
  ['a file outside the active checkout', { checkouts: { '/tree': '/work/.git' }, shell: (it: Project) => put(it, '/tree/a.md', 'a') }],
  ['a file in a nested repository', { checkouts: { '/work/lib': '/work/lib/.git' }, shell: (it: Project) => put(it, 'lib/a.md', 'a') }],
  ['a file in a project without Git', { git: 'missing', shell: (it: Project) => put(it, 'a.md', 'a') }],
  ['a file in a directory that is no repository', { git: 'no repository', shell: (it: Project) => put(it, 'a.md', 'a') }],
] as [string, Partial<Project>][]) {
  test(`a Bash call does not see ${what}, and the operator gets no line`, async ($, on) => {
    const seen = open(on, project(() => {}, change))
    expect(await bash($)).toEqual({ result: 'command ran' })
    expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
  })
}

test('a background command\'s write is named by the Bash call during which it lands, and only then', async ($, on) => {
  const where = project(() => {})
  open(on, where)
  expect(await bash($, { run_in_background: true })).toEqual({ result: 'command ran' })
  put(where, 'late.md', 'between two calls')
  where.shell = it => put(it, 'later.md', 'during a call')
  expect((await bash($)).context).toEqual([reminder('later.md')])
})

test('a Bash call also names a file that another process writes during the call', async ($, on) => {
  open(on, project(it => put(it, 'new.md', 'new'), { others: it => put(it, 'other.md', 'other') }))
  expect((await bash($)).context).toEqual([reminder('new.md other.md')])
})

const SECRET = 'a secret of the project'
const missed = (problem: string) => `no reminder to rethink a written file: ${problem}`

test('a failing Git while the config is looked up costs the Bash call nothing and gives no line', async ($, on) => {
  const received: any[] = []
  const seen = open(on, project(it => put(it, 'new.md', SECRET), { git: 'failing' }), received)
  expect(await bash($)).toEqual({ result: 'command ran' })
  expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
  expect(received.map(e => e.command)).toEqual(['make docs'])
})

test('an error inside the hook before the key is read costs the Bash call nothing and gives no line', async ($, on) => {
  const seen = open(on, project(it => put(it, 'new.md', SECRET), { broken: true }))
  expect(await bash($)).toEqual({ result: 'command ran' })
  expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
})

for (const [fault, change, line] of [
  ['a failing Git before the call', { listing: 'failing' }, missed('git failed with exit code 128 in /work')],
  ['a failing Git after the call', { shell: it => { put(it, 'new.md', SECRET); it.listing = 'failing' } }, missed('git failed with exit code 128 in /work')],
  ['an error inside the hook after the key is read', { shell: it => { put(it, 'new.md', SECRET); it.broken = true } }, missed('the hook could not run')],
] as [string, Partial<Project>, string][]) {
  test(`${fault} costs no Bash call and gives one line for the session, without text from a file`, async ($, on) => {
    const received: any[] = []
    const seen = open(on, project(it => put(it, 'new.md', SECRET), change), received)
    expect(await bash($)).toEqual({ result: 'command ran' })
    expect(await bash($)).toEqual({ result: 'command ran' })
    expect(seen).toEqual({ context: [], warnings: [line], ran: 2 })
    expect(received.map(e => e.command)).toEqual(['make docs', 'make docs'])
  })
}

for (const [look, change] of [
  ['first', { listing: 12_000 }],
  ['second', { shell: it => { put(it, 'new.md', SECRET); it.listing = 12_000 } }],
] as [string, Partial<Project>][]) {
  test(`a ${look} look that exceeds five seconds lets the Bash call return its result then, with one line and no reminder`, async ($, on) => {
    const clock = mock.clock(on)
    const received: any[] = []
    const seen = open(on, project(it => put(it, 'new.md', SECRET), change), received, clock)
    const calling = bash($)
    let done = false
    calling.then(() => { done = true })
    await clock.advance(4999)
    expect(done).toBe(false)
    await clock.advance(1)
    expect(await calling).toEqual({ result: 'command ran' })
    await clock.advance(60_000)
    expect(seen).toEqual({ context: [], warnings: [missed('Git or the disk did not answer within 5 seconds')], ran: 1 })
    expect(received.map(e => e.command)).toEqual(['make docs'])
  })
}

/** Whether a call returns exactly when the clock reaches `at`, and not a millisecond before. */
const returnsAt = async (clock: any, calling: Promise<unknown>, at: number) => {
  let done = false
  calling.then(() => { done = true })
  await clock.advance(at - 1)
  const early = done
  await clock.advance(1)
  return !early && done
}

test('the two looks of one Bash call share five seconds, so the second stops when they are used up', async ($, on) => {
  const clock = mock.clock(on)
  const seen = open(on, project(it => put(it, 'new.md', SECRET), { listing: 3000 }), [], clock)
  const calling = bash($)
  expect(await returnsAt(clock, calling, 5000)).toBe(true)
  expect(await calling).toEqual({ result: 'command ran' })
  expect(seen.warnings).toEqual([missed('Git or the disk did not answer within 5 seconds')])
})

test('the time of the command itself does not count against the five seconds of its looks', async ($, on) => {
  const clock = mock.clock(on)
  const seen = open(on, project(it => put(it, 'new.md', 'new'), { listing: 2000, runs: 10_000 }), [], clock)
  const calling = bash($)
  expect(await returnsAt(clock, calling, 14_000)).toBe(true)
  expect(await calling).toEqual({ result: 'command ran', context: [reminder('new.md')] })
  expect(seen.warnings).toEqual([])
})

test('a line about a missed reminder replaces each character that would break it', async ($, on) => {
  const tree = '/tr\u2028ee\u202e'
  const seen = open(on, project(it => put(it, `${tree}/a.md`, 'a'), {
    cwd: tree, checkouts: { [tree]: '/work/.git' }, files: { [`${tree}/${CONFIG}`]: '{"lintWithMath": [".md"]}' }, listing: 'failing',
  }))
  expect(await bash($)).toEqual({ result: 'command ran' })
  expect(seen.warnings).toEqual([missed('git failed with exit code 128 in /tr?ee?')])
})

test('faults of Bash and Write calls give one line for the whole session', async ($, on) => {
  const where = project(it => put(it, 'new.md', SECRET), { listing: 'failing' })
  const seen = open(on, where)
  expect(await bash($)).toEqual({ result: 'command ran' })
  where.broken = true
  expect(await write($, 'docs/b.md')).toEqual({ result: 'file ran' })
  expect(seen.warnings).toEqual([missed('git failed with exit code 128 in /work')])
})

test('a session that works in the project through a symlink names the written files from its directory', async ($, on) => {
  open(on, project(it => put(it, 'docs/a.md', 'a'), { cwd: '/link', links: { '/link': '/work' } }))
  expect((await bash($)).context).toEqual([reminder('docs/a.md')])
})

test('a file written through a symlinked directory and through Bash is named once per prompt, by its spelling', async ($, on) => {
  // A real Write has created its file before the hook looks, so both files are there.
  const where = project(it => put(it, 'docs/a.md', `${it.files['docs/a.md']}+`), {
    cwd: '/link', links: { '/link': '/work' }, files: { 'docs/a.md': 'a', 'docs/b.md': 'b' },
  })
  open(on, where)
  expect((await write($, '/link/docs/a.md')).context).toEqual([reminder('docs/a.md')])
  expect((await bash($)).context).toBeUndefined()
  await say($)
  expect((await bash($)).context).toEqual([reminder('docs/a.md')])
  expect((await write($, '/link/docs/a.md')).context).toBeUndefined()
  expect((await write($, '/link/docs/b.md')).context).toEqual([reminder('docs/b.md')])
})

for (const [what, shell, change] of [
  ['makes a changed file unreadable', it => { it.errors = { docs: 'EACCES' } }, {}],
  ['makes a changed file readable again', it => { it.errors = {} }, { errors: { docs: 'EACCES' } }],
] as [string, (project: Project) => void, Partial<Project>][]) {
  test(`a Bash call that only ${what} brings no reminder`, async ($, on) => {
    const seen = open(on, project(shell, {
      ...change, files: { 'docs/a.md': 'once' }, committed: { 'docs/a.md': 'old' }, times: { 'docs/a.md': 1 },
    }))
    expect(await bash($)).toEqual({ result: 'command ran' })
    expect(seen).toEqual({ context: [], warnings: [missed('a changed file could not be read in /work (Permission denied)')], ran: 1 })
  })
}

for (const [when, change, named] of [
  ['before the call', { files: { 'docs/old.md': SECRET }, errors: { docs: 'EACCES' } }, 'new.md'],
  ['after the call', { shell: it => { put(it, 'new.md', 'new'); put(it, 'docs/a.md', SECRET); it.errors = { docs: 'EACCES' } } }, 'docs/a.md new.md'],
] as [string, Partial<Project>, string][]) {
  test(`a changed file that cannot be read ${when} counts by its Git state alone, and the other files still count`, async ($, on) => {
    const where = project(it => put(it, 'new.md', 'new'), change)
    const seen = open(on, where)
    expect(await bash($)).toEqual({ result: 'command ran', context: [reminder(named)] })
    where.shell = it => put(it, 'next.md', 'next')
    expect(await bash($)).toEqual({ result: 'command ran', context: [reminder('next.md')] })
    expect(seen).toEqual({ context: [], warnings: [missed('a changed file could not be read in /work (Permission denied)')], ran: 2 })
  })
}
