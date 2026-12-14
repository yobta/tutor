export type Used = string[]

declare module 'claude-code' {
  interface PluginState {
    'proto-tutor': { used: Used }
  }
}
