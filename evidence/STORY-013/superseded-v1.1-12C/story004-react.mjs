// STORY-004 verification over CDP. Usage: node story004.mjs <url> <outDir>
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
const [url, outDir] = process.argv.slice(2);
const PORT = 9337, profile = join(outDir, '.chrome-profile-004');
mkdirSync(outDir, { recursive: true });
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsu; for (let i = 0; i < 50 && !wsu; i++) { try { wsu = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find(t => t.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!wsu) await sleep(200); }
const ws = new WebSocket(wsu); await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const pend = new Map(), ls = [];
ws.addEventListener('message', ev => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { const p = pend.get(m.id); pend.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); } else if (m.method) ls.forEach(l => l(m)); });
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const waitFor = (method) => new Promise(r => { const l = m => { if (m.method === method) { ls.splice(ls.indexOf(l), 1); r(m); } }; ls.push(l); });
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.value;
await send('Page.enable'); await send('DOM.enable'); await send('CSS.enable'); await send('Network.enable');
const reqs = []; ls.push(m => { if (m.method === 'Network.requestWillBeSent') reqs.push(m.params.request.url); });

const EXPECT = [
 ['2023–2024','Kolar Nirmithi Kendra','Full-stack MERN application',['MERN','MongoDB','React'],['Developed full-stack MERN application, improving operational efficiency by ~35%.','Enhanced MongoDB queries, cutting data retrieval time by ~40%.','Strengthened frontend performance through reusable React components.']],
 ['2024–2025','ExamGPT','AI-driven exam prep platform',['Node.js','MongoDB'],['Delivered AI-driven exam prep platform with adaptive tests and analytics.','Improved Node.js APIs and MongoDB queries, boosting response speed by ~40–60%.','Enabled real-time performance tracking to increase user engagement.']],
 ['2025–2026','Avola App','Production-grade MERN application',['MERN'],['Developed a production-grade MERN application with active users.','Managed API design, authentication, and performance tuning.','Worked with product and design teams during active development.']],
 ['2024–2025','Company Product — Collegemate','Live company product',[],['Developed core modules for a live company product used by real users.','Integrated backend APIs with frontend components for reliable data flow.','Ensured scalability, data consistency, and maintainable code.']],
 ['2025–2026','Reho UPVC — Admin Panel','Admin dashboard',['React','Node.js'],['Developed an admin dashboard using React and Node.js.','Established role-based access control and secure API integration.','Improved database queries and streamlined admin workflows.']],
 ['2024','SpaceMaster.io — MERN Full Stack Project','Public website and admin dashboard',['MERN','REST APIs','MongoDB'],['Engineered end-to-end MERN application with public website and admin dashboard.','Integrated secure REST APIs and optimized MongoDB queries.']],
];
const CHECK = `(() => {
  const E = ${JSON.stringify(EXPECT)};
  const main = document.querySelector('main');
  const secs = [...main.children].filter(e => e.tagName === 'SECTION').map(s => s.id);
  const pr = document.getElementById('projects');
  const cards = [...pr.querySelectorAll('.pcard')];
  const vis = el => { const c = el.cloneNode(true); c.querySelectorAll('.sr-only').forEach(n => n.remove()); return c.textContent.replace(/\\s+/g, ' ').trim(); };
  const per = cards.map((c, i) => {
    const e = E[i];
    const period = vis(c.querySelector('.pprev__top > span:last-child'));
    const title = c.querySelector('.ptitle').textContent.trim();
    const desc = c.querySelector('.pdesc').textContent.trim();
    const tags = [...c.querySelectorAll('.tags li')].map(t => t.textContent.trim());
    const pts = [...c.querySelectorAll('.pts li')].map(vis);
    const pv = c.querySelector('.pprev');
    return { n: i + 1, periodOk: period === e[0], titleOk: title === e[1], descOk: desc === e[2], tagsOk: JSON.stringify(tags) === JSON.stringify(e[3]), tagRowPresent: !!c.querySelector('.tags'),
      ptsOk: JSON.stringify(pts) === JSON.stringify(e[4]), ptsCount: pts.length,
      figsSpoken: [...c.querySelectorAll('.fig')].map(f => [...f.childNodes].filter(n => !(n.nodeType === 1 && n.getAttribute('aria-hidden') === 'true')).map(n => n.textContent).join('')),
      shapes: [...pv.querySelectorAll('.orb')].map(o => o.className.replace('orb orb--', '') + (o.getAttribute('aria-hidden') === 'true' ? ':hidden' : ':EXPOSED')),
      theme: [getComputedStyle(c).getPropertyValue('--p-from').trim(), getComputedStyle(c).getPropertyValue('--p-to').trim()],
      tagsBeforeTitleVisually: c.querySelector('.tags') ? c.querySelector('.tags').getBoundingClientRect().top < c.querySelector('.ptitle').getBoundingClientRect().top : null,
      imgs: c.querySelectorAll('img,picture,svg').length, links: c.querySelectorAll('a').length };
  });
  const lefts = new Set(cards.map(c => Math.round(c.getBoundingClientRect().left)));
  // contrast
  const rgb = s => { const n = s.match(/[\\d.]+/g).map(Number); return s.startsWith('color(') ? [n[0]*255, n[1]*255, n[2]*255, n.length > 3 ? n[3] : 1] : n; };
  const lum = ([r,g,b]) => [r,g,b].map(v => { v /= 255; return v <= 0.03928 ? v/12.92 : ((v+0.055)/1.055)**2.4; }).reduce((a,v,i)=>a+v*[0.2126,0.7152,0.0722][i],0);
  const over = (fg, bg) => { const a = fg[3] ?? 1; return [0,1,2].map(i => fg[i]*a + bg[i]*(1-a)); };
  const cr = (a,b) => { const x = lum(a), y = lum(b); return +((Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)).toFixed(2); };
  const bgOf = el => { const layers = []; for (let n = el; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c.length === 4 && c[3] === 0) continue; layers.push(c); if (c.length === 3 || c[3] === 1) break; } let base = layers.pop().slice(0,3); while (layers.length) base = over(layers.pop(), base); return base; };
  const sel = ['.sec-rule','.sec-title','.sec-meta','.tags li','.ptitle','.pdesc','.pts li','.fig'];
  const contrast = Object.fromEntries(sel.map(s => { const el = pr.querySelector(s); return [s, cr(rgb(getComputedStyle(el).color).slice(0,3), bgOf(el))]; }));
  return {
    viewport: innerWidth, overflow: document.documentElement.scrollWidth > innerWidth,
    sectionOrder: secs, projectsDirectlyAfterHero: secs[0] === 'top' && secs[1] === 'projects',
    rule: pr.querySelector('.sec-rule').textContent.trim(), h2: pr.querySelector('h2').textContent.trim(), meta: pr.querySelector('.sec-meta').textContent.trim(),
    cardCount: cards.length, columns: lefts.size, tabsOrCarousel: !!pr.querySelector('[role=tab],[role=tablist],.carousel,.swiper'),
    perCard: per, contrast, minContrast: Math.min(...Object.values(contrast)),
  };
})()`;

const out = {};
for (const [w, h] of [[320, 640], [375, 812], [768, 1024], [1440, 900]]) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: w < 600 });
  reqs.length = 0; const l = waitFor('Page.loadEventFired'); await send('Page.navigate', { url }); await l; await sleep(300);
  out[w] = await ev(CHECK); out[w].requests = reqs.map(u => u.replace(/^https?:\/\/(localhost|127\.0\.0\.1):\d+/, ''));
  out[w].revealBeforeScroll = await ev(`({ jsClass: document.documentElement.classList.contains('js'), hidden: [...document.querySelectorAll('[data-reveal]')].filter(e => getComputedStyle(e).opacity === '0').length, total: document.querySelectorAll('[data-reveal]').length })`);
  await ev(`(async () => { for (let y = 0; y <= document.body.scrollHeight; y += innerHeight / 2) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } })()`); await sleep(700);
  out[w].revealAfterScroll = await ev(`({ visible: [...document.querySelectorAll('[data-reveal]')].filter(e => e.hasAttribute('data-shown') && getComputedStyle(e).opacity === '1').length })`);
  await ev(`document.getElementById('projects').scrollIntoView()`); await sleep(200);
  const shot = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(outDir, `projects-${w}.png`), Buffer.from(shot.data, 'base64'));
  const full = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true }); writeFileSync(join(outDir, `full-page-${w}.png`), Buffer.from(full.data, 'base64'));
}
// Pending names: rendered DOM, title/meta and raw source
const raw = await (await fetch(url)).text();
const dom = await ev('document.documentElement.outerHTML');
out.cvNamesInSource = ['Kolar Nirmithi Kendra','ExamGPT','Avola App','Company Product — Collegemate','Reho UPVC — Admin Panel','SpaceMaster.io — MERN Full Stack Project'].map(n => [n, raw.includes(n)]);
out.oldPendingNoteGone = !(raw + dom).includes('Name pending disclosure review');
// Hover: forced :hover on card 1, with and without reduced motion (1440 px)
const { root } = await send('DOM.getDocument'); const { nodeId } = await send('DOM.querySelector', { nodeId: root.nodeId, selector: '.pcard' });
out.hover = {};
for (const pref of ['no-preference', 'reduce']) {
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: pref }] });
  await send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['hover'] }); await sleep(400);
  out.hover[pref] = await ev(`(() => { const c = document.querySelector('.pcard'); const s = getComputedStyle(c); return { gradientBorderOpacity: getComputedStyle(c, '::before').opacity, transform: s.transform, shadow: s.boxShadow !== 'none', ringTransform: getComputedStyle(c.querySelector('.orb--ring')).transform }; })()`);
  await send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] });
}
await send('Emulation.setEmulatedMedia', { features: [] });
// Reveal fallbacks: JavaScript disabled, and reduced motion
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Emulation.setScriptExecutionDisabled', { value: true });
{ const l = waitFor('Page.loadEventFired'); await send('Page.navigate', { url }); await l; await sleep(300); }
await send('Emulation.setScriptExecutionDisabled', { value: false });
out.noJs = await ev(`({ jsClass: document.documentElement.classList.contains('js'), hiddenReveal: [...document.querySelectorAll('[data-reveal]')].filter(e => getComputedStyle(e).opacity !== '1').length })`);
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
{ const l = waitFor('Page.loadEventFired'); await send('Page.navigate', { url }); await l; await sleep(300); }
out.reducedMotion = await ev(`({ jsClass: document.documentElement.classList.contains('js'), hiddenReveal: [...document.querySelectorAll('[data-reveal]')].filter(e => getComputedStyle(e).opacity !== '1').length })`);
await send('Emulation.setEmulatedMedia', { features: [] });
{ const l = waitFor('Page.loadEventFired'); await send('Page.navigate', { url }); await l; await sleep(300); }
// Print
await send('Emulation.setEmulatedMedia', { media: 'print' });
out.print = await ev(`(() => { const c = document.querySelector('.pcard'); const s = getComputedStyle(c);
  return { sectionBg: getComputedStyle(document.getElementById('projects')).backgroundColor, cardBg: s.backgroundColor, titleColor: getComputedStyle(c.querySelector('.ptitle')).color,
    breakInside: s.breakInside, numberDisplay: getComputedStyle(c.querySelector('.pprev__num')).display,
    periodVisible: getComputedStyle(c.querySelector('.pprev__top')).display !== 'none', shapesPrint: [...c.querySelectorAll('.orb')].map(o => getComputedStyle(o).display), revealHiddenInPrint: [...document.querySelectorAll('[data-reveal]')].filter(e => getComputedStyle(e).opacity !== '1').length, bodyBg: getComputedStyle(document.body).backgroundColor, tagsVisible: getComputedStyle(c.querySelector('.tags')).display !== 'none', images: document.images.length }; })()`);
const pdf = await send('Page.printToPDF', { paperWidth: 8.27, paperHeight: 11.69, printBackground: true });
writeFileSync(join(outDir, 'print-preview-A4.pdf'), Buffer.from(pdf.data, 'base64'));
// Accessibility tree for card 1
const ax = await send('Accessibility.getFullAXTree');
out.axSample = ax.nodes.filter(n => !n.ignored && n.name?.value && /Selected Projects|Kolar Nirmithi Kendra|Technologies|Period|2023–2024|approximately|~/.test(n.name.value)).map(n => `${n.role?.value}: ${n.name.value}`).slice(0, 12);
writeFileSync(join(outDir, 'results.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
ws.close(); chrome.kill(); await sleep(300); try { rmSync(profile, { recursive: true, force: true }); } catch {}
