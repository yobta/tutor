import { expect, test } from 'claude-code/testing'
import { call, open, type, type Project } from './project'

const CONFIG = '.yobta/tutor.json'
const RULE = 'rule of the project'
const FOREIGN = 'text from elsewhere'

/** Places that the hook must not read from. */
const foreign: [string, string][] = [
  ['outside the checkout', '/elsewhere'],
  ['in a directory whose name starts like the checkout', '/work-old'],
  ['in `.git`', '.git/rules'],
  ['in `.git` by another case of its name', '.GIT/rules'],
  ['in a nested repository', 'vendor/lib/rules'],
]

const project = (change: Partial<Project>): Project => ({ ...change, files: {
  [CONFIG]: '{}',
  'vendor/lib/.git/HEAD': 'ref: refs/heads/main',
  ...Object.fromEntries(foreign.map(([, place]) => [`${place}/okf.md`, FOREIGN])),
  ...change.files,
} })

const refused = async ($: any, on: any, where: Project, line: string) => {
  const seen = open(on, where)
  await type($, 'okf')
  expect(await call($, 'okf')).toEqual({ result: 'skill ran' })
  expect(seen).toEqual({ context: [], warnings: [line, line], ran: 2 })
}

const invalid = 'the `corrections` setting is invalid in /work/.yobta/tutor.json: expected the path of a directory inside the project, relative to its root'

for (const setting of ['/elsewhere', '../elsewhere', 'docs/../../elsewhere', '.git/rules', '.GIT/rules', 'vendor/lib/rules']) {
  test(`nothing is delivered for the setting ${setting}`, ($, on) =>
    refused($, on, project({ files: { [CONFIG]: JSON.stringify({ corrections: setting }) } }), invalid))
}

for (const [where, place] of foreign) {
  test(`nothing is delivered through a symlink to a file ${where}`, ($, on) =>
    refused($, on, project({ links: { '.yobta/tutor/okf.md': `${place}/okf.md` } }),
      'correction could not be read: /work/.yobta/tutor/okf.md (it is outside the project)'))

  test(`nothing is delivered through a corrections directory that is a symlink to one ${where}`, ($, on) =>
    refused($, on, project({ files: { [CONFIG]: '{"corrections": "rules"}' }, links: { rules: place } }), invalid))
}

test('nothing is delivered through a vendor directory that is a symlink out of the project', async ($, on) => {
  const seen = open(on, project({ files: { '.yobta/tutor/okf.md': RULE }, links: { '.yobta/tutor/okf-skills': '/elsewhere' } }))
  expect(await call($, 'okf-skills:okf')).toEqual({ result: 'skill ran' })
  expect(seen.warnings).toEqual(['correction could not be read: /work/.yobta/tutor/okf-skills/okf.md (it is outside the project)'])
})

test('nothing is delivered from the default directory if it is a symlink out of the project', ($, on) =>
  refused($, on, project({ links: { '.yobta/tutor': '/elsewhere' } }),
    'corrections directory is outside the project: /work/.yobta/tutor'))

test('a config that is a symlink out of the project is not used', ($, on) => {
  const { [CONFIG]: _, ...files } = project({ files: { '/elsewhere/tutor.json': '{}', '.yobta/tutor/okf.md': RULE } }).files
  return refused($, on, { files, links: { [CONFIG]: '/elsewhere/tutor.json' } }, 'config could not be parsed: /work/.yobta/tutor.json')
})

test('a symlink that leads nowhere is named', ($, on) =>
  refused($, on, project({ links: { '.yobta/tutor/okf.md': 'gone.md' } }),
    'correction could not be read: /work/.yobta/tutor/okf.md (No such file or directory)'))

test('a symlink to a file that is no Markdown is not delivered', ($, on) =>
  refused($, on, project({ files: { '.env': 'TOKEN=1' }, links: { '.yobta/tutor/okf.md': '.env' } }),
    'correction could not be read: /work/.yobta/tutor/okf.md (it is not a .md file)'))

test('symlinks to a file and to a directory inside the checkout are delivered', async ($, on) => {
  const seen = open(on, project({
    files: { [CONFIG]: '{"corrections": "rules"}', 'docs/shared.md': RULE, 'docs/rules/tdd.md': 'another rule' },
    links: { rules: 'docs/rules', 'docs/rules/okf.md': 'docs/shared.md' },
  }))
  await type($, 'okf')
  await type($, 'tdd')
  expect(seen).toEqual({ context: [RULE, 'another rule'], warnings: [], ran: 2 })
})

const own = { [CONFIG]: '{}', '.yobta/tutor/okf.md': RULE }

test('a worktree of the same repository delivers its own correction', async ($, on) => {
  open(on, { cwd: '/tree/sub', checkouts: { '/tree': '/work/.git' }, files: {
    ...own, '/tree/.yobta/tutor.json': '{}', '/tree/.yobta/tutor/okf.md': 'rule of the worktree',
  } })
  expect((await call($, 'okf')).context).toEqual(['rule of the worktree'])
})

const other = { '/other/.yobta/tutor.json': '{}', '/other/.yobta/tutor/okf.md': FOREIGN }
const unrelated: [string, Project][] = [
  ['in an unrelated repository', { cwd: '/other', checkouts: { '/other': '/other/.git' }, files: { ...own, ...other } }],
  ['in a nested repository', { cwd: 'lib', checkouts: { '/work/lib': '/work/lib/.git' }, files: { ...own, 'lib/.yobta/tutor.json': '{}', 'lib/.yobta/tutor/okf.md': FOREIGN } }],
  ['outside every repository', { cwd: '/other', files: { ...own, ...other } }],
  ['in a repository, in a session started outside every repository', { git: 'no repository', cwd: '/other', checkouts: { '/other': '/other/.git' }, files: { ...own, ...other } }],
  ['outside the starting directory without a Git program', { git: 'missing', cwd: '/other', files: { ...own, ...other } }],
]
for (const [where, project] of unrelated) {
  test(`a skill used ${where} gets nothing, and that is no fault`, async ($, on) => {
    const seen = open(on, project)
    await type($, 'okf')
    expect(await call($, 'okf')).toEqual({ result: 'skill ran' })
    expect(seen).toEqual({ context: [], warnings: [], ran: 2 })
  })
}

test('without a Git program, the config of a nested repository is passed over', async ($, on) => {
  open(on, { git: 'missing', files: {
    'a/.git/HEAD': '', 'a/.yobta/tutor.json': '{}', 'a/.yobta/tutor/okf.md': FOREIGN,
    'b/.yobta/tutor.json': '{}', 'b/.yobta/tutor/okf.md': RULE,
  } })
  expect((await call($, 'okf')).context).toEqual([RULE])
})

test('a working directory reached through a symlink belongs to the project', async ($, on) => {
  open(on, { cwd: '/short', links: { '/short': 'a/b' }, files: { ...own, 'a/b/c': '' } })
  expect((await call($, 'okf')).context).toEqual([RULE])
})
