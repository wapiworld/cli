/* Copyright 2013 - 2026 Waiterio LLC */
import agentfirstLoginCommand from '@monorepool/agentfirst/loginCommand.js'
import { setApiKeyForWapiworldClient } from '@wapiworld/client/apiKey.js'
import get from '@wapiworld/client/get.js'

import appUrl from './appUrl.js'
import brand from './brand.js'
import getApiUrl from './getApiUrl.js'
import packageJson from './package.json' with { type: 'json' }
import sessionStore from './sessionStore.js'

// Login from the shared factory:
//
//   wapiworld login             chooser on a TTY (browser, another device or
//                               API key)
//   wapiworld login --browser   app.wapiworld.com callback flow (as before),
//                               which can also be finished from another device
//   wapiworld login --device    approve a one-time code on app.wapiworld.com/cli
//                               from a phone or another computer (QR code)
//   wapiworld login --with-key  masked prompt; the secret is stored in
//                               ~/.wapiworld/ and verified before keeping it
//
// Headless (no TTY) it prints instructions and exits 1 instead of hanging.
// The secret is never accepted as an argument — argv lands in shell history
// and `ps` listings. Use WAPIWORLD_API_KEY for scripts and CI.
//
// The verify callback authenticates with ONLY the just-stored key (no
// session tokens are pushed into the client here), so a bad secret fails at
// login instead of at the first real command. `GET /api/projects` is in the
// default read-only key scopes, so a valid-but-narrow key still passes.
async function verifyApiKey() {
  setApiKeyForWapiworldClient(sessionStore.getApiKeySecret())

  const projects = await get({ url: 'projects' })

  return `Logged in with an API key — ${projects.length} project(s) visible.`
}

export default function loginCommand() {
  return agentfirstLoginCommand({
    ...brand,
    binaryName: 'wapiworld',
    appUrl,
    getApiUrl,
    version: packageJson.version,
    session: sessionStore,
    envKeyName: 'WAPIWORLD_API_KEY',
    verify: verifyApiKey,
  })
}
