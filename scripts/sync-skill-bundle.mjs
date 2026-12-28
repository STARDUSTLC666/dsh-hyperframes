#!/usr/bin/env node
// Development-only vendoring. Published packages only import their own lib/.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { differences, digest, manifestPath, readManifest } from './lib/shared-source.mjs'

const source = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { values } = parseArgs({ options: {
  target: { type: 'string' }, check: { type: 'boolean' }, refresh: { type: 'boolean' },
} })
if (values.refresh && (values.check || values.target)) throw new Error('Use --refresh alone to update only the local manifest')
const target = resolve(values.target ?? join(source, '../dsh-remotion'))
if (!values.refresh && JSON.parse(readFileSync(join(target, 'package.json'), 'utf8')).name !== 'dsh-remotion') {
  throw new Error('--target must be the dsh-remotion checkout')
}
const manifest = readManifest(source)
if (values.check) {
  const changes = [
    ...differences(source, manifest).map(change => 'dsh-hyperframes ' + change),
    ...differences(target, { ...manifest, [manifestPath]: digest(readFileSync(join(source, manifestPath), 'utf8')) })
      .map(change => 'dsh-remotion ' + change),
  ]
  if (changes.length) throw new Error('Shared source mismatch:\n' + changes.join('\n'))
  console.log('Shared skill-bundle sources match.')
} else {
  // Read every source before writing so a missing input cannot leave a partial copy.
  const files = Object.keys(manifest).sort().map(file => [file, readFileSync(join(source, file), 'utf8')])
  const hashes = Object.fromEntries(files.map(([file, text]) => [file, digest(text)]))
  const lock = JSON.stringify(hashes, null, 2) + '\n'
  writeFileSync(join(source, manifestPath), lock)
  if (!values.refresh) {
    for (const [file, text] of [...files, [manifestPath, lock]]) {
      mkdirSync(dirname(join(target, file)), { recursive: true })
      writeFileSync(join(target, file), text)
    }
  }
  console.log(values.refresh ? 'Updated local shared source manifest.' : 'Updated dsh-remotion shared sources. Rebuild both packages.')
}
