/* Copyright 2013 - 2026 Waiterio LLC */
import agentfirstSignupCommand from '@monorepool/agentfirst/signupCommand.js'

import appUrl from './appUrl.js'
import getApiUrl from './getApiUrl.js'
import sessionStore from './sessionStore.js'

// The step that used to need a person. `login` assumes the account exists;
// an agent pointed at wapiworld.com for the first time has no account to log
// into, and the browser flow it fell into blocked for up to five minutes
// with nobody there to complete it.
//
//   wapiworld signup --email founder@example.com --json
//
// stores the session in the same ~/.wapiworld the browser flow writes, so
// every other command works immediately afterwards.
function signupCommand() {
  return agentfirstSignupCommand({
    binaryName: 'wapiworld',
    getApiUrl,
    appUrl,
    session: sessionStore,
  })
}

export default signupCommand
