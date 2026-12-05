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
for (const override of ['0', '1', undefined]) {
 test('child process preserves official Chromium setting '+(override ?? '(unset)'), async () => fixture(async (wb, job) => {
  const before = process.env.HYPERFRAMES_CHROME_SANDBOX
  const unrelatedBefore = process.env.HYPERFRAMES_UNRELATED_SECRET
  try {
   if (override === undefined) delete process.env.HYPERFRAMES_CHROME_SANDBOX
   else process.env.HYPERFRAMES_CHROME_SANDBOX = override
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
 test('long unterminated diagnostic '+stream+' is truncated without failing a successful child', async () => fixture(async (wb, job, root) => {
   const output = await wb.run(job, process.execPath, ['-e', 'process.'+stream+'.write("x".repeat(70000))'], root)
   assert.equal(output, '')
   assert.equal(job.child, undefined)
   assert.equal(job.view.lines.length, 1)
   assert.match(job.view.lines[0], /截断/)
   assert.ok(job.view.lines[0].length < 5000)
 }))
 test('long diagnostic '+stream+' preserves a later real failure', async () => fixture(async (wb, job, root) => {
   const program = 'process.'+stream+'.write("x".repeat(70000)+String.fromCharCode(10)); process.stderr.write("Error: real cause"+String.fromCharCode(10)); process.exitCode=1'
   await assert.rejects(wb.run(job, process.execPath, ['-e', program], root), e => e.code === 'CLI_FAILED' && e.message.includes('Error: real cause'))
   assert.equal(job.child, undefined)
   assert.ok(job.view.lines.every(line => line.length < 5000))
 }))
 test('chunked diagnostic '+stream+' drops only the oversized line tail and resumes after CRLF', async () => fixture(async (wb, job, root) => {
   const program = 'const s=process.'+stream+'; s.write("x".repeat(5000)); setTimeout(()=>{s.write("TAIL_MUST_BE_DROPPED".repeat(5000)); setTimeout(()=>{s.write(String.fromCharCode(13));setTimeout(()=>s.end(String.fromCharCode(10)+"following line"),20)},20)},20)'
   await wb.run(job, process.execPath, ['-e', program], root)
   assert.equal(job.child, undefined)
   assert.equal(job.view.lines.length, 2)
   assert.match(job.view.lines[0], /截断/)
   assert.ok(job.view.lines[0].length < 5000)
   assert.equal(job.view.lines[0].includes('TAIL_MUST_BE_DROPPED'), false)
   assert.equal(job.view.lines[1], 'following line')
 }))
}
for (const size of [70000, 256*1024]) {
 test('capture preserves a single protocol line of '+size+' characters while bounding display logs', async () => fixture(async (wb, job, root) => {
   const output = await wb.run(job, process.execPath, ['-e', 'process.stdout.write("x".repeat('+size+'))'], root, {}, {captureStdout:true})
   assert.equal(output.length, size)
   assert.equal(job.child, undefined)
   assert.match(job.view.lines[0], /截断/)
   assert.ok(job.view.lines[0].length < 5000)
 }))
}
for (const ending of ['LF', 'split CRLF']) {
 test('capture accepts the exact total cap followed by '+ending, async () => fixture(async (wb, job, root) => {
   const suffix = ending === 'LF' ? 'process.stdout.end(String.fromCharCode(10))' : 'process.stdout.write(String.fromCharCode(13));setTimeout(()=>process.stdout.end(String.fromCharCode(10)),20)'
   const output = await wb.run(job,process.execPath,['-e','process.stdout.write("x".repeat(256*1024));'+suffix],root,{}, {captureStdout:true})
   assert.equal(output.length,256*1024)
   assert.equal(job.child,undefined)
 }))
}
test('capture rejects a single protocol line above its total cap', async () => fixture(async (wb, job, root) => {
 await assert.rejects(wb.run(job,process.execPath,['-e','process.stdout.write("x".repeat(256*1024+1))'],root,{}, {captureStdout:true}), e=>e.code==='CLI_OUTPUT_LIMIT')
 assert.equal(job.child, undefined)
}))
test('long stderr stays diagnostic even while stdout is captured as protocol', async () => fixture(async (wb, job, root) => {
 const program='process.stderr.write("x".repeat(70000));process.stdout.write("protocol ready")'
 const output=await wb.run(job,process.execPath,['-e',program],root,{}, {captureStdout:true})
 assert.equal(output,'protocol ready')
 assert.equal(job.child,undefined)
 assert.ok(job.view.lines.some(line=>line.includes('截断')))
 assert.ok(job.view.lines.every(line=>line.length<5000))
}))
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
for (const stream of ['stdout','stderr']) {
 for (const kind of ['JSON token','URL credentials','URL username credentials']) {
  test('truncated secret diagnostic '+stream+' redacts '+kind+' across the pending cap',async()=>fixture(async(wb,job,root)=>{
   const canary='SYNTHETIC_SECRET_CANARY'
   const raw=kind==='JSON token'?JSON.stringify({token:canary+'s'.repeat(5000)}):kind==='URL credentials'?'https://user:'+canary+'s'.repeat(5000)+'@registry.example.test/pkg':'https://'+canary+'u'.repeat(5000)+':p@registry.example.test/pkg'
   await wb.run(job,process.execPath,['-e','process.'+stream+'.write('+JSON.stringify(raw)+'+String.fromCharCode(10)+"following line")'],root)
   assert.equal(job.child,undefined)
   assert.equal(job.view.lines.some(line=>line.includes(canary)),false)
   assert.match(job.view.lines[0],/redacted/)
   assert.match(job.view.lines[0],/截断/)
   assert.equal(job.view.lines.at(-1),'following line')
  }))
 }
 test('display clamp marks a 2000-character diagnostic '+stream,async()=>fixture(async(wb,job,root)=>{
  await wb.run(job,process.execPath,['-e','process.'+stream+'.write("x".repeat(2000))'],root)
  assert.match(job.view.lines[0],/截断/)
  assert.ok(job.view.lines[0].length<=1600)
 }))
}
test('truncated secret display keeps captured protocol intact',async()=>fixture(async(wb,job,root)=>{
 const canary='SYNTHETIC_SECRET_CANARY'
 const raw=JSON.stringify({token:canary+'s'.repeat(5000)})
 const output=await wb.run(job,process.execPath,['-e','process.stdout.write('+JSON.stringify(raw)+')'],root,{}, {captureStdout:true})
 assert.equal(output,raw)
 assert.equal(job.view.lines.some(line=>line.includes(canary)),false)
 assert.match(job.view.lines[0],/redacted/)
 assert.match(job.view.lines[0],/截断/)
}))

test('normal UTF-8 output and browser path protocol remain intact', async () => fixture(async (wb, job, root) => {
 const out = await wb.run(job, process.execPath, ['-e', 'process.stdout.write(["正常日志","__DSH_BROWSER_PATH__=C:/browser/chrome.exe",""].join(String.fromCharCode(10)))'], root, {}, { captureStdout: true })
 assert.match(out, /正常日志\n__DSH_BROWSER_PATH__=C:\/browser\/chrome.exe/)
 assert.ok(job.view.lines.includes('正常日志'))
 assert.equal(job.view.lines.some(line => line.startsWith('__DSH_BROWSER_PATH__=')), false)
}))
