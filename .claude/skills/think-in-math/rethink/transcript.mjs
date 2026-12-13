import { readFileSync, statSync } from 'node:fs'

const UTF8 = 'utf8'
const NEWLINE = '\n'
const TRANSCRIPT_START = 0
const NO_INPUT = ''
const PATH_SEPARATOR = '/'

const CLAUDE_RECORDS = new Set(['user', 'assistant', 'system', 'summary'])
const CLAUDE_ASSISTANT = 'assistant'
const CLAUDE_TOOL_CALL = 'tool_use'
const CLAUDE_WRITERS = { Write: 'file_path', Edit: 'file_path', MultiEdit: 'file_path', NotebookEdit: 'notebook_path', Bash: 'command' }
const CODEX_RECORDS = new Set(['session_meta', 'response_item', 'event_msg', 'turn_context', 'compacted'])
const CODEX_ITEM = 'response_item'
const CODEX_LOCAL_SHELL = 'local_shell_call'
const CODEX_CALL_INPUT = { function_call: 'arguments', custom_tool_call: 'input' }
const CODEX_WRITERS = new Set(['apply_patch', 'shell', 'exec_command'])

const PATH_CHARACTER = '[\\w./-]'
const REGEX_SPECIAL = /[.*+?^${}()|[\]\\]/g
const ESCAPED = '\\$&'
const CURRENT_DIRECTORY = /(?<![\w./-])\.\//g
const EVERY = 'g'

const orUndefined = (read) => {
  try {
    return read()
  } catch {
    return undefined
  }
}

const parsed = (line) => orUndefined(() => JSON.parse(line))

const isRecord = (value) => value !== null && typeof value === 'object'

const knownRecord = (record) => CLAUDE_RECORDS.has(record.type) || CODEX_RECORDS.has(record.type)

const claudeWriteInputs = (record) => {
  const content = record.type === CLAUDE_ASSISTANT && record.isSidechain !== true ? record.message?.content : undefined
  if (!Array.isArray(content)) return []
  return content
    .filter((part) => part?.type === CLAUDE_TOOL_CALL && Object.hasOwn(CLAUDE_WRITERS, part.name))
    .map((part) => String(part.input?.[CLAUDE_WRITERS[part.name]] ?? NO_INPUT))
}

const codexWriteInputs = (record) => {
  const payload = record.type === CODEX_ITEM ? record.payload : undefined
  if (payload?.type === CODEX_LOCAL_SHELL) return [JSON.stringify(payload.action ?? {})]
  const field = CODEX_CALL_INPUT[payload?.type]
  return field && CODEX_WRITERS.has(payload.name) ? [String(payload[field] ?? NO_INPUT)] : []
}

const writeInputs = (record) => [...claudeWriteInputs(record), ...codexWriteInputs(record)]

const records = (text) => text.split(NEWLINE).map(parsed).filter(isRecord)

const escaped = (text) => text.replace(REGEX_SPECIAL, ESCAPED)

const relativeToProject = (root) => {
  const projectPrefix = new RegExp(escaped(`${root}${PATH_SEPARATOR}`), EVERY)
  return (input) => input.replace(projectPrefix, NO_INPUT).replace(CURRENT_DIRECTORY, NO_INPUT)
}

const standalone = (path) => new RegExp(`(?<!${PATH_CHARACTER})${escaped(path)}(?!${PATH_CHARACTER})`)

const namedIn = (inputs) => (path) => {
  const pattern = standalone(path)
  return inputs.some((input) => pattern.test(input))
}

export const NO_TRANSCRIPT = { length: () => undefined, writesSince: () => undefined }

export const transcriptFile = (path, root) => ({
  length: () => orUndefined(() => statSync(path).size),
  writesSince: (start) => {
    const bytes = orUndefined(() => readFileSync(path))
    if (bytes === undefined || !records(bytes.toString(UTF8)).some(knownRecord)) return undefined
    const turn = records(bytes.subarray(start <= bytes.length ? start : TRANSCRIPT_START).toString(UTF8))
    return namedIn(turn.flatMap(writeInputs).map(relativeToProject(root)))
  },
})
