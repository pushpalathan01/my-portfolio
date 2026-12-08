// STORY-012 verification over the Chrome DevTools protocol (no dependencies).
// Usage: node story012.mjs <url> <outDir>
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const [url, outDir] = process.argv.slice(2);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9341;
const profileDir = join('/private/tmp/claude-501/s/022169596011/scratchpad', '.chrome-12d');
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

// In-page probes
const PAGE_FACTS = `(() => {
  const vis = (el) => { const c = el.cloneNode(true); c.querySelectorAll('.sr-only').forEach((n) => n.remove()); return c.textContent.replace(/\\s+/g, ' ').trim(); };
  const hidden = [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity !== '1').length;
  return {
    htmlLang: document.documentElement.lang,
    jsClass: document.documentElement.classList.contains('js'),
    h1: [...document.querySelectorAll('h1')].map((h) => h.textContent),
    landmarks: { header: document.querySelectorAll('body header:not(section header):not(article header)').length, main: document.querySelectorAll('main').length, footer: document.querySelectorAll('footer').length },
    firstFocusable: document.querySelector('a, button')?.textContent,
    skipTarget: !!document.querySelector(document.querySelector('a')?.getAttribute('href')),
    summary: document.querySelector('#top p.max-w-\\\\[64ch\\\\]')?.textContent,
    roles: [...document.querySelectorAll('[aria-label="Professional roles"] li')].map(vis),
    highlights: [...document.querySelectorAll("[aria-label=Highlights] li")].map((l) => l.textContent),
    glance: [...document.querySelectorAll('#top dl > div')].map((d) => d.querySelector('dt').textContent + ': ' + d.querySelector('dd').textContent),
    projectHeader: [...document.querySelectorAll('#projects header p, #projects header h2')].map((e) => e.textContent),
    cards: [...document.querySelectorAll('#projects article')].map((a) => ({
      title: a.querySelector('h3').textContent, desc: a.querySelector('h3 + p').textContent,
      labels: [...a.querySelectorAll('[aria-label="Technologies"] li')].map((l) => l.textContent),
      points: [...a.querySelectorAll('ul:not([aria-label]) li')].map(vis),
      period: vis(a.querySelector('.pprev p span:last-child')),
    })),
    revealElements: document.querySelectorAll('[data-reveal]').length, revealHidden: hidden,
    images: document.images.length, bgImagesUrl: [...document.querySelectorAll('*')].filter((e) => /url\\(/.test(getComputedStyle(e).backgroundImage)).length,
    links: [...document.querySelectorAll('a')].map((a) => a.getAttribute('href')),
    overflowX: document.documentElement.scrollWidth > innerWidth,
    fonts: { body: getComputedStyle(document.body).fontFamily.split(',')[0], mono: getComputedStyle(document.querySelector('.eyebrow')).fontFamily.split(',')[0], loaded: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family + ' ' + f.unicodeRange.slice(0, 12)) },
    nameOneLine: (() => { const r = document.createRange(); r.selectNodeContents(document.querySelector('h1')); return new Set([...r.getClientRects()].filter((x) => x.width).map((x) => Math.round(x.top))).size === 1; })(),
    enterAnimation: getComputedStyle(document.querySelector('h1')).animationName,
    meshAnimation: getComputedStyle(document.querySelector('.hero-object__spin')).animationName, heroHeight: Math.round(document.getElementById('top').getBoundingClientRect().height), vh: innerHeight, paused: document.getElementById('top').hasAttribute('data-paused'),
  };
})()`;

const CONTRAST = `(() => {
  const parse = (c) => { const m = c.match(/[\\d.]+/g).map(Number); if (c.startsWith('color(srgb')) return [m[0]*255, m[1]*255, m[2]*255, m[3] ?? 1]; return [m[0], m[1], m[2], m[3] ?? 1]; };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const blend = (top, bottom) => { const a = top[3]; return [0,1,2].map((i) => top[i] * a + bottom[i] * (1 - a)).concat(1); };
  const bgOf = (el) => { const stack = []; for (let e = el; e; e = e.parentElement) { const bg = parse(getComputedStyle(e).backgroundColor); if (bg[3] > 0) stack.push(bg); if (bg[3] === 1) break; } let c = [11, 15, 26, 1]; for (const s of stack.reverse()) c = blend(s, c); return c; };
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode; const el = n.parentElement;
    if (!n.textContent.trim() || el.closest('.sr-only, [aria-hidden="true"]')) continue;
    const cs = getComputedStyle(el); if (cs.color === 'rgba(0, 0, 0, 0)' || cs.webkitTextFillColor === 'rgba(0, 0, 0, 0)') continue; // gradient text checked separately
    if (el.closest('.pprev')) continue; // preview pill checked separately (over gradients)
    const fg = blend(parse(cs.color), bgOf(el)); const bg = bgOf(el);
    const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
    out.push({ text: n.textContent.trim().slice(0, 40), ratio: +((a + 0.05) / (b + 0.05)).toFixed(2) });
  }
  out.sort((x, y) => x.ratio - y.ratio);
  return { checked: out.length, lowest: out.slice(0, 5) };
})()`;

const results = {};

// 1. JavaScript disabled: prerendered HTML must show everything.
await send('Emulation.setScriptExecutionDisabled', { value: true });
await load(1440, 900);
results.noJs = await evaluate(PAGE_FACTS);
await send('Emulation.setScriptExecutionDisabled', { value: false });

// 2. JavaScript on: hydration, console, requests, reveal.
for (const [w, h] of [[375, 812], [1440, 900], [320, 640]]) {
  await load(w, h);
  const before = await evaluate(PAGE_FACTS);
  if (w !== 320) { await shot(`mockup-first-screen-${w}.png`); }
  await evaluate('(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } await new Promise((r) => setTimeout(r, 700)); scrollTo(0, 0); await new Promise((r) => setTimeout(r, 300)); })()');
  const after = await evaluate(PAGE_FACTS);
  if (w !== 320) await shot(`mockup-full-page-${w}.png`, true);
  results[`js-${w}`] = {
    facts: { ...after, revealHiddenBeforeScroll: before.revealHidden },
    hydrated: await evaluate('!!document.getElementById("root")._reactRootContainer || Object.keys(document.getElementById("root")).some((k) => k.startsWith("__reactContainer"))'),
    console: [...consoleMsgs],
    requests: [...new Set(requests)],
    thirdParty: requests.filter((r) => !r.startsWith(new URL(url).origin) && !r.startsWith('data:')),
    contrast: await evaluate(CONTRAST),
  };
}

// 3. Hover on the first card (1440): lift, border, spotlight; then a hover screenshot.
await load(1440, 900);
await evaluate('document.querySelector("#projects").scrollIntoView(); true');
await sleep(800);
const box = await evaluate('(() => { const r = document.querySelector("#projects article").getBoundingClientRect(); return { x: r.left + r.width * 0.7, y: r.top + 120 }; })()');
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.x, y: box.y, pointerType: 'mouse' });
await sleep(700);
results.hover = await evaluate('(() => { const a = document.querySelector("#projects article"); const cs = getComputedStyle(a); return { transform: cs.transform, tx: a.style.getPropertyValue("--tx"), ty: a.style.getPropertyValue("--ty"), edge: cs.boxShadow, glow: /0px 30px 70px/.test(cs.boxShadow), compLift: getComputedStyle(a.querySelector(".comp")).getPropertyValue("--lift").trim() || "none" }; })()');
await shot('mockup-card-hover-1440.png');

// 4. Reduced motion: nothing hidden, no entrance, no mesh drift, hover = border only.
await load(1440, 900, { media: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
results.reducedMotion = await evaluate(PAGE_FACTS);
await evaluate('document.querySelector("#projects").scrollIntoView(); true'); await sleep(300);
const box2 = await evaluate('(() => { const r = document.querySelector("#projects article").getBoundingClientRect(); return { x: r.left + 100, y: r.top + 100 }; })()');
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box2.x, y: box2.y, pointerType: 'mouse' }); await sleep(400);
results.reducedMotionHover = await evaluate('(() => { const a = document.querySelector("#projects article"); const cs = getComputedStyle(a); return { transform: cs.transform, edge: cs.boxShadow, glow: /0px 30px 70px/.test(cs.boxShadow), compLift: getComputedStyle(a.querySelector(".comp")).getPropertyValue("--lift").trim() || "none" }; })()');
results.reducedMotionConsole = [...consoleMsgs];

// 5. Print media: nothing hidden, decoration gone.
await send('Emulation.setEmulatedMedia', { media: 'print' });
results.print = await evaluate('({ hidden: [...document.querySelectorAll("[data-reveal]")].filter((e) => getComputedStyle(e).opacity !== "1").length, object: getComputedStyle(document.querySelector(".hero-object")).display, comps: [...document.querySelectorAll(".comp")].map((c) => getComputedStyle(c).display).join(","), highlights: [...document.querySelectorAll("[aria-label=Highlights] li")].map((l) => getComputedStyle(l).color + "/" + getComputedStyle(l).position).join(" "), bodyBg: getComputedStyle(document.body).backgroundColor, h1Color: getComputedStyle(document.querySelector("h1")).color })');

// 6. Accessibility tree: landmarks and headings.
await send('Emulation.setEmulatedMedia', { media: '' });
const ax = await send('Accessibility.getFullAXTree');
results.ax = ax.nodes.filter((n) => !n.ignored && ['banner', 'main', 'contentinfo', 'heading', 'region', 'article'].includes(n.role?.value)).map((n) => `${n.role.value}: ${n.name?.value ?? ''}`);


// 7. §12D extras: one accent hue, full-screen hero at large sizes, tilt limit, pause off screen.
const HUES = `(() => {
  const hues = new Map();
  const add = (c, where) => { for (const m of c.matchAll(/rgba?\\(([^)]+)\\)/g)) { const [r, g, b, a = 1] = m[1].split(/[ ,\\/]+/).filter(Boolean).map(Number); if (a === 0) continue;
    const mx = Math.max(r, g, b) / 255, mn = Math.min(r, g, b) / 255, l = (mx + mn) / 2, d = mx - mn; if (d === 0) continue;
    const s = d / (1 - Math.abs(2 * l - 1)); if (s < 0.3) continue;
    let h; if (mx === r / 255) h = 60 * (((g - b) / 255 / d) % 6); else if (mx === g / 255) h = 60 * ((b - r) / 255 / d + 2); else h = 60 * ((r - g) / 255 / d + 4); h = Math.round((h + 360) % 360);
    hues.set(h, where); } };
  for (const el of document.querySelectorAll('body *')) { for (const pseudo of [null, '::before', '::after']) { const cs = getComputedStyle(el, pseudo);
    add(cs.color, el.className); add(cs.backgroundColor, el.className); add(cs.backgroundImage, el.className); add(cs.boxShadow, el.className); } }
  return [...hues.entries()].map(([h, w]) => h + ':' + String(w).slice(0, 30)).sort();
})()`;
await load(1440, 900);
results.saturatedHues = await evaluate(HUES);
for (const [w, h] of [[1024, 768], [1920, 1080]]) { await load(w, h); results[`hero-${w}`] = await evaluate('({ hero: Math.round(document.getElementById("top").getBoundingClientRect().height), vh: innerHeight, overflow: document.documentElement.scrollWidth > innerWidth })'); await shot(`hero-${w}.png`); }
await load(1440, 900);
await evaluate('document.documentElement.style.scrollBehavior = "auto"; document.querySelector("#projects").scrollIntoView(); true'); await sleep(1000);
const corner = await evaluate('(() => { const r = document.querySelector("#projects article").getBoundingClientRect(); return { x: r.right - 2, y: Math.min(r.bottom, innerHeight) - 2 }; })()');
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: corner.x, y: corner.y, pointerType: 'mouse' }); await sleep(300);
results.tiltAtCorner = await evaluate('(() => { const a = document.querySelector("#projects article"); return { tx: a.style.getPropertyValue("--tx"), ty: a.style.getPropertyValue("--ty") }; })()');
await evaluate('scrollTo(0, document.body.scrollHeight); true'); await sleep(500);
results.pausedWhenHeroOffScreen = await evaluate('document.getElementById("top").hasAttribute("data-paused")');
await evaluate('scrollTo(0, 0); true'); await sleep(500);
results.runningWhenHeroOnScreen = !(await evaluate('document.getElementById("top").hasAttribute("data-paused")'));
writeFileSync(join(outDir, 'results.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
ws.close(); chrome.kill(); await sleep(300);
try { rmSync(profileDir, { recursive: true, force: true }); } catch {}
