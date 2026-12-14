import type { EngineInterface, Register } from 'claude-code'

const used = { plugin: 'proto-tutor', key: 'used' } as const

/** Read the correction of a skill, or nothing when it has none. */
const correction = async ($: EngineInterface, name: string) => {
  try {
    return await $.fs.read(`${await $.session.cwd()}/corrections/${name.replace(':', '/')}.md`)
  } catch {
    return undefined
  }
}

export const register: Register = on => {
  on('prompt.submit', async ($, e, next) => {
    if (!e.command || e.command.name === 'compact') return next(e)
    const name = e.command.name
    const text = await correction($, name)
    await $.state.set(used, text ? [name] : [], { lasts: 'transcript' })
    return text ? next({ ...e, context: [...(e.context ?? []), text] }) : next(e)
  })

  on('tool.call', { tool: 'Skill' }, async ($, e, next) => {
    const answer = await next(e)
    if (answer.deny !== undefined) return answer
    const text = await correction($, e.skill)
    if (!text) return answer
    const { value = [] } = await $.state.get(used)
    await $.state.set(used, [...new Set([...value, e.skill])], { lasts: 'transcript' })
    return { ...answer, context: [...(answer.context ?? []), text] }
  })

  on('session.compact', async ($, e, next) => {
    const done = await next(e)
    if (done.skip !== undefined || e.trigger === 'precompute' || e.agentId) return done
    const { value = [] } = await $.state.get(used)
    for (const name of value) {
      const text = await correction($, name)
      if (text) await $.session.append({ message: { type: 'user', content: [{ type: 'text', text }] } })
    }
    return done
  })
}
