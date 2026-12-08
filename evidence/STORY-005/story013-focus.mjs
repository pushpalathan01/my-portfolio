// STORY-012 verification over the Chrome DevTools protocol (no dependencies).
// Usage: node story012.mjs <url> <outDir>
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const [url, outDir] = process.argv.slice(2);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9338;
const profileDir = join('/private/tmp/claude-501/s/022169596011/scratchpad', '.chrome-013');
mkdirSync(outDir, { recursive: true });
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profileDir}`,
  '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function wsUrl() {
  for (let i = 0; i < 50; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); const p = l.find((t) => t.type === 'page'); if (p) return p.webSocketDebuggerUrl; } catch {}
    await sleep(200);
  }
  throw new Error('Chrome did not start');
}
const ws = new WebSocket(await wsUrl());
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map(); const listeners = [];
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const { resolve, reject } = pending.get(m.id); pending.delete(m.id); m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result); }
  else if (m.method) listeners.forEach((l) => l(m));
});
const send = (method, params = {}) => new Promise((resolve, reject) => { const i = ++id; pending.set(i, { resolve, reject }); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;

await send('Page.enable'); await send('Network.enable'); await send('Runtime.enable'); await send('Log.enable'); await send('Accessibility.enable');
const requests = []; const consoleMsgs = [];
listeners.push((m) => {
  if (m.method === 'Network.requestWillBeSent') requests.push(m.params.request.url);
  if (m.method === 'Runtime.consoleAPICalled') consoleMsgs.push(`${m.params.type}: ${m.params.args.map((a) => a.value ?? a.description).join(' ')}`);
  if (m.method === 'Runtime.exceptionThrown') consoleMsgs.push(`exception: ${m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text}`);
  if (m.method === 'Log.entryAdded' && ['error', 'warning'].includes(m.params.entry.level)) consoleMsgs.push(`log ${m.params.entry.level}: ${m.params.entry.text} ${m.params.entry.url ?? ''}`);
});

async function load(w, h, { media = [] } = {}) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: w < 600 });
  await send('Emulation.setEmulatedMedia', { media: '', features: media });
  requests.length = 0; consoleMsgs.length = 0;
  const loaded = new Promise((r) => { const l = (m) => { if (m.method === 'Page.loadEventFired') { listeners.splice(listeners.indexOf(l), 1); r(); } }; listeners.push(l); });
  await send('Page.navigate', { url }); await loaded;
  await evaluate('document.fonts.ready.then(() => true)');
  await sleep(900);
}
const shot = async (name, full = false) => {
  const s = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: full });
  writeFileSync(join(outDir, name), Buffer.from(s.data, 'base64'));
};


const results = {};
const tab = async (shift = false) => {
  for (const type of ['rawKeyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, modifiers: shift ? 8 : 0 });
  await sleep(300);
  // Wait for any smooth focus scroll to finish (scrollY unchanged for 300 ms, at most 6 s).
  for (let t = 0, last = -1; t < 20; t++) { const y = await evaluate('scrollY'); if (y === last) break; last = y; await sleep(300); }
};
for (const [w, h] of [[375, 812], [1440, 900]]) {
  await load(w, h);
  const all = await evaluate(`[...document.querySelectorAll('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])')].map((e) => e.textContent.trim() || e.getAttribute('aria-label'))`);
  const order = [];
  for (let i = 0; i < all.length + 1; i++) {
    await tab();
    order.push(await evaluate(`(() => { const e = document.activeElement; if (!e || e === document.body) return null; const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
      return { name: e.textContent.trim() || e.getAttribute('aria-label'), outline: cs.outlineStyle + ' ' + cs.outlineWidth + ' ' + cs.outlineColor, visible: r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < innerHeight, focusVisible: e.matches(':focus-visible') }; })()`));
    if (i === 0) await send('Page.captureScreenshot', { format: 'png' }).then((s) => writeFileSync(join(outDir, `focus-skip-link-${w}.png`), Buffer.from(s.data, 'base64')));
  }
  // Activate the skip link: focus should move to main.
  await load(w, h); await tab();
  for (const type of ['rawKeyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: type === 'rawKeyDown' ? '\r' : undefined });
  await sleep(400);
  results[w] = { focusableInDomOrder: all, tabOrder: order, skipLinkMovesFocusTo: await evaluate('document.activeElement.id || document.activeElement.tagName') };
}
writeFileSync(join(outDir, 'focus-results.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
ws.close(); chrome.kill(); await sleep(300);
try { rmSync(profileDir, { recursive: true, force: true }); } catch {}
