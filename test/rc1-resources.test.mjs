import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { MediaWorkbench } from '../lib/media-workbench.js'
import { MediaError } from '../lib/media-templates.js'

async function fixture(fn) {
 const root = await mkdtemp(join(tmpdir(), 'dsh-hyperframes-output-'))
 const workbench = new MediaWorkbench('hyperframes', root)
 const job = { view: { id: 'output-test', kind: 'prepare', state: 'running', stage: '', lines: [] }, controller: new AbortController() }
 try { await fn(workbench, job, root) } finally { workbench.dispose(); await rm(root, { recursive: true, force: true, maxRetries: 6, retryDelay: 50 }) }
}
test('browser detection overflow fails preparation instead of starting a fallback download', async () => fixture(async (wb) => {
 const calls = []
 wb.explicitBrowserEnv = () => ''
 wb.run = async (_job, _file, args) => {
   calls.push(args.join(' '))
   if (args.includes('path')) throw new MediaError('controlled output overflow', 'CLI_OUTPUT_LIMIT')
   return ''
 }
 const started = await wb.start('prepare')
 for (let i=0; i<300 && wb.job(started.id).state === 'running'; i++) await new Promise(resolve => setTimeout(resolve, 10))
 const done = wb.job(started.id)
 assert.equal(done.state, 'failed')
 assert.ok(done.lines.some(line => line.includes('controlled output overflow')))
 assert.equal(calls.some(call => call.includes('browser ensure')), false)
}))
for (const override of ['0', '1']) {
 test('child process preserves explicit official Chromium setting '+override, async () => fixture(async (wb, job) => {
  const before = process.env.HYPERFRAMES_CHROME_SANDBOX
  const unrelatedBefore = process.env.HYPERFRAMES_UNRELATED_SECRET
  try {
   process.env.HYPERFRAMES_CHROME_SANDBOX = override
   process.env.HYPERFRAMES_UNRELATED_SECRET = 'synthetic-not-forwarded'
   const output = await wb.run(job,process.execPath,['-e',"console.log(JSON.stringify({sandbox:process.env.HYPERFRAMES_CHROME_SANDBOX,unrelated:process.env.HYPERFRAMES_UNRELATED_SECRET}))"],wb.store.root,{}, {captureStdout:true})
   const observed = JSON.parse(output)
   assert.equal(observed.sandbox,override)
   assert.equal(observed.unrelated,undefined)
  } finally {
   if(before===undefined)delete process.env.HYPERFRAMES_CHROME_SANDBOX;else process.env.HYPERFRAMES_CHROME_SANDBOX=before
   if(unrelatedBefore===undefined)delete process.env.HYPERFRAMES_UNRELATED_SECRET;else process.env.HYPERFRAMES_UNRELATED_SECRET=unrelatedBefore
  }
 }))
}
for (const stream of ['stdout', 'stderr']) {
 test('subprocess bounds a long unterminated '+stream+' line and releases the child', async () => fixture(async (wb, job, root) => {
   await assert.rejects(wb.run(job, process.execPath, ['-e', 'process.'+stream+'.write("x".repeat(256*1024))'], root), e => e.code === 'CLI_OUTPUT_LIMIT')
   assert.equal(job.child, undefined)
 }))
}
test('capture accepts exactly 256Ki characters without an invented final separator', async () => fixture(async (wb, job, root) => {
 const program = 'process.stdout.write([65535,65535,65535,65536].map(n=>"x".repeat(n)).join(String.fromCharCode(10)))'
 const output = await wb.run(job,process.execPath,['-e',program],root,{}, {captureStdout:true})
 assert.equal(output.length,256*1024)
 assert.equal(job.child,undefined)
}))
test('subprocess bounds captured stdout without hiding protocol overflow', async () => fixture(async (wb, job, root) => {
 await assert.rejects(wb.run(job, process.execPath, ['-e', 'process.stdout.write(Array(400).fill("x".repeat(1000)).join(String.fromCharCode(10)))'], root, {}, { captureStdout: true }), e => e.code === 'CLI_OUTPUT_LIMIT')
 assert.equal(job.child, undefined)
}))
test('normal UTF-8 output and browser path protocol remain intact', async () => fixture(async (wb, job, root) => {
 const out = await wb.run(job, process.execPath, ['-e', 'process.stdout.write(["正常日志","__DSH_BROWSER_PATH__=C:/browser/chrome.exe",""].join(String.fromCharCode(10)))'], root, {}, { captureStdout: true })
 assert.match(out, /正常日志\n__DSH_BROWSER_PATH__=C:\/browser\/chrome.exe/)
 assert.ok(job.view.lines.includes('正常日志'))
 assert.equal(job.view.lines.some(line => line.startsWith('__DSH_BROWSER_PATH__=')), false)
}))
