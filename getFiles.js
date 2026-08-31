/* Copyright 2013 - 2026 Waiterio LLC */

import path from 'node:path'

import fs from 'fs-extra'

function getFiles_(dir) {
  let subdirs = fs.readdirSync(dir)
  // Skip node_modules and dot-dirs/files (.git, .claude, …). Descending into
  // dot-dirs is pointless for config discovery and blows up on the broken
  // symlinks that live in things like .claude/worktrees.
  subdirs = subdirs.filter(
    file => !file.startsWith('node_modules') && !file.startsWith('.'),
  )
  const files = subdirs.map(subdir => {
    const resource = path.resolve(dir, subdir)
    let stats
    try {
      stats = fs.statSync(resource)
    } catch {
      // Skip anything we can't stat (e.g. a broken symlink).
      return []
    }
    return stats.isDirectory() ? getFiles(resource) : resource
  })
  return files.reduce((a, f) => a.concat(f), [])
}

function getFiles(dir) {
  dir = dir || '.'
  let files = getFiles_(dir)

  files = files
    .map(file => file.replace(path.resolve('.'), ''))
    .filter(file => !file.startsWith('/.'))

  return files
}

export default getFiles
