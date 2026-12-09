// Four PMCI navigation prototypes. ?i=1..4 picks one. Laptops and desktops only ever get small
// dropdowns under the bar; the big menus (sheet, dock, drill-down) are for tablets and phones.
const ICON = {
  chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
};
// Eduvera's four-line menu icon; it becomes an X while the menu is open
const TOGGLE = '<svg class="tog" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path class="l1" d="M3 6h18"/><path class="l2" d="M7 10h14"/><path class="l3" d="M3 14h18"/><path class="l4" d="M7 18h14"/></svg>';
const ARROW = '<i>→</i>';
const IMG = {
  hero: "/media/pmci/gallery/pmci-01-campus-academic-blocks.jpeg",
  news: "/media/pmci/gallery/pmci-09-administrative-wing-student-affairs.jpeg",
  crest: "/media/pmci/brand/pmci-logo.png",
};

const NAV = [
  { label: "About", items: [["About PMCI", "Who we are"], ["Mission & Vision"], ["Chairman's Message"], ["Principal's Message"], ["Affiliations", "PMDC, HEC, SZABMU"]] },
  { label: "Programs", two: true, groups: [
      ["Medical & dental", [["MBBS", "5 years"], ["BDS", "4 years"], ["Doctor of Physical Therapy", "5 years"]]],
      ["Allied health", [["BS Nursing", "4 years"], ["BS Medical Lab Technology", "4 years"], ["BS Medical Imaging", "4 years"], ["BS Operation Theater Tech", "4 years"], ["BS Nutrition & Dietetics", "4 years"], ["BS Public Health", "4 years"]]],
    ], foot: "All 10 programs →" },
  { label: "Admissions", items: [["How to apply", "Step by step"], ["Eligibility"], ["Required documents"], ["Merit calculator"], ["Admission FAQs"]], news: ["Admissions 2026", "Inquiry form is open"] },
  { label: "Academics", items: [["Departments"], ["Faculty"], ["Medical Education"], ["Academic Calendar"], ["Library"]] },
  { label: "Campus Life", items: [["Facilities"], ["Hostels"], ["Transport"], ["Societies"], ["Virtual Tour"], ["Gallery"]] },
  { label: "More", more: true, items: [["Teaching Hospital", "500+ beds"], ["Clinical Training"], ["Research Cell"], ["Quality (QEC)"], ["News & Events"], ["Contact"]] },
];
const ALL_LINKS = (s) => s.groups ? s.groups.flatMap((g) => g[1]) : s.items;

// Small line icons for the "rich" More dropdown
const MI = {
  hospital: '<path d="M4 21V7l8-4 8 4v14"/><path d="M12 9v6M9 12h6"/>',
  steth: '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v3a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 15h9"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
};
const ddHTML = (s, alignRight) => {
  const a = ([t, d]) => `<a href="#">${t}${d ? `<small>${d}</small>` : ""}</a>`;
  let inner = "";
  if (s.rich) inner = s.rich.map(([ic, t, d]) => `<a class="rich" href="#"><span class="mi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${MI[ic]}</svg></span><span>${t}<small>${d}</small></span></a>`).join("");
  else if (s.groups) inner = s.groups.map(([h, l]) => `<div><div class="dd-head label">${h}</div>${l.map(a).join("")}</div>`).join("") + (s.foot ? `<div class="dd-foot"><a href="#">${s.foot}</a></div>` : "") + (s.strip ? `<div class="dd-strip">${s.strip}</div>` : "");
  else inner = s.items.map(a).join("") + (s.news ? `<a class="dd-news" href="#"><img src="${IMG.news}" alt=""><span><b>${s.news[0]}</b><small>${s.news[1]} →</small></span></a>` : "");
  const cols = s.rich ? 2 : s.groups ? s.groups.length : 1;
  const style = cols > 1 ? ` style="grid-template-columns:repeat(${cols},minmax(0,1fr))"` : "";
  return `<div class="dd${cols > 1 ? " cols" : ""}${s.rich ? " richdd" : ""}${alignRight ? " alignr" : ""}"${style}>${inner}</div>`;
};
const triggers = (list) => list.map((s, i) => s.href
  ? `<div class="has-dd plain"><a class="trig" href="#">${s.label}</a></div>`
  : `<div class="has-dd"><button class="trig" aria-expanded="false">${s.label}${ICON.chev}</button>${ddHTML(s, i >= list.length - 2)}</div>`).join("");
const brand = (extra = "") => `<a class="brand" href="#"><img class="crest" src="${IMG.crest}" alt="PMCI"><span class="word">PMCI${extra}</span></a>`;
const applyBtn = (label = "Apply now", cls = "") => `<a class="apply ${cls}" href="#">${label}${ARROW}</a>`;
const page = `<section class="hero"><img src="${IMG.hero}" alt=""><h1>Excellence in Medical Education</h1></section>
<section class="after"><h2>Scroll down</h2><p>The bar changes once you leave the hero, so you can judge it over a photo and over a white page. Hover or tap the links to try the menus.</p></section>`;

const root = document.getElementById("root");
const i = new URLSearchParams(location.search).get("i") || "1";
document.body.classList.add("i" + i);
// Colour themes from the viewer (?t=0..4); 0 is today's maroon
const THEMES = [
  { brand: "#6f3533", accent: "#ff6c48", cream: "#fff2d8", soft: "#f6f3ef", line: "#ece6e0" },
  { brand: "#0b3d6b", accent: "#b7791f", cream: "#f6ecd6", soft: "#f3f4f6", line: "#e3e6eb" },
  { brand: "#0b4a7d", accent: "#ff6c48", cream: "#fff2d8", soft: "#f5f3ef", line: "#ebe5de" },
  { brand: "#0a3d62", accent: "#0e8f86", cream: "#e4f4f1", soft: "#f2f6f8", line: "#e1e8ec" },
  { brand: "#102a4c", accent: "#d32f3a", cream: "#f6efe6", soft: "#f6f3ef", line: "#e9e2da" },
  { brand: "#0b4a7d", accent: "#2a7fc4", cream: "#e6f1fa", soft: "#f4f7fb", line: "#e6e8eb" },
  { brand: "#0c2f57", accent: "#25875c", cream: "#e4f3ea", soft: "#f3f6f4", line: "#e6e8eb" },
  { brand: "#1b2f4b", accent: "#b85c32", cream: "#f3e7d7", soft: "#f7f2ea", line: "#e6e8eb" },
  { brand: "#0b4a7d", accent: "#3d78ad", cream: "#e9f0f7", soft: "#f6f8fa", line: "#e6e8eb" },
  { brand: "#23272e", accent: "#1f6fb2", cream: "#eaf1f8", soft: "#f4f4f2", line: "#e6e8eb" },
];
const th = THEMES[+new URLSearchParams(location.search).get("t") || 0];
if (th) Object.entries(th).forEach(([k, v]) => document.documentElement.style.setProperty("--" + k, v));

/* ---------- Ideas 1 and 5–8 share today's floating white bar; they differ in what the links are
   and how "More" behaves. Phone: the same accordion sheet for all of them. ---------- */
const MORE_PLAIN = NAV[5];
const MORE_RICH = { label: "More", more: true, rich: [
  ["hospital", "Teaching Hospital", "500+ beds, attached"], ["steth", "Clinical Training", "Wards and rotations"],
  ["flask", "Research Cell", "Projects and papers"], ["shield", "Quality (QEC)", "Standards and policies"],
  ["news", "News & Events", "Latest from campus"], ["phone", "Contact", "Call, visit or write"]] };
const MORE_COLS = { label: "More", more: true, groups: [
  ["Hospital", [["Teaching Hospital", "500+ beds"], ["Clinical Training"], ["Hospital Units"]]],
  ["Research & quality", [["Research Cell"], ["QEC"], ["Policies"]]],
  ["Get in touch", [["Contact"], ["Book a visit"], ["Careers"]]]],
  strip: "<span>051 1234567</span><span>info@pmci.edu.pk</span><span>Srinagar Highway, Islamabad</span>" };
const BARS = {
  "1": NAV,
  // 5: every section on the bar, short names, no More
  "5": [NAV[0], NAV[1], NAV[2], NAV[3],
    { label: "Hospital", items: [["Teaching Hospital", "500+ beds"], ["Clinical Training"], ["Hospital Units"]] },
    { label: "Research", items: [["Research Cell"], ["Quality (QEC)"], ["Policies"]] },
    { label: "Campus", items: NAV[4].items },
    { label: "Contact", items: [["Contact PMCI"], ["Admission inquiry"], ["Book a visit"]] }],
  "6": [...NAV.slice(0, 5), MORE_RICH],
  "7": [...NAV.slice(0, 5), MORE_COLS],
  // 8: pages regrouped into five sections people think in, plus a plain Contact link; no More
  "8": [
    { label: "About", items: [["About PMCI", "Who we are"], ["Leadership", "Chairman and principal"], ["Mission & Vision"], ["Affiliations", "PMDC, HEC, SZABMU"], ["News & Events"]] },
    { label: "Study", groups: [["Programs", [["MBBS", "5 years"], ["BDS", "4 years"], ["DPT", "5 years"], ["BS Nursing", "4 years"], ["All 10 programs →"]]], ["Academics", [["Departments"], ["Faculty"], ["Medical Education"], ["Academic Calendar"], ["Library"]]]] },
    NAV[2],
    { label: "Hospital & Research", groups: [["Hospital", [["Teaching Hospital", "500+ beds"], ["Clinical Training"], ["Hospital Units"]]], ["Research", [["Research Cell"], ["Quality (QEC)"], ["Policies"]]]] },
    NAV[4],
    { label: "Contact", href: "#" }],
};
if (BARS[i]) {
  const list = BARS[i];
  if (i !== "1") document.body.classList.add("i1");
  root.innerHTML = `<div class="bar-wrap"><nav class="bar">${brand()}
    <div class="desk" style="display:flex">${triggers(list)}</div>
    <div class="right"><button class="icon-btn" aria-label="Search">${ICON.search}</button><span class="desk">${applyBtn(i === "5" ? "Apply" : "Apply now")}</span>
    <button class="icon-btn burger-btn" aria-label="Menu">${TOGGLE}</button></div>
  </nav></div>
  <div class="sheet"><div class="sheet-body">${list.map((s) => `<div class="acc-item"><button class="acc-head">${s.more ? "Hospital & more" : s.label}${ICON.chev}</button><div class="acc-body"><div>${(s.href ? [["Contact PMCI"], ["Book a visit"]] : s.rich ? s.rich.map((r) => [r[1]]) : ALL_LINKS(s)).map(([t]) => `<a href="#">${t}</a>`).join("")}</div></div></div>`).join("")}</div>
  <div class="sheet-foot">${applyBtn()}</div></div>${page}`;
  root.querySelectorAll(".acc-head").forEach((h) => h.onclick = () => {
    const it = h.parentElement, on = it.classList.contains("on");
    root.querySelectorAll(".acc-item").forEach((x) => x.classList.remove("on"));
    if (!on) it.classList.add("on");
  });
}

/* ---------- Idea 2: utility row + main row with underline tabs; audience shortcuts on phone ---------- */
if (i === "2") {
  const AUD = {
    "Future students": ["Choose a program", "Check eligibility", "Calculate merit", "Fee structure", "Book a campus visit"],
    "Parents": ["Hostels and safety", "Transport routes", "Fee structure", "Talk to admissions"],
    "Current students": ["Academic calendar", "Library", "Societies", "Exam notices"],
    "Faculty & staff": ["Careers", "Research cell", "QEC", "Policies"],
  };
  const keys = Object.keys(AUD);
  root.innerHTML = `<header class="head">
    <div class="util"><div class="util-in"><div class="who"><span>I am a:</span>${keys.map((k) => `<a href="#">${k}</a>`).join("")}</div>
      <div class="r"><a href="#">News</a><a href="#">Careers</a><a href="#">Contact</a><b>051 1234567</b></div></div></div>
    <div class="main"><nav class="main-in"><a class="brand" href="#"><img class="crest" src="${IMG.crest}" alt="PMCI"><span class="word">PMCI<span class="full">Prime Medical & Dental College</span></span></a>
      <div class="desk" style="display:flex">${triggers(NAV)}</div>
      <div class="right"><button class="icon-btn" aria-label="Search">${ICON.search}</button><span class="desk">${applyBtn()}</span>
      <button class="icon-btn burger-btn" aria-label="Menu">${TOGGLE}</button></div></nav></div>
  </header>
  <div class="sheet"><div class="sheet-body"><span class="label">I am a</span>
    <div class="pick">${keys.map((k, n) => `<button class="${n ? "" : "on"}" data-k="${k}">${k}<small>${AUD[k].length} quick links</small></button>`).join("")}</div>
    <div class="m-tasks"></div><p class="m-all">Looking for something else? <a href="#">See all pages</a></p></div>
    <div class="sheet-foot">${applyBtn()}</div></div>${page}`;
  const tasks = root.querySelector(".m-tasks");
  const show = (k) => { tasks.innerHTML = AUD[k].map((t) => `<a href="#">${t}<span>→</span></a>`).join(""); };
  show(keys[0]);
  root.querySelectorAll(".pick button").forEach((b) => b.onclick = () => {
    root.querySelectorAll(".pick button").forEach((x) => x.classList.toggle("on", x === b)); show(b.dataset.k);
  });
}

/* ---------- Idea 3: transparent bar with underline hovers; bottom dock + sheets on phones ---------- */
if (i === "3") {
  const PROGRAMS = NAV[1].groups.flatMap((g) => g[1]);
  root.innerHTML = `<header class="top"><nav class="top-in">${brand()}
    <div class="desk3" style="display:flex">${triggers(NAV)}</div>
    <div class="right desk3"><button class="icon-btn" aria-label="Search">${ICON.search}</button><a class="ghost" href="#">Book a visit</a>${applyBtn()}</div>
  </nav></header>
  <div class="scrim"></div>
  <div class="bsheet" data-s="programs"><div class="grab"></div><h3>Programs</h3><div class="list">${PROGRAMS.map(([t, d]) => `<a href="#">${t}<small>${d}</small></a>`).join("")}</div></div>
  <div class="bsheet" data-s="search"><div class="grab"></div><div class="sinline"><label class="sfield">${ICON.search}<input type="search" placeholder="Search programs, fees, hostels…" aria-label="Search the site"></label><div class="sres"></div></div></div>
  <div class="bsheet" data-s="more"><div class="grab"></div><h3>Menu</h3><div class="list">${NAV.filter((s) => s.label !== "Programs").map((s) => `<a href="#">${s.more ? "Hospital & more" : s.label}<small>${ALL_LINKS(s).length} pages</small></a>`).join("")}</div></div>
  <nav class="dock">
    <button class="on" data-s="">${ICON.home}Home</button>
    <button data-s="programs">${ICON.book}Programs</button>
    <button class="mid" data-s=""><i>→</i>Apply</button>
    <button data-s="search">${ICON.search}Search</button>
    <button data-s="more">${ICON.grid}Menu</button>
  </nav>${page}`;
  const sheets = root.querySelectorAll(".bsheet"), scrim = root.querySelector(".scrim"), dock = root.querySelectorAll(".dock button");
  const open = (k) => {
    sheets.forEach((s) => s.classList.toggle("on", s.dataset.s === k && !!k));
    scrim.classList.toggle("on", !!k);
    dock.forEach((b) => b.classList.toggle("on", (b.dataset.s || "") === (k || "") && !b.classList.contains("mid")));
  };
  dock.forEach((b) => b.onclick = () => open(b.classList.contains("on") && b.dataset.s ? "" : b.dataset.s));
  scrim.onclick = () => open("");
}

/* ---------- Idea 4: centered pill of links + small dropdowns; editorial drill-down on phone/tablet ---------- */
/* Idea 9 is idea 4's center pill with idea 8's regrouped links */
if (i === "4" || i === "9") {
  const L = i === "9" ? BARS["8"] : NAV;
  if (i === "9") document.body.classList.add("i4");
  root.innerHTML = `<header class="top"><nav class="top-in">${brand()}
    <div class="center">${triggers(L)}</div>
    <div class="right"><button class="icon-btn" aria-label="Search">${ICON.search}</button>${applyBtn()}
      <button class="menu-btn">Menu ${TOGGLE}</button></div>
  </nav></header>
  <div class="over">
    <div class="pane" data-p="root">${L.map((s, n) => s.href ? `<a class="row" href="#"><span><sup>0${n + 1}</sup>${s.label}</span>${ICON.right}</a>` : `<button class="row" data-go="${n}"><span><sup>0${n + 1}</sup>${s.more ? "Hospital & more" : s.label}</span>${ICON.right}</button>`).join("")}${applyBtn()}</div>
    ${L.filter((s) => !s.href).map((s) => [s, L.indexOf(s)]).map(([s, n]) => `<div class="pane out-right" data-p="${n}"><button class="back">${ICON.left}All sections</button><h3>${s.more ? "Hospital & more" : s.label}</h3>${ALL_LINKS(s).map(([t]) => `<a class="leaf" href="#">${t}</a>`).join("")}${applyBtn()}</div>`).join("")}
  </div>${page}`;
  const panes = root.querySelectorAll(".pane");
  const go = (p) => panes.forEach((x) => {
    x.classList.remove("out-left", "out-right");
    if (x.dataset.p !== p) x.classList.add(x.dataset.p === "root" ? "out-left" : "out-right");
  });
  root.querySelectorAll("[data-go]").forEach((b) => b.onclick = () => go(b.dataset.go));
  root.querySelectorAll(".back").forEach((b) => b.onclick = () => go("root"));
  root.querySelector(".menu-btn").onclick = () => { document.body.classList.toggle("open"); if (!document.body.classList.contains("open")) setTimeout(() => go("root"), 600); };
}

/* ---------- Shared: dropdown hover/click, burger, bar on scroll ---------- */
root.querySelectorAll(".has-dd").forEach((d) => {
  let t;
  const set = (on) => { root.querySelectorAll(".has-dd").forEach((x) => { if (x !== d || !on) x.classList.remove("on"); }); if (on) d.classList.add("on"); d.querySelector(".trig").setAttribute("aria-expanded", on); };
  d.addEventListener("mouseenter", () => { clearTimeout(t); t = setTimeout(() => set(true), 80); });
  d.addEventListener("mouseleave", () => { clearTimeout(t); t = setTimeout(() => set(false), 180); });
  d.querySelector(".trig").addEventListener("click", () => set(!d.classList.contains("on")));
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { root.querySelectorAll(".has-dd").forEach((x) => x.classList.remove("on")); document.body.classList.remove("open"); } });
root.querySelectorAll(".burger-btn").forEach((b) => b.onclick = () => document.body.classList.toggle("open"));
const topBar = root.querySelector(".top");
if (topBar) { const f = () => topBar.classList.toggle("solid", scrollY > innerHeight * 0.6); addEventListener("scroll", f, { passive: true }); f(); }

/* ---------- Search: the search icon opens a field under the bar, with popular picks and live results ---------- */
const PAGES = [...new Set(NAV.flatMap((s) => ALL_LINKS(s).map(([t]) => t)).concat(["Fee structure", "Hostel fee", "Bus routes", "Contact", "Book a visit", "Careers", "News & Events"]))];
const popular = ["MBBS", "Merit calculator", "Eligibility", "Hostels", "Fee structure", "Bus routes"];
const liveSearch = (input, res) => () => {
  const q = input.value.trim().toLowerCase();
  if (!q) { res.innerHTML = `<span class="label">Popular</span><div class="schips">${popular.map((p) => `<a href="#">${p}</a>`).join("")}</div>`; return; }
  const hits = PAGES.filter((p) => p.toLowerCase().includes(q)).slice(0, 6);
  res.innerHTML = hits.length
    ? hits.map((p) => { const k = p.toLowerCase().indexOf(q); return `<a class="shit" href="#"><em>${p.slice(0, k)}<mark>${p.slice(k, k + q.length)}</mark>${p.slice(k + q.length)}</em><span>→</span></a>`; }).join("")
    : `<p class="snone">No page called “${input.value.trim()}”. Try MBBS, hostel or merit.</p>`;
};
// Idea 3's dock sheet: the field sits in the sheet and gets focus when the sheet opens
root.querySelectorAll(".sinline").forEach((w) => {
  const input = w.querySelector("input"), render = liveSearch(input, w.querySelector(".sres"));
  render(); input.addEventListener("input", render);
  root.querySelectorAll('.dock button[data-s="search"]').forEach((b) => b.addEventListener("click", () => setTimeout(() => b.classList.contains("on") && input.focus(), 350)));
});
root.querySelectorAll('button[aria-label="Search"]').forEach((btn) => {
  const host = btn.closest(".bar-wrap, .top, .head");
  if (!host) return;
  const box = document.createElement("div");
  box.className = "sbox";
  box.innerHTML = `<label class="sfield">${ICON.search}<input type="search" placeholder="Search programs, fees…" aria-label="Search the site"><kbd>Esc</kbd></label>
    <div class="sres"></div>`;
  host.appendChild(box);
  const input = box.querySelector("input"), res = box.querySelector(".sres");
  const render = liveSearch(input, res);
  // Big screens: the field grows out of the search icon, inside the bar; results drop below it.
  const place = () => {
    const wide = matchMedia("(min-width: 1200px)").matches;
    box.classList.toggle("inline", wide);
    if (!wide) { box.style.cssText = ""; return; }
    const h = host.getBoundingClientRect(), b = btn.getBoundingClientRect();
    box.style.right = (h.right - b.left + 8) + "px";
    box.style.top = (b.top - h.top + b.height / 2 - 22) + "px";
    // Width: the free space after the last link (keeping 24px clear), between 280 and 400px.
    // If even 280px would cover links, the links fade out while search is open.
    const links = [...host.querySelectorAll(".trig, .links a, .pill a")].filter((a) => a.offsetParent && a.getBoundingClientRect().top < b.bottom && a.getBoundingClientRect().bottom > b.top);
    const end = Math.max(0, ...links.map((a) => a.getBoundingClientRect().right));
    const free = b.left - 8 - end - 24;
    const squeeze = free < 280;
    // Squeezed: the links fade out and the field takes their place, from the logo (+40px) up to 560px wide
    const brandEnd = host.querySelector(".brand").getBoundingClientRect().right;
    const w = squeeze ? Math.min(560, b.left - 8 - brandEnd - 40) : Math.min(400, free);
    box.style.setProperty("--sw", Math.round(w) + "px");
    host.dataset.squeeze = squeeze ? "1" : "";
  };
  addEventListener("resize", () => box.classList.contains("on") && place());
  const open = (on) => { if (on) place(); box.classList.toggle("on", on); btn.classList.toggle("active", on); if (on) { render(); setTimeout(() => input.focus(), 50); root.querySelectorAll(".has-dd").forEach((x) => x.classList.remove("on")); } };
  btn.addEventListener("click", (e) => { e.stopPropagation(); open(!box.classList.contains("on")); });
  input.addEventListener("input", render);
  input.addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
  document.addEventListener("click", (e) => { if (!box.contains(e.target)) open(false); });
});
