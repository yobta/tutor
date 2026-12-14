import { expect, test } from 'claude-code/testing'
import { call, open, type Project } from './project'

/** A config in each of these directories, with a correction that names its place. */
const configs = (...places: string[]) => {
  const files: Project['files'] = {}
  for (const place of places) {
    files[`${place}.yobta/tutor.json`] = '{}'
    files[`${place}.yobta/tutor/okf.md`] = `from ${place || 'the root'}`
  }
  return files
}

test('the config closest to the root counts, then the first by path', async ($, on) => {
  const seen = open(on, { files: configs('a/b/', 'docs/', '.docs/') })
  expect((await call($, 'okf')).context).toEqual(['from .docs/'])
  expect(seen.warnings).toEqual([])
})

test('a config in the root wins over all others', async ($, on) => {
  open(on, { files: configs('a/b/', 'docs/', '.docs/', '') })
  expect((await call($, 'okf')).context).toEqual(['from the root'])
})

for (const git of ['no repository', 'missing'] as const) {
  test(`without Git (${git}), only the starting directory and its subdirectories count`, async ($, on) => {
    const project: Project = { git, cwd: 'a/b', files: configs('a/b/', 'docs/', '.docs/', '') }
    const seen = open(on, project)
    expect((await call($, 'okf')).context).toEqual(['from the root'])
    project.files = configs('a/b/', 'docs/', '.docs/')
    expect((await call($, 'okf')).context).toEqual(['from .docs/'])
    project.files = configs('a/b/')
    expect((await call($, 'okf')).context).toBeUndefined()
    expect(seen).toEqual({ context: [], warnings: ['config not found: .yobta/tutor.json in /work'], ran: 3 })
  })
}

test('a config that Git still lists but nobody has on disk is passed over', async ($, on) => {
  open(on, { files: configs('docs/'), deleted: ['.yobta/tutor.json'] })
  expect((await call($, 'okf')).context).toEqual(['from docs/'])
})

test('the `corrections` setting names a directory from the project root', async ($, on) => {
  const project: Project = { files: {
    '.docs/.yobta/tutor.json': '{}',
    '.docs/.yobta/tutor/okf.md': 'next to the config',
    'rules/okf.md': 'from the root',
    '.docs/.yobta/rules/okf.md': 'wrong',
  } }
  const seen = open(on, project)
  expect((await call($, 'okf')).context).toEqual(['next to the config'])
  project.files['.docs/.yobta/tutor.json'] = '{"corrections": "rules"}'
  expect((await call($, 'okf')).context).toEqual(['from the root'])
  project.files['.docs/.yobta/tutor.json'] = '{"corrections": "rules", "strict": true}'
  expect((await call($, 'okf')).context).toEqual(['from the root'])
  project.files['.docs/.yobta/tutor.json'] = '{"strict": true}'
  expect((await call($, 'okf')).context).toEqual(['next to the config'])
  expect(seen.warnings).toEqual([])
})
