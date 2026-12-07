// Render every PMCI hash route in headless Chrome, click every in-page control,
// and save a structured JSON snapshot per route.
// Needs puppeteer-core (npm i -g puppeteer-core or set PUPPETEER_CORE to its folder) and a local Chrome (CHROME_PATH).
// Usage: node scripts/scrape-pmci.cjs scrape/routes "" about-pmci mission vision ...  ("" = home)
const puppeteer = require(process.env.PUPPETEER_CORE || 'puppeteer-core');
const fs = require('fs');
const path = require('path');
const OUT = process.argv[2];
const routes = process.argv.slice(3);
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Runs in page: structured blocks of a root element.
function snapshot(rootSel) {
  const root = document.querySelector(rootSel) || document.body;
  const blocks = [];
  const vis = (el) => {
    const s = getComputedStyle(el);
    return s.display !== 'none' && s.visibility !== 'hidden';
  };
  const walk = (el) => {
    if (!(el instanceof Element)) return;
    const tag = el.tagName.toLowerCase();
    if (['script', 'style', 'noscript', 'svg', 'path'].includes(tag)) return;
    if (!vis(el)) return;
    if (tag === 'img') {
      blocks.push({ t: 'img', src: el.currentSrc || el.src, alt: el.alt || '' });
      return;
    }
    if (tag === 'iframe') { blocks.push({ t: 'iframe', src: el.src, title: el.title || '' }); return; }
    if (tag === 'video') {
      const src = el.currentSrc || el.src || (el.querySelector('source') || {}).src;
      blocks.push({ t: 'video', src, poster: el.poster || '' });
      return;
    }
    const bg = getComputedStyle(el).backgroundImage;
    if (bg && bg.startsWith('url(')) blocks.push({ t: 'bg', src: bg.slice(5, -2), cls: el.className && String(el.className).slice(0, 80) });
    if (tag === 'table') {
      const rows = [...el.querySelectorAll('tr')].map((tr) => [...tr.children].map((c) => c.innerText.trim()));
      blocks.push({ t: 'table', rows });
      return;
    }
    const direct = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).length > 0;
    const isText = /^(h[1-6]|p|li|blockquote|label|button|a|td|th|dt|dd|figcaption|summary|option)$/.test(tag);
    if (direct || isText) {
      const text = el.innerText.trim().replace(/\s+\n/g, '\n');
      if (text) {
        const b = { t: tag, text };
        if (tag === 'a') b.href = el.getAttribute('href');
        if (el.closest('a') && tag !== 'a') b.inLink = el.closest('a').getAttribute('href');
        blocks.push(b);
        if (isText && tag !== 'a' && tag !== 'li' && tag !== 'button') {
          // still record media / links nested within
          el.querySelectorAll('img,a').forEach((n) => {
            if (n.tagName === 'IMG') blocks.push({ t: 'img', src: n.currentSrc || n.src, alt: n.alt || '' });
            else blocks.push({ t: 'a', text: n.innerText.trim(), href: n.getAttribute('href') });
          });
          return;
        }
        if (tag === 'a' || tag === 'button' || tag === 'li') {
          el.querySelectorAll('img').forEach((n) => blocks.push({ t: 'img', src: n.currentSrc || n.src, alt: n.alt || '' }));
          if (tag === 'li') el.querySelectorAll('a').forEach((n) => blocks.push({ t: 'a', text: n.innerText.trim(), href: n.getAttribute('href') }));
          return;
        }
      }
    }
    for (const c of el.children) walk(c);
  };
  walk(root);
  return blocks;
}

async function scrollAll(p) {
  await p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    scrollTo(0, 0);
  });
  await sleep(600);
}

(async () => {
  const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
  for (const r of routes) {
    const p = await b.newPage();
    await p.setViewport({ width: 1440, height: 900 });
    const media = new Set();
    p.on('response', (res) => {
      const u = res.url();
      if (/\.(png|jpe?g|webp|gif|svg|mp4|webm|pdf|docx?)(\?|$)/i.test(u) || /images\.unsplash/.test(u)) media.add(u);
    });
    const url = 'https://pmci.edu.pk/#/' + r;
    const r0 = r;
    await p.goto(url, { waitUntil: 'networkidle2', timeout: 90000 });
    await sleep(2000);
    await scrollAll(p);
    const title = await p.title();
    const meta = await p.evaluate(() => ({
      description: document.querySelector('meta[name=description]')?.content,
      h1: [...document.querySelectorAll('h1')].map((h) => h.innerText),
    }));
    const base = await p.evaluate(snapshot, 'body');
    const baseText = await p.evaluate(() => document.body.innerText);
    const seen = new Set(baseText.split('\n').map((s) => s.trim()).filter(Boolean));
    const states = [];
    // Click every button (not in header/footer) and record new content.
    const btnCount = await p.evaluate(() => {
      const bs = [...document.querySelectorAll('main button, #root button, [role=tab]')].filter((b) => !b.closest('header,footer,nav'));
      bs.forEach((b, i) => b.setAttribute('data-scrape-i', i));
      return bs.length;
    });
    for (let i = 0; i < Math.min(btnCount, 220); i++) {
      try {
        const info = await p.evaluate((i) => {
          const el = document.querySelector(`[data-scrape-i="${i}"]`);
          if (!el) return null;
          const t = el.innerText.trim().slice(0, 120);
          if (/submit|send|sign in|login|log in|calculate/i.test(t) && el.type === 'submit') return { skip: true, t };
          el.scrollIntoView({ block: 'center' });
          el.click();
          return { t };
        }, i);
        if (!info || info.skip) continue;
        await sleep(450);
        const hash = await p.evaluate(() => location.hash);
        const text = await p.evaluate(() => document.body.innerText);
        const lines = text.split('\n').map((s) => s.trim()).filter(Boolean);
        const fresh = lines.filter((l) => !seen.has(l));
        if (fresh.length && hash === "#/" + r) {
          fresh.forEach((l) => seen.add(l));
          const snap = await p.evaluate(snapshot, 'body');
          // keep only blocks containing fresh text or media
          const freshSet = new Set(fresh);
          const kept = snap.filter((bl) => bl.text ? bl.text.split('\n').some((l) => freshSet.has(l.trim())) : true);
          states.push({ clicked: info.t, hash, newLines: fresh, blocks: kept });
        }
        if (hash !== '#/' + r) {
          await p.goto(url, { waitUntil: 'networkidle2', timeout: 90000 });
          await sleep(1200);
          await p.evaluate(() => {
            const bs = [...document.querySelectorAll('main button, #root button, [role=tab]')].filter((b) => !b.closest('header,footer,nav'));
            bs.forEach((b, i) => b.setAttribute('data-scrape-i', i));
          });
        }
        await p.keyboard.press('Escape');
      } catch (e) { states.push({ error: String(e).slice(0, 200), i }); }
    }
    const links = await p.evaluate(() => [...document.querySelectorAll('a')].map((a) => ({ text: a.innerText.trim(), href: a.getAttribute('href') })));
    const out = { route: r, url, title, meta, text: baseText, blocks: base, states, links, media: [...media] };
    fs.writeFileSync(path.join(OUT, (r || 'home') + '.json'), JSON.stringify(out, null, 1));
    console.log(r, 'blocks', base.length, 'states', states.length, 'media', media.size);
    await p.close();
  }
  await b.close();
})();
