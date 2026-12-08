import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
const [url, outDir] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=9355', '--user-data-dir=/private/tmp/claude-501/s/022169596011/scratchpad/.chrome-s007', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let u; for (let i = 0; i < 50 && !u; i++) { try { u = (await (await fetch('http://127.0.0.1:9355/json/list')).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} await sleep(200); }
const ws = new WebSocket(u); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const p = new Map(); ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (p.has(m.id)) { p.get(m.id)(m.result ?? m.error); p.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; p.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.value;
const shot = async (name) => { const s = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(`${outDir}/${name}.png`, Buffer.from(s.data, 'base64')); };
const settle = `new Promise(async (r) => { await new Promise(q => setTimeout(q, 400)); let last = -1, same = 0; for (let t = 0; t < 60 && same < 3; t++) { await new Promise(q => setTimeout(q, 150)); same = scrollY === last ? same + 1 : 0; last = scrollY; } await new Promise(q => setTimeout(q, 300)); r(true); })`;
const click = async (sel) => {
  // Bring the target on screen first, as a visitor would (instantly, without moving anything else):
  // scroll the phone link strip sideways, or the page if the element is outside the viewport.
  await ev(`(() => { const e = document.querySelector('${sel}'); const strip = e.closest('.nav-strip');
    if (strip && strip.scrollWidth > strip.clientWidth) { const sr = strip.getBoundingClientRect(), r = e.getBoundingClientRect(); if (r.left < sr.left || r.right > sr.right) strip.scrollLeft += r.left - sr.left - 20; }
    const r = e.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) { const h = document.documentElement, b = h.style.scrollBehavior; h.style.scrollBehavior = 'auto'; e.scrollIntoView({ block: 'center' }); h.style.scrollBehavior = b; } })()`);
  const c = await ev(`(() => { const e = document.querySelector('${sel}'); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: c.x, y: c.y, button: 'left', clickCount: 1 });
};
const navState = `(() => {
  const h = document.querySelector('.site-header'), hr = h.getBoundingClientRect();
  const cur = [...document.querySelectorAll('.nav-link[aria-current]')];
  const pill = document.querySelector('.nav-pill'), pr = pill.getBoundingClientRect();
  const link = cur[0], lr = link?.getBoundingClientRect();
  const strip = document.querySelector('.nav-strip'), sr = strip.getBoundingClientRect();
  return {
    current: cur.map((a) => a.textContent), ariaCurrent: cur.map((a) => a.getAttribute('aria-current')),
    currentColor: link ? getComputedStyle(link).color : null,
    otherColor: getComputedStyle(document.querySelector('.nav-link:not([aria-current])')).color,
    underline: link ? getComputedStyle(link, '::after').scale : null,
    otherUnderline: getComputedStyle(document.querySelector('.nav-link:not([aria-current])'), '::after').scale,
    pillOpacity: getComputedStyle(pill).opacity,
    pillAligned: link ? Math.abs(pr.left - lr.left) < 2 && Math.abs(pr.width - lr.width) < 2 : null,
    linkInStrip: link ? lr.left >= sr.left - 1 && lr.right <= sr.right + 1 : null,
    headerTop: Math.round(hr.top), headerBottom: Math.round(hr.bottom), headerBg: getComputedStyle(h).backgroundColor, scrolled: h.hasAttribute('data-scrolled'),
    progress: getComputedStyle(document.querySelector('.scroll-progress')).transform,
    overflowX: document.documentElement.scrollWidth > innerWidth,
  };
})()`;
const results = {};
for (const [w, h] of [[375, 812], [768, 1024], [1440, 900]]) {
  const r = (results[w] = {});
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: w < 600 });
  await send('Page.navigate', { url }); await sleep(2200);
  r.links = await ev(`[...document.querySelectorAll('nav[aria-label=Sections] a')].map((a) => [a.textContent, a.getAttribute('href'), Math.round(a.getBoundingClientRect().height)])`);
  r.hamburger = await ev(`document.querySelectorAll('header button, header [aria-expanded]').length`);
  r.email = await ev(`(() => { const a = document.querySelector('.site-header a[href^=mailto]'); return [a.textContent, a.getAttribute('href'), Math.round(a.getBoundingClientRect().height)]; })()`);
  r.strip = await ev(`(() => { const s = document.querySelector('.nav-strip'); return { scrollable: s.scrollWidth > s.clientWidth + 1, overflowX: getComputedStyle(s).overflowX }; })()`);
  r.atTop = await ev(navState);
  if (w !== 768) await shot(`header-top-${w}`);
  r.sections = {};
  for (const item of ['projects', 'experience', 'skills', 'education', 'contact']) {
    await click(`.nav-link[href="#${item}"]`); await ev(settle);
    const s = await ev(navState);
    s.sectionTop = await ev(`Math.round(document.querySelector('#${item}').getBoundingClientRect().top)`);
    s.hash = await ev('location.hash');
    s.belowHeader = s.sectionTop >= s.headerBottom - 1;
    r.sections[item] = s;
    if (item === 'skills' && w !== 768) await shot(`nav-current-skills-${w}`);
    if (item === 'contact' && w === 375) await shot(`nav-current-contact-375`);
  }
  // Scroll by hand (no click) back into Experience: the marker follows the scroll position.
  await ev(`document.documentElement.style.scrollBehavior='auto'; scrollTo(0, document.querySelector('#experience').offsetTop - innerHeight * 0.2); document.documentElement.style.scrollBehavior=''`); await ev(settle);
  r.manualScroll = (await ev(navState)).current;
  await ev(`document.documentElement.style.scrollBehavior='auto'; scrollTo(0, 0); document.documentElement.style.scrollBehavior=''`); await ev(settle);
  r.backAtTop = (await ev(navState)).current;
  // Back to top from the footer.
  await ev(`document.documentElement.style.scrollBehavior='auto'; scrollTo(0, document.body.scrollHeight); document.documentElement.style.scrollBehavior=''`); await ev(settle);
  r.progressAtBottom = (await ev(navState)).progress;
  await click('footer a[href="#top"]'); await ev(settle);
  r.backToTop = await ev(`({ scrollY: Math.round(scrollY), hash: location.hash })`);
}
// Skip link: first Tab shows it; Enter moves focus to main.
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url }); await sleep(1800);
const key = async (k, code, vk) => { for (const type of ['rawKeyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: k, code, windowsVirtualKeyCode: vk, ...(k === 'Enter' && type === 'rawKeyDown' ? { text: '\r' } : {}) }); };
await key('Tab', 'Tab', 9); await sleep(300);
results.skip = await ev(`(() => { const e = document.activeElement, r = e.getBoundingClientRect(); return { text: e.textContent, visible: r.width > 1 && r.top >= 0 && r.top < innerHeight }; })()`);
await shot('skip-link-1440');
await key('Enter', 'Enter', 13); await sleep(800);
results.skip.focusAfterEnter = await ev(`document.activeElement.id || document.activeElement.tagName`);
results.tabOrderStart = [];
await send('Page.navigate', { url }); await sleep(1500);
for (let i = 0; i < 9; i++) { await key('Tab', 'Tab', 9); await sleep(150); results.tabOrderStart.push(await ev(`document.activeElement.textContent.trim() || document.activeElement.getAttribute('aria-label')`)); }
// Reduced motion: in-page jumps are instant.
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await send('Page.navigate', { url }); await sleep(1500);
results.reducedMotion = { scrollBehavior: await ev(`getComputedStyle(document.documentElement).scrollBehavior`) };
await click('.nav-link[href="#education"]'); await sleep(60);
results.reducedMotion.educationTopAfter60ms = await ev(`Math.round(document.querySelector('#education').getBoundingClientRect().top)`);
results.reducedMotion.headerBottom = await ev(`Math.round(document.querySelector('.site-header').getBoundingClientRect().bottom)`);
results.reducedMotion.pillTransition = await ev(`getComputedStyle(document.querySelector('.nav-pill')).transitionDuration`);
await click('footer a[href="#top"]'); await sleep(60);
results.reducedMotion.backToTopAfter60ms = await ev('Math.round(scrollY)');
await send('Emulation.setEmulatedMedia', { features: [] });
// Without JavaScript: anchors still reach every section.
await send('Emulation.setScriptExecutionDisabled', { value: true });
results.noJs = {};
for (const [w, h] of [[375, 812], [1440, 900]]) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
  await send('Page.navigate', { url }); await sleep(1200);
  const out = {};
  for (const item of ['projects', 'experience', 'skills', 'education', 'contact']) {
    await click(`.nav-link[href="#${item}"]`); await sleep(1500);
    out[item] = await ev(`({ hash: location.hash, top: Math.round(document.querySelector('#${item}').getBoundingClientRect().top), headerBottom: Math.round(document.querySelector('.site-header').getBoundingClientRect().bottom), headerBg: getComputedStyle(document.querySelector('.site-header')).backgroundColor, js: document.documentElement.classList.contains('js') })`);
  }
  results.noJs[w] = out;
  if (w === 375) await shot('nojs-contact-375');
}
await send('Emulation.setScriptExecutionDisabled', { value: false });
writeFileSync(`${outDir}/results.json`, JSON.stringify(results, null, 2));
ws.close(); chrome.kill();
