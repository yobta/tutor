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
