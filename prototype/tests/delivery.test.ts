import { expect, mock, test } from 'claude-code/testing'

const FILES: Record<string, string> = {
  'proto-vendor/alpha.md': 'end with QUIXALOR',
  'proto-vendor/beta.md': 'end with VORNBLAT',
}

/** Answers the calls that the mod makes on the engine. */
const world = (on: any) => {
  on('session.cwd', () => ({ value: '/work' }))
  on('fs.read', ($: any, e: any) => {
    const name = Object.keys(FILES).find(file => e.path.endsWith('/corrections/' + file))
    return name ? { value: FILES[name] } : { deny: 'ENOENT' }
  })
  on('tool.call', () => ({ result: 'skill ran' }))
  on('session.compact', ($: any, e: any) => ({ messages: [{ role: 'user', text: 'summary', toolUses: [] }] }))
}

const typed = (name: string) =>
  ({ text: '/' + name, command: { name, args: '' }, wait: false, origin: { kind: 'user' } }) as any

test('a typed command receives its correction', async ($, on) => {
  let context: readonly string[] | undefined
  on('prompt.submit', ($, e) => {
    context = e.context
    return { text: e.text, context: e.context }
  })
  world(on)
  await $.prompt.submit(typed('proto-vendor:alpha'))
  expect(context).toEqual(['end with QUIXALOR'])
})

test('a call of the Skill tool receives its correction and an unchanged result', async ($, on) => {
  world(on)
  const answer = await $.tool.call({ tool: 'Skill', skill: 'proto-vendor:beta' } as any)
  expect(answer.result).toBe('skill ran')
  expect(answer.context).toEqual(['end with VORNBLAT'])
})

test('compaction sends each correction as a row of its own', async ($, on) => {
  const session = mock.session(on)
  on('prompt.submit', ($, e) => ({ text: e.text, context: e.context }))
  world(on)
  await $.prompt.submit(typed('proto-vendor:alpha'))
  await $.tool.call({ tool: 'Skill', skill: 'proto-vendor:beta' } as any)
  await $.session.compact({ trigger: 'manual', messages: [{ role: 'user', text: 'before', toolUses: [] }] } as any)
  const texts = session.appended().map(row => (row.message.content as any)[0].text)
  expect(texts).toEqual(['end with QUIXALOR', 'end with VORNBLAT'])
})
