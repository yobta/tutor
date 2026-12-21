// PROTOTYPE, delete me. Probes the mod API for the think-in-math rethink reminder.
// Logs facts as JSON lines and adds a visible marker to the model's context.
import type { EngineInterface, Register } from 'claude-code'

const OUTSIDE = '/private/tmp/claude-501/s/210532947358/scratchpad/proto-log.jsonl'
const WRITERS = ['Write', 'Edit', 'MultiEdit', 'NotebookEdit', 'Bash']

let chain = Promise.resolve()
const log = ($: EngineInterface, entry: Record<string, unknown>) => {
  chain = chain.then(async () => {
    const line = JSON.stringify({ at: Date.now(), ...entry }) + '\n'
    for (const path of [OUTSIDE, `${await $.session.root()}/PROTOTYPE-log.jsonl`]) {
      try {
        const old = await $.fs.read(path).catch(() => '')
        await $.fs.write(path, old + line)
        return
      } catch (error) {
        if (path !== OUTSIDE) $.ui.log(`log failed: ${String(error)}`)
      }
    }
  })
}

type Snapshot = { ms: number; error?: string; changes?: { path: string; state: string; mtimeMs?: number }[]; unknown?: string }

const snapshot = async ($: EngineInterface, path: string): Promise<Snapshot> => {
  const start = Date.now()
  if (await $.env.get('PROTO_GIT')) {
    const answer = await $.process.run(['git', 'status', '--porcelain', '-z', '--untracked-files=all'], { cwd: path, env: { LC_ALL: 'C' } })
    const changes = []
    for (const entry of answer.stdout.split('\0').filter(Boolean)) {
      const file = entry.slice(3)
      const stat = await $.fs.stat(`${path}/${file}`).catch(() => undefined)
      changes.push({ path: file, state: entry.slice(0, 2), mtimeMs: stat?.mtimeMs })
    }
    return { ms: Date.now() - start, changes }
  }
  try {
    const answer = await $.vcs.status({ path })
    if (answer.unknown !== undefined) return { ms: Date.now() - start, unknown: answer.unknown }
    const changes = []
    for (const change of answer.changes) {
      const stat = await $.fs.stat(`${path}/${change.path}`).catch(() => undefined)
      changes.push({ path: change.path, state: change.state, mtimeMs: stat?.mtimeMs })
    }
    return { ms: Date.now() - start, changes }
  } catch (error) {
    return { ms: Date.now() - start, error: String(error) }
  }
}

const written = (before: Snapshot, after: Snapshot) => {
  const old = new Map((before.changes ?? []).map(c => [c.path, `${c.state}@${c.mtimeMs}`]))
  return (after.changes ?? []).filter(c => old.get(c.path) !== `${c.state}@${c.mtimeMs}`).map(c => c.path)
}

export const register: Register = on => {
  on('prompt.submit', async ($, e, next) => {
    log($, { event: 'prompt.submit', text: e.text.slice(0, 60), command: e.command?.name, origin: e.origin, isMeta: e.isMeta, turnId: e.turnId })
    return next(e)
  })

  on('tool.call', { tool: ['Write', 'Edit', 'MultiEdit', 'NotebookEdit', 'Bash'] }, async ($, e, next) => {
    const any = e as unknown as Record<string, unknown>
    const cwd = await $.session.cwd()
    const root = await $.session.root()
    const watch = WRITERS.includes(String(any.tool))
    const before = watch ? await snapshot($, cwd) : undefined
    const answer = await next(e)
    const result = answer as unknown as Record<string, unknown>
    if (!watch) {
      log($, { event: 'tool.call', tool: any.tool, agentId: any.agentId ?? null, cwd })
      return answer
    }
    const after = await snapshot($, cwd)
    const files = before && written(before, after)
    log($, {
      event: 'tool.call', tool: any.tool, agentId: any.agentId ?? null, cwd, root,
      keys: Object.keys(any), file_path: any.file_path, notebook_path: any.notebook_path,
      command: any.command, run_in_background: any.run_in_background,
      answerKeys: Object.keys(result), isError: result.isError, deny: result.deny,
      before, after, written: files,
    })
    if (result.deny !== undefined) return answer
    const marker = `PROTO-REMINDER tool=${String(any.tool)} id=${String(any.tool_use_id)} agent=${String(any.agentId ?? 'main')} path=${String(any.file_path ?? any.notebook_path ?? '-')} vcs=${JSON.stringify(files ?? [])}`
    return { ...answer, context: [...(answer.context ?? []), marker] }
  })
}
