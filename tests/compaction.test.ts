import { expect, mock, test } from 'claude-code/testing'
import { call, compact, open, type, type Project } from './project'

const project = (change: Partial<Project> = {}): Project => ({ ...change, files: {
  '.yobta/tutor.json': '{}',
  ...Object.fromEntries(['implement', 'code-review', 'to-spec', 'to-tickets', 'grilling']
    .map(skill => [`.yobta/tutor/${skill}.md`, `rules of ${skill}`])),
  ...change.files,
} })

/** What the model gets after a compaction, without what it got before. */
const restored = async ($: any, seen: { context: string[] }) => {
  seen.context = []
  expect(await compact($)).toEqual({ messages: [{ role: 'user', text: 'summary', toolUses: [] }] })
  return seen.context
}

test('the last command and the skills called since then come back, if they have a correction', async ($, on) => {
  const seen = open(on, project())
  await type($, 'implement')
  await call($, 'tdd')
  await call($, 'code-review')
  expect(await restored($, seen)).toEqual(['rules of implement', 'rules of code-review'])
  expect(seen.warnings).toEqual([])
})

const sequences: [string, (($: any) => Promise<unknown>)[], string[]][] = [
  ['a new command starts the list anew',
    [$ => type($, 'to-spec'), $ => type($, 'to-tickets')], ['rules of to-tickets']],
  ['a command without a correction does so too',
    [$ => type($, 'implement'), $ => type($, 'tdd')], []],
  ['without a command the list starts with the conversation, and a skill used twice comes back once',
    [$ => call($, 'grilling'), $ => call($, 'grilling')], ['rules of grilling']],
  ['a skill that the model calls after its command comes back once',
    [$ => type($, 'implement'), $ => call($, 'code-review'), $ => call($, 'implement')], ['rules of implement', 'rules of code-review']],
  ['skills called at the same time are all on the list',
    [$ => type($, 'implement'), $ => Promise.all([call($, 'grilling'), call($, 'code-review')])],
    ['rules of implement', 'rules of grilling', 'rules of code-review']],
  ['a skill that a sub-agent calls is not on the list',
    [$ => type($, 'implement'), $ => $.tool.call({ tool: 'Skill', skill: 'code-review', agentId: 'a1' })], ['rules of implement']],
  ['a name that a skill cannot have does not change the list',
    [$ => type($, 'implement'), $ => type($, 'apps/web:deploy')], ['rules of implement']],
  ['a plain prompt does not change the list',
    [$ => type($, 'implement'), $ => $.prompt.submit({ text: 'go on', wait: false, origin: { kind: 'composer' } })], ['rules of implement']],
  ['a built-in command that asks the model does not change the list',
    [$ => type($, 'implement'), $ => type($, 'init')], ['rules of implement']],
  ['a command that a schedule sends joins the list like a call',
    [$ => type($, 'implement'), $ => type($, 'code-review', 'scheduled-trigger')], ['rules of implement', 'rules of code-review']],
  ['`/compact` does not change the list, so the next compaction brings the same',
    [$ => type($, 'implement'), $ => compact($)], ['rules of implement']],
]
for (const [name, steps, sent] of sequences) {
  test(name, async ($, on) => {
    const seen = open(on, project())
    for (const step of steps) await step($)
    expect(await restored($, seen)).toEqual(sent)
    expect(seen.warnings).toEqual([])
  })
}

test('a built-in command with a correction starts the list anew', async ($, on) => {
  const seen = open(on, project({ files: { '.yobta/tutor/init.md': 'rules of init' } }))
  await type($, 'implement')
  await type($, 'init')
  expect(await restored($, seen)).toEqual(['rules of init'])
})

test('four long corrections come back as four messages, each with the text of its file', async ($, on) => {
  const skills = ['implement', 'to-spec', 'to-tickets', 'grilling']
  const texts = skills.map(skill => `# ${skill}\n\n${`- Keep «quotes» in ${skill}.\n`.repeat(120)}\n`)
  expect(texts.join('').length > 10_000).toBe(true)
  const seen = open(on, project({ files: Object.fromEntries(skills.map((skill, i) => [`.yobta/tutor/${skill}.md`, texts[i]])) }))
  for (const skill of skills) expect((await call($, skill)).result).toBe('skill ran')
  expect(await restored($, seen)).toEqual(texts)
})

test('a correction comes back as it is now, and one that was deleted stays away without a line', async ($, on) => {
  const now = project()
  const seen = open(on, now)
  await type($, 'implement')
  await call($, 'code-review')
  delete now.files['.yobta/tutor/implement.md']
  now.files['.yobta/tutor/code-review.md'] = 'new rules'
  expect(await restored($, seen)).toEqual(['new rules'])
  expect(seen.warnings).toEqual([])
})

test('two skills that share one file bring it back once', async ($, on) => {
  const seen = open(on, project({ links: { '.yobta/tutor/wayfinder.md': '.yobta/tutor/grilling.md' } }))
  await call($, 'grilling')
  await call($, 'wayfinder')
  expect(await restored($, seen)).toEqual(['rules of grilling'])
})

test('a command that another hook stops does not change the list', async ($, on) => {
  const where = project()
  const seen = open(on, where)
  await type($, 'implement')
  where.stopped = true
  expect(await type($, 'to-spec')).toEqual({ drop: 'stopped' })
  where.stopped = undefined
  expect(await restored($, seen)).toEqual(['rules of implement'])
})

test('a call that fails keeps its result, gets no correction and does not change the list', async ($, on) => {
  const where = project()
  const seen = open(on, where)
  await type($, 'implement')
  where.failed = true
  expect(await call($, 'grilling')).toEqual({ result: 'skill failed', isError: true })
  expect(await restored($, seen)).toEqual(['rules of implement'])
  expect(seen.warnings).toEqual([])
})

for (const [what, change] of [
  ['a sub-agent', { agentId: 'a1' }], ['a summary made ahead of time', { trigger: 'precompute' }],
] as const) {
  test(`the compaction of ${what} sends nothing`, async ($, on) => {
    const seen = open(on, project())
    await type($, 'implement')
    seen.context = []
    await compact($, change)
    expect(seen.context).toEqual([])
  })
}

test('a compaction that does not take place sends nothing', async ($, on) => {
  const seen = open(on, project({ stopped: true }))
  await call($, 'implement')
  seen.context = []
  expect(await compact($)).toEqual({ skip: 'stopped' })
  expect(seen.context).toEqual([])
})

// Every test loads the hook anew, as a resumed session does. Only what Claude Code stores stays.
const store: Project['store'] = new Map()
test('before a session is left and resumed', async ($, on) => {
  const seen = open(on, project({ store }))
  await type($, 'implement')
  expect(await restored($, seen)).toEqual(['rules of implement'])
})
test('a resumed session has its list', async ($, on) => {
  const seen = open(on, project({ store }))
  expect(await restored($, seen)).toEqual(['rules of implement'])
})
test('another session has a list of its own', async ($, on) => {
  const where = project({ store, session: 'another session' })
  const seen = open(on, where)
  expect(await restored($, seen)).toEqual([])
  await call($, 'grilling')
  expect(await restored($, seen)).toEqual(['rules of grilling'])
  where.session = undefined
  expect(await restored($, seen)).toEqual(['rules of implement'])
})

test('the lists of the oldest sessions go, so that the store does not grow without end', async ($, on) => {
  const stored = new Map<string, unknown>()
  const where = project({ store: stored, session: 'session 1' })
  const seen = open(on, where)
  await type($, 'grilling')
  await restored($, seen)
  const [[key, list]] = [...stored]
  for (let i = 2; i <= 1000; i++) stored.set(key.replace('session 1', `session ${i}`), list)
  where.session = 'session 1001'
  await type($, 'implement')
  expect(await restored($, seen)).toEqual(['rules of implement'])
  where.session = 'session 2'
  expect(await restored($, seen)).toEqual(['rules of grilling'])
  where.session = 'session 1'
  expect(await restored($, seen)).toEqual([])
})

test('two corrections that cannot be read give one line, and the others come back', async ($, on) => {
  const where = project()
  const seen = open(on, where)
  for (const skill of ['implement', 'grilling', 'code-review']) await call($, skill)
  where.errors = { '.yobta/tutor/implement.md': 'EACCES' }
  where.files['.yobta/tutor/grilling.md'] = ''
  expect(await restored($, seen)).toEqual(['rules of code-review'])
  expect(seen.warnings).toEqual(['corrections could not be read: '
    + '/work/.yobta/tutor/implement.md (Permission denied); /work/.yobta/tutor/grilling.md (it is empty)'])
})

test('one correction that cannot be read gives the same line as on use', async ($, on) => {
  const where = project()
  const seen = open(on, where)
  await type($, 'implement')
  where.files['.yobta/tutor/implement.md'] = ''
  expect(await restored($, seen)).toEqual([])
  expect(seen.warnings).toEqual(['correction could not be read: /work/.yobta/tutor/implement.md (it is empty)'])
})

test('a config that is gone gives one line for all corrections', async ($, on) => {
  const where = project()
  const seen = open(on, where)
  await type($, 'implement')
  await call($, 'code-review')
  delete where.files['.yobta/tutor.json']
  expect(await restored($, seen)).toEqual([])
  expect(seen.warnings).toEqual(['config not found: .yobta/tutor.json in /work'])
})

test('a session without skills gives no line, whatever is wrong', async ($, on) => {
  const seen = open(on, { files: {} })
  expect(await restored($, seen)).toEqual([])
  expect(seen.warnings).toEqual([])
})

test('a list that cannot be stored costs neither the skill nor its correction', async ($, on) => {
  const seen = open(on, project({ store: 'read-only' }))
  await type($, 'implement')
  expect(await call($, 'tdd')).toEqual({ result: 'skill ran' })
  expect(seen.context).toEqual(['rules of implement'])
  expect(await restored($, seen)).toEqual([])
  expect(seen.warnings).toEqual(['the correction may not be restored after compaction: the list of used skills could not be stored'])
})

test('a store that never answers delays neither a command nor a call', async ($, on) => {
  const seen = open(on, project({ store: 'stuck' }))
  await type($, 'implement')
  expect(await call($, 'grilling')).toEqual({ result: 'skill ran', context: ['rules of grilling'] })
  expect(seen).toEqual({ context: ['rules of implement'], warnings: [], ran: 2 })
})

for (const [what, change, sent] of [
  ['a slow disk', { delays: { '.yobta/tutor/grilling.md': 12_000 } }, ['rules of implement']],
  ['a store that never answers', { store: 'stuck' }, []],
] as const) {
  test(`${what} holds up a compaction for five seconds at most, and only what was read by then is sent`, async ($, on) => {
    const clock = mock.clock(on)
    const where = project()
    const seen = open(on, where, [], clock)
    await type($, 'implement')
    await call($, 'grilling')
    Object.assign(where, change)
    await call($, 'tdd')
    seen.context = []
    const compacting = compact($)
    await clock.advance(5000)
    expect((await compacting).messages.length).toBe(1)
    await clock.advance(60_000)
    expect(seen.context).toEqual([...sent])
    expect(seen.warnings).toEqual(['corrections could not be looked up and read within 5 seconds: Git or the disk is too slow'])
  })
}

test('a list that cannot be read does not disturb the compaction', async ($, on) => {
  const where = project()
  const seen = open(on, where)
  await type($, 'implement')
  await restored($, seen)
  where.store = 'unreadable'
  expect(await restored($, seen)).toEqual([])
  expect(seen.warnings).toEqual(['the corrections could not be restored after compaction: the list of used skills could not be read'])
})
