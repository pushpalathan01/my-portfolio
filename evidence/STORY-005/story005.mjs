import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
const [url, outDir] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=9352', '--user-data-dir=/private/tmp/claude-501/s/022169596011/scratchpad/.chrome-s005', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let u; for (let i = 0; i < 50 && !u; i++) { try { u = (await (await fetch('http://127.0.0.1:9352/json/list')).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} await sleep(200); }
const ws = new WebSocket(u); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const p = new Map(); ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (p.has(m.id)) { p.get(m.id)(m.result ?? m.error); p.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; p.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.value;
const results = {};
const facts = `(() => {
  const s = document.querySelector('#skills'); if (!s) return null;
  const lum = (c) => { const v = c.match(/[\\d.]+/g).slice(0,3).map(Number).map((x) => { x/=255; return x <= .03928 ? x/12.92 : ((x+.055)/1.055)**2.4; }); return .2126*v[0]+.7152*v[1]+.0722*v[2]; };
  const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return +((x+.05)/(y+.05)).toFixed(2); };
  const groups = [...s.querySelectorAll('.skill-group')];
  const bg = getComputedStyle(groups[0]).backgroundColor;
  const tops = groups.map((g) => Math.round(g.getBoundingClientRect().top));
  return {
    order: [...document.querySelectorAll('main > section')].map((x) => x.id),
    h2: s.querySelector('h2').textContent, rule: s.querySelector('.sec-rule').textContent,
    groups: groups.map((g) => ({ name: g.querySelector('h3').textContent, items: [...g.querySelectorAll('.skill-chip')].map((c) => c.textContent) })),
    columns: getComputedStyle(s.querySelector('.skills-grid')).gridTemplateColumns.split(' ').length,
    rows: new Set(tops).size,
    proficiency: { elements: s.querySelectorAll('progress, meter, [role=progressbar], [role=meter], svg').length, text: /%|★|☆|expert|advanced|intermediate|beginner|proficien|years?/i.test(s.innerText) },
    overflowX: document.documentElement.scrollWidth > innerWidth,
    chipOverflow: [...s.querySelectorAll('.skill-chip')].filter((c) => c.scrollWidth > c.clientWidth + 1 || c.getBoundingClientRect().right > c.closest('.skill-group').getBoundingClientRect().right).map((c) => c.textContent),
    contrast: { chip: cr(getComputedStyle(s.querySelector('.skill-chip')).color, bg), heading: cr(getComputedStyle(s.querySelector('h3')).color, bg) },
  };
})()`;
for (const [w, h] of [[320, 640], [375, 812], [768, 1024], [1024, 768], [1440, 900]]) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: w < 600 });
  await send('Page.navigate', { url }); await sleep(1800);
  await ev(`document.documentElement.style.scrollBehavior='auto'; document.querySelector('#skills').scrollIntoView(); new Promise(r => setTimeout(r, 900))`);
  results[w] = await ev(facts);
  results[w].visibleAfterScroll = await ev(`(async () => { for (const e of document.querySelectorAll('#skills [data-reveal]')) { e.scrollIntoView({ block: 'center' }); await new Promise(r => setTimeout(r, 500)); } return true; })()`) && await ev(`[...document.querySelectorAll('#skills [data-reveal]')].every(e => getComputedStyle(e).opacity === '1')`);
  if (w === 375 || w === 768 || w === 1440) {
    const b = await ev(`(() => { const r = document.querySelector('#skills').getBoundingClientRect(); return { x: 0, y: r.top + scrollY, width: innerWidth, height: r.height }; })()`);
    await ev(`document.querySelector('body > div > header, header').style.visibility='hidden'`);
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { ...b, scale: 1 } });
    writeFileSync(`${outDir}/skills-${w}.png`, Buffer.from(shot.data, 'base64'));
    await ev(`document.querySelector('header').style.visibility=''`);
  }
}
// No JavaScript, and reduced motion: everything visible immediately.
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Emulation.setScriptExecutionDisabled', { value: true });
await send('Page.navigate', { url }); await sleep(1500);
results.noJs = await ev(`({ js: document.documentElement.classList.contains('js'), hidden: [...document.querySelectorAll('#skills [data-reveal]')].filter(e => getComputedStyle(e).opacity !== '1').length, points: document.querySelectorAll('#skills .exp-point').length })`);
await send('Emulation.setScriptExecutionDisabled', { value: false });
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await send('Page.navigate', { url }); await sleep(1500);
results.reducedMotion = await ev(`({ hidden: [...document.querySelectorAll('#skills [data-reveal]')].filter(e => getComputedStyle(e).opacity !== '1').length })`);
await send('Emulation.setEmulatedMedia', { media: 'print', features: [] });
results.print = await ev(`(() => { const s = document.querySelector('#skills'); return { chip: getComputedStyle(s.querySelector('.skill-chip')).color, heading: getComputedStyle(s.querySelector('h3')).color, panelBg: getComputedStyle(s.querySelector('.skill-group')).backgroundColor, display: getComputedStyle(s).display }; })()`);
await send('Emulation.setEmulatedMedia', { media: 'screen', features: [] });
// Hover a chip with a mouse: colour tint only, no movement.
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url }); await sleep(1500);
await ev(`document.documentElement.style.scrollBehavior='auto'; document.querySelector('#skills').scrollIntoView(); new Promise(r => setTimeout(r, 900))`);
const c = await ev(`(() => { const r = document.querySelector('#skills .skill-chip').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, before: getComputedStyle(document.querySelector('#skills .skill-chip')).backgroundColor }; })()`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: c.x, y: c.y }); await sleep(400);
results.hover = { before: c.before, ...(await ev(`(() => { const e = document.querySelector('#skills .skill-chip'); const st = getComputedStyle(e); return { after: st.backgroundColor, transform: st.transform, color: st.color }; })()`)) };
writeFileSync(`${outDir}/results.json`, JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 1).slice(0, 4000));
ws.close(); chrome.kill();
