// Minimal Chrome DevTools Protocol driver (no dependencies; Node 22 has WebSocket + fetch).
// Usage: node cdp.mjs <url> <outDir> <checks.js> [width x height ...]
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const [url, outDir, checksFile, ...sizes] = process.argv.slice(2);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9336;
const profile = join(outDir, '.chrome-profile');
mkdirSync(outDir, { recursive: true });

const chrome = spawn(CHROME, [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function wsUrl() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('Chrome did not start');
}

const ws = new WebSocket(await wsUrl());
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map(); const listeners = [];
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id); pending.delete(msg.id);
    msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
  } else if (msg.method) listeners.forEach((l) => l(msg));
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const i = ++id; pending.set(i, { resolve, reject }); ws.send(JSON.stringify({ id: i, method, params }));
});
const waitFor = (method) => new Promise((r) => { const l = (m) => { if (m.method === method) { listeners.splice(listeners.indexOf(l), 1); r(m); } }; listeners.push(l); });

await send('Page.enable'); await send('Network.enable'); await send('Accessibility.enable');
const requests = [];
listeners.push((m) => { if (m.method === 'Network.requestWillBeSent') requests.push(m.params.request.url); });

const checks = readFileSync(checksFile, 'utf8');
const results = {};
for (const size of sizes) {
  const [w, h] = size.split('x').map(Number);
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: w < 600 });
  requests.length = 0;
  const loaded = waitFor('Page.loadEventFired');
  await send('Page.navigate', { url });
  await loaded; await sleep(400);
  const { result } = await send('Runtime.evaluate', { expression: checks, returnByValue: true, awaitPromise: true });
  results[size] = { checks: result.value, requests: [...requests] };
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(outDir, `first-screen-${w}.png`), Buffer.from(shot.data, 'base64'));
  const full = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  writeFileSync(join(outDir, `full-page-${w}.png`), Buffer.from(full.data, 'base64'));
}
// Accessibility tree of the role headline (last size)
const ax = await send('Accessibility.getFullAXTree');
results.axRoles = ax.nodes
  .filter((n) => !n.ignored && ['list', 'listitem', 'StaticText', 'heading', 'image'].includes(n.role?.value))
  .map((n) => `${n.role.value}: ${n.name?.value ?? ''}`)
  .filter((s) => /Developer|Engineer|Pushpalatha|Portrait|Professional roles|\||image/.test(s));
// Print media: is the photo hidden?
await send('Emulation.setEmulatedMedia', { media: 'print' });
const pr = await send('Runtime.evaluate', { expression: "document.images.length", returnByValue: true });
results.printImages = pr.result.value;

writeFileSync(join(outDir, 'results.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
ws.close(); chrome.kill();
await sleep(300);
try { rmSync(profile, { recursive: true, force: true }); } catch {}
