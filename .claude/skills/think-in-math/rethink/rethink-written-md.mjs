import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { NO_TRANSCRIPT, transcriptFile } from './transcript.mjs'

export const EVENT = { promptSubmit: 'UserPromptSubmit', stop: 'Stop' }
export const BLOCK = 'block'
const RETHINK_INSTRUCTION = 'Call the think-in-math skill with --rethink for these files:'
const RETHINK_SCOPE = 'the hook started this rethink: write only the files the command of this turn lets you write, and give the proposed text for the rest'
const INPUT = { event: 'hook_event_name', session: 'session_id', cwd: 'cwd', transcript: 'transcript_path' }
const OUTPUT = { decision: 'decision', reason: 'reason' }
const MARKDOWN = '.md'
const HASH = 'sha256'
const HEX = 'hex'
const SPACE = ' '
const CLAUSE = '; '

const contentHash = (text) => createHash(HASH).update(text).digest(HEX)

const markdownPaths = (tree) => tree.list().filter((path) => path.endsWith(MARKDOWN))

const GENERATED_PAGE_HEAD = /^# .+\n\n> Rendered from .+\. Edit .+, never this file\.\n/

const handWritten = (text) => !GENERATED_PAGE_HEAD.test(text)

const STATUS_IN_HISTORY = /^(?:[>*-] +)*(?:\*\*)?Status(?::\*\*|\*\*:|:) +(?:resolved|closed)\b/im

const inHistory = (text) => STATUS_IN_HISTORY.test(text)

const rethinkable = (text) => handWritten(text) && !inHistory(text)

const hashesOf = (tree, textOf) => markdownPaths(tree)
  .map((path) => ({ path, text: textOf(path) }))
  .filter(({ text }) => text !== undefined && rethinkable(text))
  .map(({ path, text }) => ({ path, hash: contentHash(text) }))

const currentHashes = (tree) => hashesOf(tree, tree.read)
const committedHashes = (tree) => hashesOf(tree, tree.committed)
const hashes = (entries) => entries.map(({ hash }) => hash)

const rethinkReason = (written) => [[RETHINK_INSTRUCTION, ...written].join(SPACE), RETHINK_SCOPE].join(CLAUSE)

const interrupted = (state) => state?.open === true && state.hashes !== undefined

const TRANSCRIPT_START = 0

const turnState = (hashes, transcriptLength, open) => ({ hashes, transcriptLength, open })

const onPromptSubmit = (state, tree, transcript) => ({
  state: interrupted(state)
    ? turnState(state.hashes, state.transcriptLength, true)
    : turnState(hashes(currentHashes(tree)), transcript.length(), true),
  output: null,
})

const onStop = (state, tree, transcript) => {
  const seen = new Set(state?.hashes ?? hashes(committedHashes(tree)))
  const transcriptLength = state?.transcriptLength
  const current = currentHashes(tree)
  const changed = current.filter(({ hash }) => !seen.has(hash)).map(({ path }) => path)
  const wrote = transcript.writesSince(transcriptLength ?? TRANSCRIPT_START)
  const written = wrote === undefined ? changed : changed.filter(wrote)
  if (!written.length) return { state: turnState([...seen], transcriptLength, false), output: null }
  return {
    state: turnState([...seen, ...hashes(current)], transcriptLength, true),
    output: { [OUTPUT.decision]: BLOCK, [OUTPUT.reason]: rethinkReason(written) },
  }
}

const HANDLER = { [EVENT.promptSubmit]: onPromptSubmit, [EVENT.stop]: onStop }

export const decide = (event, state, tree, transcript = NO_TRANSCRIPT) => HANDLER[event](state, tree, transcript)

const GIT = 'git'
const TRACKED_AND_UNTRACKED_NOT_IGNORED = ['ls-files', '--cached', '--others', '--exclude-standard', '-z']
const SHOW = 'show'
const atHead = (path) => `HEAD:${path}`
const STDOUT_ONLY = ['ignore', 'pipe', 'ignore']
const NUL = '\0'
const NOTHING_LISTED = ''
const UTF8 = 'utf8'

const orUndefined = (read) => {
  try {
    return read()
  } catch {
    return undefined
  }
}

const readOrUndefined = (path) => orUndefined(() => readFileSync(path, UTF8))

const gitOrUndefined = (root, args) => orUndefined(() => execFileSync(GIT, args, { cwd: root, encoding: UTF8, stdio: STDOUT_ONLY }))

export const gitTree = (root) => ({
  list: () => (gitOrUndefined(root, TRACKED_AND_UNTRACKED_NOT_IGNORED) ?? NOTHING_LISTED).split(NUL).filter(Boolean),
  read: (path) => readOrUndefined(join(root, path)),
  committed: (path) => gitOrUndefined(root, [SHOW, atHead(path)]),
})

const transcriptOf = (path, root) => (typeof path === 'string' ? transcriptFile(path, root) : NO_TRANSCRIPT)

const STATE_DIR = join(tmpdir(), 'think-in-math-rethink')
const STATE_EXTENSION = '.json'
const UNSAFE_IN_FILE_NAME = /[^\w-]/g
const FILE_NAME_FILLER = '_'
const STDIN = 0
const SCRIPT_ARGUMENT = 1

const stateFile = (sessionId) => join(STATE_DIR, `${String(sessionId).replace(UNSAFE_IN_FILE_NAME, FILE_NAME_FILLER)}${STATE_EXTENSION}`)

const readState = (sessionId) => {
  const text = readOrUndefined(stateFile(sessionId))
  return text === undefined ? undefined : JSON.parse(text)
}

const writeState = (sessionId, state) => {
  mkdirSync(STATE_DIR, { recursive: true })
  writeFileSync(stateFile(sessionId), JSON.stringify(state))
}

const runHook = () => {
  const input = JSON.parse(readFileSync(STDIN, UTF8))
  const event = input[INPUT.event]
  if (!(event in HANDLER)) return
  const session = input[INPUT.session]
  const root = process.env.CLAUDE_PROJECT_DIR ?? input[INPUT.cwd]
  const { state, output } = decide(event, readState(session), gitTree(root), transcriptOf(input[INPUT.transcript], root))
  writeState(session, state)
  if (output) process.stdout.write(JSON.stringify(output))
}

const invokedDirectly = () => realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[SCRIPT_ARGUMENT])

if (invokedDirectly()) runHook()
