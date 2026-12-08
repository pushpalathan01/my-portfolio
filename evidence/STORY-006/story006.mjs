import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
const [url, outDir] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=9354', '--user-data-dir=/private/tmp/claude-501/s/022169596011/scratchpad/.chrome-s006', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let u; for (let i = 0; i < 50 && !u; i++) { try { u = (await (await fetch('http://127.0.0.1:9354/json/list')).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} await sleep(200); }
const ws = new WebSocket(u); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const p = new Map(); ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (p.has(m.id)) { p.get(m.id)(m.result ?? m.error); p.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; p.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.value;
const results = {};
const facts = `(() => {
  const s = document.querySelector('#education'); if (!s) return null;
  const lum = (c) => { const v = c.match(/[\\d.]+/g).slice(0,3).map(Number).map((x) => { x/=255; return x <= .03928 ? x/12.92 : ((x+.055)/1.055)**2.4; }); return .2126*v[0]+.7152*v[1]+.0722*v[2]; };
  const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return +((x+.05)/(y+.05)).toFixed(2); };
  const panels = [...s.querySelectorAll('.edu-panel')]; const bg = getComputedStyle(panels[0]).backgroundColor;
  const r = panels.map((p) => p.getBoundingClientRect());
  const col = (sel) => cr(getComputedStyle(s.querySelector(sel)).color, bg);
  return {
    order: [...document.querySelectorAll('main > section')].map((x) => x.id),
    rule: s.querySelector('.sec-rule').textContent, h2: s.querySelector('h2').textContent,
    degree: s.querySelector('.edu-degree').textContent, institution: s.querySelector('.edu-institution').textContent,
    dates: s.querySelector('.edu-dates').textContent, score: s.querySelector('.edu-score').textContent,
    points: [...s.querySelectorAll('.edu-point')].map((c) => c.textContent),
    pointBullet: s.querySelector('.edu-point') ? getComputedStyle(s.querySelector('.edu-point'), '::before').content !== 'none' : false,
    courses: [...s.querySelectorAll('.edu-course')].map((c) => c.textContent),
    links: s.querySelectorAll('a').length,
    layout: Math.abs(r[0].top - r[1].top) < 2 ? 'side-by-side' : (r[1].top >= r[0].bottom ? 'stacked' : 'other'),
    overflowX: document.documentElement.scrollWidth > innerWidth,
    contrast: { eyebrow: col('.eyebrow'), institution: col('.edu-institution'), score: col('.edu-score span:last-child'), scoreLabel: col('.edu-score span'), course: col('.edu-course'), point: col('.edu-point') },
  };
})()`;
for (const [w, h] of [[320, 640], [375, 812], [768, 1024], [1024, 768], [1440, 900]]) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: w < 600 });
  await send('Page.navigate', { url }); await sleep(1800);
  await ev(`document.documentElement.style.scrollBehavior='auto'; document.querySelector('#education').scrollIntoView(); new Promise(r => setTimeout(r, 900))`);
  results[w] = await ev(facts);
  results[w].visibleAfterScroll = await ev(`(async () => { for (const e of document.querySelectorAll('#education [data-reveal]')) { e.scrollIntoView({ block: 'center' }); await new Promise(r => setTimeout(r, 500)); } await new Promise(r => setTimeout(r, 900)); return true; })()`) && await ev(`[...document.querySelectorAll('#education [data-reveal]')].every(e => getComputedStyle(e).opacity === '1')`);
  if (w === 375 || w === 768 || w === 1440) {
    const b = await ev(`(() => { const r = document.querySelector('#education').getBoundingClientRect(); return { x: 0, y: r.top + scrollY, width: innerWidth, height: r.height }; })()`);
    await ev(`document.querySelector('body > div > header, header').style.visibility='hidden'`);
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { ...b, scale: 1 } });
    writeFileSync(`${outDir}/education-${w}.png`, Buffer.from(shot.data, 'base64'));
    await ev(`document.querySelector('header').style.visibility=''`);
  }
}
// No JavaScript, and reduced motion: everything visible immediately.
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Emulation.setScriptExecutionDisabled', { value: true });
await send('Page.navigate', { url }); await sleep(1500);
results.noJs = await ev(`({ js: document.documentElement.classList.contains('js'), hidden: [...document.querySelectorAll('#education [data-reveal]')].filter(e => getComputedStyle(e).opacity !== '1').length, points: document.querySelectorAll('#education .exp-point').length })`);
await send('Emulation.setScriptExecutionDisabled', { value: false });
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await send('Page.navigate', { url }); await sleep(1500);
results.reducedMotion = await ev(`({ hidden: [...document.querySelectorAll('#education [data-reveal]')].filter(e => getComputedStyle(e).opacity !== '1').length })`);
await send('Emulation.setEmulatedMedia', { media: 'print', features: [] });
results.print = await ev(`(() => { const s = document.querySelector('#education'); return { text: getComputedStyle(s.querySelector('.edu-degree')).color, score: getComputedStyle(s.querySelector('.edu-score span:last-child')).color, panelBg: getComputedStyle(s.querySelector('.edu-panel')).backgroundColor, display: getComputedStyle(s).display }; })()`);
writeFileSync(`${outDir}/results.json`, JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 1).slice(0, 4000));
ws.close(); chrome.kill();
