// Usage: node scripts/extract-bundle-data.cjs <downloaded pmci-index-*.js> scrape/bundle-data.json
// Extract pure data literals (objects/arrays of strings & numbers) from the PMCI bundle
// with a small literal parser (no eval).
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
const out = process.argv[3];

function parseAt(s, i) {
  let p = i;
  const ws = () => { while (/\s/.test(s[p])) p++; };
  function val() {
    ws();
    const c = s[p];
    if (c === '{') return obj();
    if (c === '[') return arr();
    if (c === '"' || c === "'") return str();
    if (c === '`') return tpl();
    if (c === '!' && (s[p + 1] === '0' || s[p + 1] === '1')) { p += 2; return s[p - 1] === '0'; }
    const m = /^-?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(s.slice(p, p + 40));
    if (m) { p += m[0].length; return Number(m[0]); }
    const id = /^[A-Za-z_$][\w$.]*/.exec(s.slice(p, p + 80));
    if (id) {
      p += id[0].length;
      if (s[p] === '(' || s[p] === '=' ) throw new Error('expr');
      return { $ref: id[0] };
    }
    throw new Error('bad ' + c + ' at ' + p);
  }
  function str() {
    const q = s[p++]; let r = '';
    while (s[p] !== q) {
      if (s[p] === '\\') { const n = s[p + 1]; r += n === 'n' ? '\n' : n === 't' ? '\t' : n === 'u' ? String.fromCharCode(parseInt(s.substr(p + 2, 4), 16)) : n; p += n === 'u' ? 6 : 2; }
      else r += s[p++];
      if (p > s.length) throw new Error('eof');
    }
    p++; return r;
  }
  function tpl() {
    p++; let r = '';
    while (s[p] !== '`') { if (s[p] === '$' && s[p + 1] === '{') throw new Error('tpl expr'); if (s[p] === '\\') { r += s[p + 1]; p += 2; } else r += s[p++]; }
    p++; return r;
  }
  function key() {
    ws();
    if (s[p] === '"' || s[p] === "'") return str();
    const m = /^[A-Za-z_$][\w$]*|^\d+/.exec(s.slice(p, p + 80));
    if (!m) throw new Error('key');
    p += m[0].length; return m[0];
  }
  function obj() {
    p++; const o = {}; ws();
    while (s[p] !== '}') {
      const k = key(); ws();
      if (s[p] !== ':') throw new Error('colon');
      p++; o[k] = val(); ws();
      if (s[p] === ',') { p++; ws(); }
      else if (s[p] !== '}') throw new Error('obj sep');
    }
    p++; return o;
  }
  function arr() {
    p++; const a = []; ws();
    while (s[p] !== ']') { a.push(val()); ws(); if (s[p] === ',') { p++; ws(); } else if (s[p] !== ']') throw new Error('arr sep'); }
    p++; return a;
  }
  const v = val();
  return { v, end: p };
}

const found = [];
const re = /([A-Za-z_$][\w$]*)=(\[\{|\{[A-Za-z_$"][\w$"]*:)/g;
let m;
let lastEnd = 0;
while ((m = re.exec(src))) {
  const start = m.index + m[1].length + 1;
  if (start < lastEnd) continue;
  try {
    const { v, end } = parseAt(src, start);
    const json = JSON.stringify(v);
    const words = (json.match(/[A-Za-z]{3,} [A-Za-z]{3,}/g) || []).length;
    if (words >= 4 && json.length > 300) {
      found.push({ name: m[1], offset: start, size: json.length, value: v });
      lastEnd = end;
    }
  } catch (e) { /* not pure data */ }
}
fs.writeFileSync(out, JSON.stringify(found, null, 1));
console.log(found.length, 'literals');
found.forEach((f) => console.log(f.name, f.offset, f.size, JSON.stringify(f.value).slice(0, 110)));
