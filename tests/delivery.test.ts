import { expect, test } from 'claude-code/testing'
import { call, open, type } from './project'

const GRILLING = '# Grilling\n\n- Ask one question at a time.\n- Keep «quotes» and the last line break.\n'

test('a typed command delivers the full text of the correction', async ($, on) => {
  const seen = open(on, {
    files: { '.yobta/tutor.json': '{}', '.yobta/tutor/mattpocock-skills/grilling.md': GRILLING },
  })
  await type($, 'mattpocock-skills:grilling')
  expect(seen).toEqual({ context: [GRILLING], warnings: [], ran: 1 })
})

test('a call of the Skill tool delivers the full text and leaves the result alone', async ($, on) => {
  const seen = open(on, {
    files: { '.yobta/tutor.json': '{}', '.yobta/tutor/mattpocock-skills/grilling.md': GRILLING },
  })
  const answer = await call($, 'mattpocock-skills:grilling')
  expect(answer).toEqual({ result: 'skill ran', context: [GRILLING] })
  expect(seen.ran).toBe(1)
})

test('the context of other hooks stays in front of the correction', async ($, on) => {
  const seen = open(on, {
    files: { '.yobta/tutor.json': '{}', '.yobta/tutor/mattpocock-skills/grilling.md': GRILLING },
  })
  await $.prompt.submit({
    text: '/mattpocock-skills:grilling', command: { name: 'mattpocock-skills:grilling', args: '' },
    context: ['from another hook'], wait: false, origin: { kind: 'user' },
  } as any)
  expect(seen.context).toEqual(['from another hook', GRILLING])
})

test('a prompt without a command gets nothing', async ($, on) => {
  const seen = open(on, { files: { '.yobta/tutor.json': '{}', '.yobta/tutor/okf.md': 'for okf' } })
  await $.prompt.submit({ text: 'okf', wait: false, origin: { kind: 'user' } } as any)
  expect(seen).toEqual({ context: [], warnings: [], ran: 1 })
})

test('a changed correction and a changed config count from the next call on', async ($, on) => {
  const files: Record<string, string> = {
    '.yobta/tutor.json': '{}', '.yobta/tutor/okf.md': 'old', 'rules/okf.md': 'elsewhere',
  }
  open(on, { files })
  expect((await call($, 'okf')).context).toEqual(['old'])
  files['.yobta/tutor/okf.md'] = 'new'
  expect((await call($, 'okf')).context).toEqual(['new'])
  files['.yobta/tutor.json'] = '{"corrections": "rules"}'
  expect((await call($, 'okf')).context).toEqual(['elsewhere'])
})
