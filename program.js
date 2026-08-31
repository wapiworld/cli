/* Copyright 2013 - 2026 Waiterio LLC */
import program from 'commander'

import instancesCommand from './instancesCommand.js'
import keysCommand from './keysCommand.js'
import loginCommand from './loginCommand.js'
import logoutCommand from './logoutCommand.js'
import messagesCommand from './messagesCommand.js'
import packageJson from './package.json' with { type: 'json' }
import projectsCommand from './projectsCommand.js'
import schemaCommand from './schemaCommand.js'
import sendCommand from './sendCommand.js'
import signupCommand from './signupCommand.js'
import skillsCommand from './skillsCommand.js'

program
  .name('wapiworld')
  .description('wapiworld cli')
  .version(packageJson.version)
  .addCommand(instancesCommand())
  .addCommand(keysCommand())
  .addCommand(loginCommand())
  .addCommand(logoutCommand())
  .addCommand(messagesCommand())
  .addCommand(projectsCommand())
  .addCommand(schemaCommand())
  .addCommand(sendCommand())
  .addCommand(signupCommand())
  .addCommand(skillsCommand())

export default program
