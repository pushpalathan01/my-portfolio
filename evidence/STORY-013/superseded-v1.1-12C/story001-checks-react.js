(async () => {
  const q = (s) => document.querySelector(s);
  const vw = innerWidth, vh = innerHeight;
  const inFirstScreen = (el) => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= vh && r.left >= 0 && r.right <= vw; };
  const name = q('h1'), roles = q('.roles'), eyebrow = q('.hero__eyebrow');
  const summaryExpected = 'Full-stack engineer with 3 years of experience in MERN application development, scalability, and maintenance. Strong expertise in React (Hooks, Context API, Redux), Node.js, Express, and MongoDB, with hands-on experience in authentication, performance optimization, and CI/CD. Proven ability to work across product, design, and backend teams to deliver production-ready solutions.';

  // Role lines: group visible role text by line (top offset) and check no line starts with a separator
  const lines = {};
  for (const li of roles.querySelectorAll('li')) {
    const range = document.createRange(); range.selectNodeContents(li);
    for (const rect of range.getClientRects()) { if (rect.width) { const k = Math.round(rect.top); (lines[k] ||= []); } }
  }
  const walker = document.createTreeWalker(roles, NodeFilter.SHOW_TEXT);
  const tokens = [];
  while (walker.nextNode()) {
    const n = walker.currentNode; const el = n.parentElement;
    if (getComputedStyle(el).display === 'none' || !n.textContent.trim()) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    const rects = [...range.getClientRects()].filter((r) => r.width);
    tokens.push({ text: n.textContent.trim(), top: Math.round(rects[0].top), left: Math.round(rects[0].left) });
  }
  const byLine = {};
  tokens.forEach((t) => (byLine[t.top] ||= []).push(t));
  const visualLines = Object.keys(byLine).sort((a, b) => a - b).map((k) => byLine[k].sort((a, b) => a.left - b.left).map((t) => t.text).join(' '));

  const nameRange = document.createRange(); nameRange.selectNodeContents(name);
  const nameLines = new Set([...nameRange.getClientRects()].filter(r=>r.width).map(r => Math.round(r.top))).size;

  const bodyText = document.body.innerText + ' ' + document.title + ' ' + [...document.querySelectorAll('meta')].map(m => m.content || '').join(' ');
  const banned = ['present', 'currently', 'open to work', 'available', 'hire me'].filter((w) => bodyText.toLowerCase().includes(w));

  // Exact match of the visible headline string (desktop/tablet show separators)
  const visibleHeadline = visualLines.join(' ').replace(/\s+/g, ' ');

  return {
    viewport: `${vw}x${vh}`,
    horizontalOverflow: document.documentElement.scrollWidth > vw,
    h1Count: document.querySelectorAll('h1').length,
    h1Text: name.textContent.trim(),
    nameLines,
    nameFitsColumn: name.scrollWidth <= name.clientWidth,
    order: [...document.querySelectorAll('.hero__eyebrow, .hero__name, .hero__roles, .hero__summary, .glance')].map(e => ({ c: ['hero__eyebrow','hero__name','hero__roles','hero__summary','glance'].find((c) => e.classList.contains(c)), t: Math.round(e.getBoundingClientRect().top) })).sort((a,b)=>a.t-b.t).map(e=>e.c).join(' > '),
    roleLines: visualLines,
    visibleHeadline,
    eyebrowText: eyebrow.textContent.trim(),
    firstScreen: { eyebrow: inFirstScreen(eyebrow), name: inFirstScreen(name), roles: inFirstScreen(roles) },
    summaryExact: q('.hero__summary').textContent.trim() === summaryExpected,
    aboutSectionPresent: !!document.querySelector('#about, [aria-labelledby*="about" i]') || /\babout\b/i.test([...document.querySelectorAll('h2')].map(h=>h.textContent).join(' ')),
    glance: [...document.querySelectorAll('.glance__row')].map((r) => `${r.querySelector('dt').textContent.trim()}: ${r.querySelector('dd').textContent.trim()}`),
    imagesOnPage: document.images.length, pictureOrSvgImages: document.querySelectorAll('picture, svg image, [style*="background-image"]').length,
    bannedWordsFound: banned,
  };
})()
