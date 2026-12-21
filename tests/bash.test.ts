import { expect, mock, test } from 'claude-code/testing'
import { bash, open, put, type Project } from './project'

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
