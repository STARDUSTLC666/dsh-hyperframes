import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const host = process.env.DSH_TEST_HOST
const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

test('native DSH rc1 preflight accepts this package without a version exemption', { skip: !host && 'Set DSH_TEST_HOST to an installed rc1 root for native validation' }, async () => {
  const boot = await import(pathToFileURL(resolve(host, 'node_modules/@deepseek-ai/dsh-app-boot/lib/index.js')).href)
  assert.equal(boot.getDshRuntimeVersion(), '0.2.2-rc.1')
  assert.equal(boot.evaluatePluginCompatibility(manifest), undefined)
  assert.equal(boot.evaluatePluginCompatibility(manifest, {}, '0.2.2-rc.3'), undefined)
  assert.ok(boot.evaluatePluginCompatibility(manifest, {}, '0.2.2-rc.0'))
  const upstream = { ...manifest, engines: { ...manifest.engines, dsh: '>=0.2.2-rc.3' } }
  assert.equal(boot.evaluatePluginCompatibility(upstream).exempted, false)
})
