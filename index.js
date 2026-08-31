#!/usr/bin/env node
/* Copyright 2013 - 2026 Waiterio LLC */
import { existsSync, realpathSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

// Default to production — the CLI is a customer tool and must never quietly
// talk to a dev box. But do NOT clobber an explicit choice, otherwise there is
// no way to point the CLI at a local stack while developing against it:
//
//   WAITERIO_ENV=development wapiworld messages list --instanceId …
//   WAPIWORLD_API_URL=http://localhost:25399 wapiworld instances list
//
// (WAPIWORLD_API_URL wins over both — see @wapiworld/client getWapiworldApiUrl.)
if (
  process.argv[1] &&
  existsSync(process.argv[1]) &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
) {
  process.env.WAITERIO_ENV = process.env.WAITERIO_ENV || 'production'

  const { default: program } = await import('./program.js')

  program.parse(process.argv)
}
