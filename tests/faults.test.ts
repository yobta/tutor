import { expect, mock, test } from 'claude-code/testing'
import { call, open, type, type Project } from './project'

const CONFIG = '.docs/.yobta/tutor.json'
const OKF = '.docs/.yobta/tutor/okf.md'
const SECRET = 'a secret of the project'

/** A project that delivers a correction for `okf`, except for what a test breaks. */
const broken = (change: Partial<Project>): Project =>
  ({ ...change, files: { [CONFIG]: '{}', [OKF]: SECRET, ...change.files } })

const unparsed = `config could not be parsed: /work/${CONFIG}`
const invalid = `the \`corrections\` setting is invalid in /work/${CONFIG}: expected the path of a directory inside the project, relative to its root`
const unread = (reason: string) => `correction could not be read: /work/${OKF} (${reason})`

const faults: [string, Project, string][] = [
  ['missing config', { files: { [OKF]: SECRET } }, 'config not found: .yobta/tutor.json in /work'],
  ['broken config', broken({ files: { [CONFIG]: `{ ${SECRET}` } }), unparsed],
  ['config that is no object', broken({ files: { [CONFIG]: `["${SECRET}"]` } }), unparsed],
  ['unreadable config', broken({ errors: { [CONFIG]: 'EACCES' } }), unparsed],
  ['`corrections` that is no text', broken({ files: { [CONFIG]: '{"corrections": null}' } }), invalid],
  ['`corrections` that is empty', broken({ files: { [CONFIG]: '{"corrections": ""}' } }), invalid],
  ['missing corrections directory', { files: { [CONFIG]: '{}' } }, 'corrections directory not found: /work/.docs/.yobta/tutor'],
  ['missing directory named in the config', broken({ files: { [CONFIG]: '{"corrections": "rules"}' } }), 'corrections directory not found: /work/rules'],
  ['directory whose name breaks the line', broken({ files: { [CONFIG]: '{"corrections": "a\\nb\\u202ec"}' } }), 'corrections directory not found: /work/a?b?c'],
  ['unreadable correction', broken({ errors: { [OKF]: 'EACCES' } }), unread('Permission denied')],
  ['unreadable corrections directory', broken({ errors: { '.docs/.yobta/tutor': 'EACCES' } }), 'corrections directory could not be read: /work/.docs/.yobta/tutor (Permission denied)'],
  ['unreadable project without Git', broken({ git: 'missing', errors: { '.': 'EACCES' } }), 'config could not be looked up: /work could not be read (Permission denied)'],
  ['unreadable working directory without Git', broken({ git: 'missing', cwd: 'sub', files: { 'sub/x': '' }, errors: { sub: 'EACCES' } }), 'config could not be looked up: /work/sub could not be read (Permission denied)'],
  ['correction with another error', broken({ errors: { [OKF]: 'EIO' } }), unread('EIO')],
  ['correction that is a directory', { files: { [CONFIG]: '{}', [`${OKF}/x`]: SECRET } }, unread('it is not a file')],
  ['correction that is not UTF-8', broken({ files: { [OKF]: `${SECRET} caf\uFFFD` } }), unread('it is not UTF-8')],
  ['empty correction', broken({ files: { [OKF]: ' \n' } }), unread('it is empty')],
  ['failing Git', broken({ git: 'failing' }), 'config could not be looked up: git failed with exit code 128 in /work'],
  ['Git that exceeds the time limit', broken({ git: 'too slow' }), 'config could not be looked up: git could not be run or took longer than 5 seconds in /work'],
]

for (const [fault, project, line] of faults) {
  test(`${fault}: the skill runs once as if without the plugin, and the operator sees one line`, async ($, on) => {
    const received: any[] = []
    const seen = open(on, project, received)
    expect(await type($, 'okf')).toEqual({ text: '/okf' })
    expect(seen).toEqual({ context: [], warnings: [line], ran: 1 })
    expect(await call($, 'okf')).toEqual({ result: 'skill ran' })
    expect(seen).toEqual({ context: [], warnings: [line, line], ran: 2 })
    expect(received[0].command).toEqual({ name: 'okf', args: '' })
    expect(received[1].skill).toBe('okf')
  })
}

const slow = 'corrections could not be looked up and read within 5 seconds: Git or the disk is too slow'

for (const [what, change] of [
  ['one answer takes too long', { delays: { [OKF]: 12_000 } }],
  ['several answers take too long together', { delays: { [CONFIG]: 2000 } }],
  ['Git reaches its own limit', { delays: { '.git': 5000 }, git: 'too slow' }],
] as const) {
  test(`the skill runs without the correction after five seconds if ${what}`, async ($, on) => {
    const clock = mock.clock(on)
    const seen = open(on, broken(change), [], clock)
    const typed = type($, 'okf')
    await clock.advance(4999)
    expect(seen.ran).toBe(0)
    await clock.advance(1)
    expect(await typed).toEqual({ text: '/okf' })
    const called = call($, 'okf')
    await clock.advance(5000)
    expect(await called).toEqual({ result: 'skill ran' })
    await clock.advance(60_000)
    expect(seen).toEqual({ context: [], warnings: [slow, slow], ran: 2 })
  })
}

test('an error inside the hook costs neither the command nor the call', async ($, on) => {
  const seen = open(on, broken({ broken: true }))
  const line = 'the hook could not run, so no project corrections were applied'
  expect(await type($, 'okf')).toEqual({ text: '/okf' })
  expect(await call($, 'okf')).toEqual({ result: 'skill ran' })
  expect(seen).toEqual({ context: [], warnings: [line, line], ran: 2 })
})

test('a missing Git is no fault', async ($, on) => {
  const seen = open(on, broken({ git: 'missing' }))
  expect((await call($, 'okf')).context).toEqual([SECRET])
  expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
})

test('a skill without a correction gives no line', async ($, on) => {
  const seen = open(on, broken({}))
  await type($, 'tdd')
  expect(await call($, 'mattpocock-skills:tdd')).toEqual({ result: 'skill ran' })
  expect(seen).toEqual({ context: [], warnings: [], ran: 2 })
})

test('a name that cannot have a correction gives no line, even with a broken config', async ($, on) => {
  const seen = open(on, broken({ files: { [CONFIG]: '' } }))
  await type($, 'apps/web:deploy')
  expect(await call($, 'apps/web:deploy')).toEqual({ result: 'skill ran' })
  expect(seen).toEqual({ context: [], warnings: [], ran: 2 })
})
