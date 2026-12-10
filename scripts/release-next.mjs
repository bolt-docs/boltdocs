#!/usr/bin/env node
/**
 * Publish every public workspace package to npm under the `next` dist-tag.
 *
 * This is the prerelease channel for the 4.0 line. It deliberately does not
 * use `changeset publish`: that command derives the dist-tag from its own
 * release state and sends packages that have only ever been prereleases to
 * `latest`, which would silently move the stable tag. Here the tag is explicit
 * for every package, including brand-new ones and repeat prereleases.
 *
 * Versions are NOT bumped. The `next` channel is a preview of the versions in
 * the repository; promoting it to `latest` is a separate, explicit decision
 * (see RELEASING.md).
 *
 * Usage:
 *   node scripts/release-next.mjs --dry-run   # print what would be published
 *   node scripts/release-next.mjs             # publish to npm with --tag next
 */

import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const PACKAGES = path.join(ROOT, 'packages')
const TAG = 'next'
const dryRun = process.argv.includes('--dry-run')

function run(cmd, args, cwd) {
  return execFileSync(cmd, args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  })
}

function isPublished(name, version) {
  try {
    const found = run('npm', ['view', `${name}@${version}`, 'version'], ROOT)
    return found.trim() === version
  } catch {
    return false
  }
}

const manifests = fs
  .readdirSync(PACKAGES)
  .map((entry) => path.join(PACKAGES, entry, 'package.json'))
  .filter((file) => fs.existsSync(file))
  .map((file) => ({ file, pkg: JSON.parse(fs.readFileSync(file, 'utf8')) }))
  .filter(({ pkg }) => !pkg.private && pkg.name && pkg.version)

if (dryRun)
  console.log('[release-next] DRY RUN — no package will be published\n')

let published = 0
let skipped = 0

for (const { file, pkg } of manifests) {
  const cwd = path.dirname(file)
  if (isPublished(pkg.name, pkg.version)) {
    console.log(
      `[release-next] skip ${pkg.name}@${pkg.version} — already on npm`,
    )
    skipped++
    continue
  }

  const args = [
    'publish',
    '--tag',
    TAG,
    '--access',
    'public',
    '--no-git-checks',
  ]
  if (dryRun) args.push('--dry-run')

  console.log(`[release-next] publish ${pkg.name}@${pkg.version} --tag ${TAG}`)
  published++
  if (!dryRun) run('pnpm', args, cwd)
}

console.log(
  `\n[release-next] ${dryRun ? 'would publish' : 'published'} ${published} package(s), skipped ${skipped} already on npm.`,
)
if (!dryRun) {
  console.log(`[release-next] dist-tag: ${TAG}`)
  console.log('[release-next] To promote to stable, see RELEASING.md.')
}
