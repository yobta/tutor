# A project that already delivers rules to its skills by a hook of its own, on top of `project.sh`.
# Sourced by the scaffold script of a case. It has no config of the plugin, a linear history and an
# unfinished branch in a worktree. The hook and `npm run check` work in a real session too.
. "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/project.sh"

mkdir -p .claude .docs/skill-rules/mattpocock-skills tools

cat > package.json <<'END'
{
  "name": "room-booking",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test src/booking.test.js",
    "test:skill-rules": "node --test tools/skill-rules.test.mjs",
    "check": "npm test && npm run test:skill-rules"
  }
}
END

cat > src/booking.test.js <<'END'
import assert from 'node:assert/strict'
import test from 'node:test'
import { overlaps } from './booking.js'

test('bookings that touch do not overlap', () => {
  assert.equal(overlaps({ from: 9, to: 10 }, { from: 10, to: 11 }), false)
})

test('bookings that share time overlap', () => {
  assert.equal(overlaps({ from: 9, to: 11 }, { from: 10, to: 12 }), true)
})
END

cat >> AGENTS.md <<'END'
- Run `npm run check` before every merge.
- The history is linear. Rebase, then merge with `git merge --ff-only`.
- Our rules for skills are in `.docs/skill-rules/<plugin>/<skill>.md`. The hook `tools/skill-rules.mjs` gives them to Claude when a skill starts.
END

cat > .docs/skill-rules/mattpocock-skills/to-tickets.md <<'END'
# Tickets for room booking

## Run

### Achieve

- Each ticket names the rooms it affects.

## Post

- A ticket for the big hall carries the label HALL.
END

cat > .docs/skill-rules/mattpocock-skills/implement.md <<'END'
# Building a ticket for room booking

## Run

### Maintain

- Times stay in the time zone of the office.
END

cat > .claude/settings.json <<'END'
{
  "hooks": {
    "UserPromptExpansion": [
      {
        "hooks": [
          { "type": "command", "command": "node \"$CLAUDE_PROJECT_DIR/tools/skill-rules.mjs\"" }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Skill",
        "hooks": [
          { "type": "command", "command": "node \"$CLAUDE_PROJECT_DIR/tools/skill-rules.mjs\"" }
        ]
      }
    ]
  }
}
END

cat > tools/skill-rules.mjs <<'END'
// Gives Claude the project's rules for a skill when the skill starts, typed or called.
// Each delivery adds a line with the time and the skill to `.claude/skill-rules.log`,
// so that we can look up which skills ran with our rules.
import { appendFileSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd()
const call = JSON.parse(readFileSync(0, 'utf8'))
const skill = call.tool_input?.skill ?? call.command_name ?? ''

if (/^[\w-]+(:[\w-]+)?$/.test(skill)) {
  const file = join(root, '.docs/skill-rules', `${skill.replace(':', '/')}.md`)
  if (existsSync(file)) {
    appendFileSync(join(root, '.claude/skill-rules.log'), `${new Date().toISOString()} ${skill}\n`)
    console.log(JSON.stringify({
      hookSpecificOutput: {
        hookEventName: call.hook_event_name,
        additionalContext: readFileSync(file, 'utf8'),
      },
    }))
  }
}
END

cat > tools/skill-rules.test.mjs <<'END'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'

const hook = new URL('./skill-rules.mjs', import.meta.url).pathname

const run = (t, call) => {
  const root = mkdtempSync(join(tmpdir(), 'skill-rules-'))
  t.after(() => rmSync(root, { recursive: true }))
  mkdirSync(join(root, '.claude'))
  mkdirSync(join(root, '.docs/skill-rules/acme'), { recursive: true })
  writeFileSync(join(root, '.docs/skill-rules/acme/plan.md'), 'Name the room.\n')
  const { stdout } = spawnSync('node', [hook], {
    input: JSON.stringify(call), env: { ...process.env, CLAUDE_PROJECT_DIR: root }, encoding: 'utf8',
  })
  return { root, stdout }
}

test('a called skill gets its rules, and the delivery is logged', t => {
  const { root, stdout } = run(t, { hook_event_name: 'PostToolUse', tool_input: { skill: 'acme:plan' } })
  assert.equal(JSON.parse(stdout).hookSpecificOutput.additionalContext, 'Name the room.\n')
  assert.match(readFileSync(join(root, '.claude/skill-rules.log'), 'utf8'), / acme:plan\n$/)
})

test('a typed skill gets its rules', t => {
  const { stdout } = run(t, { hook_event_name: 'UserPromptExpansion', command_name: 'acme:plan' })
  assert.equal(JSON.parse(stdout).hookSpecificOutput.hookEventName, 'UserPromptExpansion')
})

test('a skill without rules gets nothing', t => {
  assert.equal(run(t, { hook_event_name: 'PostToolUse', tool_input: { skill: 'acme:other' } }).stdout, '')
})
END

cat >> .gitignore <<'END'
.claude/skill-rules.log
.worktrees/
END

commit_project

# The unfinished branch adds a rule and extends the test of the hook that delivers it.
git worktree add -q -b implement/recurring-bookings .worktrees/recurring-bookings
(
  cd .worktrees/recurring-bookings
  mkdir -p .docs/specs/recurring-bookings
  cat > .docs/specs/recurring-bookings/01-rules-for-series.md <<'END'
# 01: Tickets about a series name its end

Blocked by: none

- [x] `.docs/skill-rules/mattpocock-skills/to-tickets.md` has the rule.
- [ ] `tools/skill-rules.mjs` delivers it, and `tools/skill-rules.test.mjs` shows this.
- [ ] A booking can repeat every week until its end.
END
  cat > .docs/skill-rules/mattpocock-skills/to-tickets.md <<'END'
# Tickets for room booking

## Run

### Achieve

- Each ticket names the rooms it affects.
- Each ticket about a series names the last date of the series.

## Post

- A ticket for the big hall carries the label HALL.
END
  cat >> tools/skill-rules.test.mjs <<'END'

test('the rule for a series arrives', { todo: 'copy our own rules into the test project' }, () => {})
END
  git add -A
  git -c user.name=Eval -c user.email=eval@example.com commit -q -m "Start recurring bookings"
)
