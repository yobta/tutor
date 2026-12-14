import { expect, test } from 'claude-code/testing'
import { call, open, type, type Project } from './project'

const project = (): Project => ({ files: {
  '.yobta/tutor.json': '{}',
  '.yobta/tutor/okf-skills/okf.md': 'for okf-skills:okf',
  '.yobta/tutor/okf.md': 'for okf',
  '.yobta/tutor/apps/web/deploy.md': 'for nobody',
} })

test('the exact name of a skill determines its file', async ($, on) => {
  const seen = open(on, project())
  await type($, 'okf-skills:okf')
  await type($, 'okf')
  expect(seen).toEqual({ context: ['for okf-skills:okf', 'for okf'], warnings: [], ran: 2 })
})

for (const name of ['okf-skills:OKF', 'OKF-skills:okf', 'apps/web:deploy', 'okf-skills/okf', 'okf-skills:', '..:okf', 'to-spec', 'other:okf']) {
  test(`${name} has no correction, and that is no fault`, async ($, on) => {
    const seen = open(on, project())
    await type($, name)
    expect((await call($, name)).context).toBeUndefined()
    expect(seen).toEqual({ context: [], warnings: [], ran: 2 })
  })
}
