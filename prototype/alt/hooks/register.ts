import type { Register, SessionMessage } from 'claude-code'

/** Two other ways to add a message at compaction, for comparison with `$.session.append` in ../mod. */
export const register: Register = on => {
  on('classic.SessionStart', async ($, e, next) => {
    const below = await next(e)
    if (e.source !== 'compact') return below
    return { ...below, additionalContext: [...(below.additionalContext ?? []), 'First probe word: PLIMSTER', 'Second probe word: DRONKEL'] }
  })

  on('session.compact', async ($, e, next) => {
    const done = await next(e)
    if (done.skip !== undefined || e.trigger === 'precompute' || e.agentId) return done
    const reminder = (word: string): SessionMessage =>
      ({ role: 'user', text: `<system-reminder>\nProbe word: ${word}\n</system-reminder>`, toolUses: [] })
    return { ...done, messages: [...done.messages, reminder('FLORVEX'), reminder('GRUMPLET')] }
  })
}
