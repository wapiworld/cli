/* Copyright 2013 - 2026 Waiterio LLC */
import agentfirstSchemaCommand from '@monorepool/agentfirst/schemaCommand.js'

import instancesCommand from './instancesCommand.js'
import keysCommand from './keysCommand.js'
import loginCommand from './loginCommand.js'
import logoutCommand from './logoutCommand.js'
import messagesCommand from './messagesCommand.js'
import projectsCommand from './projectsCommand.js'
import sendCommand from './sendCommand.js'
import signupCommand from './signupCommand.js'
import skillsCommand from './skillsCommand.js'

// `wapiworld schema` — the whole command tree as JSON, so an agent can
// discover commands, options, and arguments without scraping --help text.
//
// Built from the same factories index.js composes (the factory's
// commandFactories mode) rather than the assembled program, so this file
// stays a plain zero-argument `*Command.js` factory — which is what lets the
// skills package's cliSkillDrift test introspect `schema` like any other
// command. The list includes schemaCommand itself, lazily, so the emitted
// tree describes the CLI exactly as it runs.
function schemaCommand() {
  return agentfirstSchemaCommand({
    binaryName: 'wapiworld',
    description: 'wapiworld cli',
    commandFactories: [
      instancesCommand,
      keysCommand,
      loginCommand,
      logoutCommand,
      messagesCommand,
      projectsCommand,
      schemaCommand,
      sendCommand,
      signupCommand,
      skillsCommand,
    ],
  })
}

export default schemaCommand
