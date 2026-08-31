/* Copyright 2013 - 2026 Waiterio LLC */
import agentfirstLogoutCommand from '@monorepool/agentfirst/logoutCommand.js'

import sessionStore from './sessionStore.js'

// Clears the whole ~/.wapiworld/ store: session tokens and any stored API
// key secret. A WAPIWORLD_API_KEY exported in the shell stays in effect —
// the factory says so out loud rather than silently staying authenticated.
export default function logoutCommand() {
  return agentfirstLogoutCommand({
    binaryName: 'wapiworld',
    session: sessionStore,
    envKeyName: 'WAPIWORLD_API_KEY',
  })
}
