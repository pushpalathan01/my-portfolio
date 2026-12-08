import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
const [url, outDir] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const SP = '/private/tmp/claude-501/s/022169596011/scratchpad';
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=9357', `--user-data-dir=${SP}/.chrome-s008`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let u; for (let i = 0; i < 50 && !u; i++) { try { u = (await (await fetch('http://127.0.0.1:9357/json/list')).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} await sleep(200); }
const ws = new WebSocket(u); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const p = new Map(); ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (p.has(m.id)) { p.get(m.id)(m.result ?? m.error); p.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; p.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.value;
const click = async (sel) => {
  await ev(`(() => { const e = document.querySelector('${sel}'); const h = document.documentElement; h.style.scrollBehavior = 'auto'; e.scrollIntoView({ block: 'center' }); h.style.scrollBehavior = ''; })()`); await sleep(400);
  const c = await ev(`(() => { const r = document.querySelector('${sel}').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: c.x, y: c.y, button: 'left', clickCount: 1 });
};
const R = {};
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url }); await sleep(2200);

// AC1: both buttons call window.print (stubbed to count calls).
await ev(`window.__printed = 0; window.print = () => { window.__printed++; }`);
R.buttons = await ev(`[...document.querySelectorAll('.print-button')].map((b) => ({ text: b.textContent.trim(), tag: b.tagName, inContact: !!b.closest('#contact'), inFooter: !!b.closest('footer'), visible: getComputedStyle(b).display !== 'none' }))`);
await click('#contact .print-button'); await sleep(400);
await click('footer .print-button'); await sleep(400);
R.printCalls = await ev('window.__printed');

// Content shown on screen (the reference for "all published content").
const contentExpr = `(() => { const t = (q) => [...document.querySelectorAll(q)].map((e) => { const c = e.cloneNode(true); c.querySelectorAll('.sr-only').forEach((x) => x.remove()); return c.textContent.replace(/\\s+/g, ' ').trim(); });
  return { name: t('.hero__name'), roles: t('.hero__roles li').map((r) => r.replace('|', '').trim()), summary: t('.hero__summary'), location: t('.hero__eyebrow'),
    titles: t('.ptitle'), descs: t('.pdesc'), periods: t('.pprev__top > span:last-child'), labels: t('.tag'), projectPoints: t('.pts li'),
    exp: [...t('.exp-title'), ...t('.exp-employer'), ...t('.exp-location'), ...t('.exp-dates')], expPoints: t('.exp-point'),
    skills: [...t('.skill-group__name'), ...t('.skill-chip')], edu: [...t('.edu-degree'), ...t('.edu-institution'), ...t('.edu-dates'), ...t('.edu-point'), ...t('.edu-course'), ...t('.edu-score')],
    contact: [${JSON.stringify('pushpalatha6000@gmail.com')}, 'linkedin.com/in/pushpalatha-n-909841450', 'github.com/pushpalathan01'] }; })()`;
R.screenContent = await ev(contentExpr);

// AC2, AC3, AC5: print media, as the print preview renders it (JS on, nothing scrolled).
await send('Page.navigate', { url }); await sleep(2000);
await send('Emulation.setEmulatedMedia', { media: 'print' });
R.print = await ev(`(() => {
  const vis = (e) => { for (let n = e; n && n !== document.documentElement; n = n.parentElement) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden') return false; } return true; };
  const lum = (c) => { const v = c.match(/[\\d.]+/g).slice(0, 3).map(Number).map((x) => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  const all = [...document.querySelectorAll('body *')].filter(vis);
  const textEls = all.filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  const light = textEls.filter((e) => lum(getComputedStyle(e).color) > 0.05).map((e) => e.className + ':' + getComputedStyle(e).color);
  const bgs = all.filter((e) => { const s = getComputedStyle(e); const bg = s.backgroundColor; const solid = !/rgba\\(.*, 0\\)$/.test(bg) && bg !== 'rgb(255, 255, 255)' && bg !== 'transparent'; return solid || s.backgroundImage !== 'none'; })
    .filter((e) => !(e.matches('.bullet, .exp-point, .edu-point') && false)).map((e) => String(e.className).slice(0, 60) + ' | ' + getComputedStyle(e).backgroundColor + ' | ' + getComputedStyle(e).backgroundImage.slice(0, 40));
  const printedText = all.filter((e) => !e.closest('.sr-only')).map((e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('')).join(' ');
  const links = [...document.querySelectorAll('a')].filter(vis).filter((a) => !a.matches('.sr-only')).map((a) => ({ text: a.textContent.trim(), href: a.getAttribute('href') }));
  return {
    hidden: Object.fromEntries(['.site-header', 'nav', '.print-button', '.hero-actions', '.copy-email, [class*=CopyEmail], #contact button', '#contact', '.hero-object', '.blueprint', '.accent-glow', '.comp', '.pprev__num', '.hero-highlights', '.glance', 'footer', '.contact-floor'].map((q) => [q, [...document.querySelectorAll(q)].every((e) => !vis(e))])),
    visibleButtons: all.filter((e) => e.matches('button, .btn')).length,
    bodyBg: getComputedStyle(document.body).backgroundColor, htmlBg: getComputedStyle(document.documentElement).backgroundColor,
    lightText: light, backgrounds: bgs, links, srOnlyVisible: [...document.querySelectorAll('.sr-only')].filter((e) => vis(e) && !e.closest('[aria-hidden]') && e.closest('a, button') === e).map((e) => e.textContent),
    revealHidden: [...document.querySelectorAll('[data-reveal], .enter')].filter((e) => vis(e) && getComputedStyle(e).opacity !== '1').length,
  };
})()`);
await send('Emulation.setEmulatedMedia', { media: '' });

// AC4: the real A4 PDF (CSS @page honoured, as in Chrome's print preview).
// Card split test: two invisible link markers per card (top-left and bottom-left corners, absolutely
// positioned, so layout is unchanged); a card is whole when both markers land on the same PDF page.
await ev(`document.querySelectorAll('.pcard').forEach((c, i) => { for (const [pos, y] of [['top', 'top:0'], ['bottom', 'bottom:0']]) { const a = document.createElement('a'); a.href = 'https://marker.test/card' + (i + 1) + '-' + pos; a.textContent = '.'; a.style.cssText = 'position:absolute;display:block;left:0;' + y + ';width:8px;height:8px;font-size:6px;line-height:8px;color:#fff!important;'; c.appendChild(a); } })`);
const pdf = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true });
const markedPath = `${SP}/print/marked.pdf`;
writeFileSync(markedPath, Buffer.from(pdf.data, 'base64'));
const marks = JSON.parse(execFileSync('swift', [`${SP}/pdflinks.swift`, markedPath], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }));
await send('Page.navigate', { url }); await sleep(2000);
const clean = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true });
writeFileSync(`${outDir}/print-preview-A4.pdf`, Buffer.from(clean.data, 'base64'));
const cleanLinks = JSON.parse(execFileSync('swift', [`${SP}/pdflinks.swift`, `${outDir}/print-preview-A4.pdf`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }));
const pageCount = Number(execFileSync('swift', [`${SP}/pdfpages.swift`, `${outDir}/print-preview-A4.pdf`, `${outDir}/print-preview-page`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim());
const cards = await ev(`[...document.querySelectorAll('.pcard .ptitle')].map((t) => t.textContent)`);
R.pdf = {
  pages: pageCount,
  pagesSameAsMarked: marks.length > 0,
  cards: cards.map((title, i) => { const top = marks.find((m) => m[1].endsWith(`card${i + 1}-top`)), bottom = marks.find((m) => m[1].endsWith(`card${i + 1}-bottom`)); return { title, topPage: top?.[0], bottomPage: bottom?.[0] }; }),
  links: cleanLinks,
};
R.pdf.anyCardSplit = R.pdf.cards.some((c) => !c.topPage || c.topPage !== c.bottomPage);
// Completeness: every on-screen content string is printed (visible in print media, same text).
const sc = R.screenContent;
const want = [...sc.name, ...sc.roles, ...sc.summary, ...sc.location, ...sc.titles, ...sc.descs, ...sc.periods, ...sc.labels, ...sc.projectPoints, ...sc.exp, ...sc.expPoints, ...sc.skills, ...sc.edu, ...sc.contact];
const norm = (x) => x.replace(/\s+/g, ' ').trim().toLowerCase();
await send('Emulation.setEmulatedMedia', { media: 'print' });
const printedVisibleText = await ev(`(() => { const vis = (e) => { for (let n = e; n && n !== document.documentElement; n = n.parentElement) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden') return false; } return !e.closest('.sr-only'); };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let out = ''; let n; while ((n = w.nextNode())) { if (vis(n.parentElement)) out += n.textContent + (getComputedStyle(n.parentElement).display === 'inline' ? '' : ' '); } return out; })()`);
await send('Emulation.setEmulatedMedia', { media: '' });
R.completeness = { checked: want.length, missing: want.filter((x) => !norm(printedVisibleText).includes(norm(x))) };
R.phoneInPrint = (printedVisibleText.match(/\+?\d[\d\s().-]{8,}\d/g) || []).filter((m) => m.replace(/\D/g, '').length >= 10);
R.phoneInPdfLinks = cleanLinks.filter((l) => /tel:/.test(l[1]));

// AC5 also without JavaScript: nothing hidden in print.
await send('Emulation.setScriptExecutionDisabled', { value: true });
await send('Page.navigate', { url }); await sleep(1200);
await send('Emulation.setEmulatedMedia', { media: 'print' });
R.noJsPrint = await ev(`({ js: document.documentElement.classList.contains('js'), hidden: [...document.querySelectorAll('[data-reveal], .enter')].filter((e) => getComputedStyle(e).opacity !== '1').length, printButtons: [...document.querySelectorAll('.print-button')].filter((b) => getComputedStyle(b).display !== 'none').length })`);
await send('Emulation.setEmulatedMedia', { media: '' });
R.noJsScreenButtons = await ev(`[...document.querySelectorAll('.print-button')].filter((b) => getComputedStyle(b).display !== 'none').length`);
await send('Emulation.setScriptExecutionDisabled', { value: false });
writeFileSync(`${outDir}/results.json`, JSON.stringify(R, null, 2));
ws.close(); chrome.kill();
