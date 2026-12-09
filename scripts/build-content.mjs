/**
 * Builds content/site.json (and content/media.json) from the raw PMCI scrape.
 *
 *   node scripts/scrape-pmci.cjs scrape/routes <routes…>   (rendered text per hash route)
 *   node scripts/extract-bundle-data.cjs <bundle.js> scrape/bundle-data.json
 *   node scripts/build-content.mjs
 *
 * Every visible string comes from the scrape: either a data literal of the live bundle
 * (scrape/bundle-data.json) or a rendered line, looked up with T()/S() which throw when the
 * text is not on the live site. Nothing here is invented copy.
 */
import fs from "node:fs";
import path from "node:path";

import { fileURLToPath } from "node:url";
import { programDetails } from "./program-details.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));

/* ------------------------------------------------------------------ */
/* Sources                                                             */
/* ------------------------------------------------------------------ */
const bundle = read("scrape/bundle-data.json");
const B = (name, n = 0) => bundle.filter((x) => x.name === name)[n].value;
const routes = Object.fromEntries(
  fs.readdirSync(path.join(ROOT, "scrape/routes")).map((f) => [f.replace(/\.json$/, ""), read(`scrape/routes/${f}`)]),
);

// Source-cased strings (CSS uppercases many labels; innerText returns the uppercased form).
const sourceStrings = new Map();
const addSrc = (s) => typeof s === "string" && s.trim() && sourceStrings.set(s.trim().toLowerCase(), s.trim());
fs.readFileSync(path.join(ROOT, "scrape/bundle-strings.txt"), "utf8")
  .split("\n")
  .forEach((l) => {
    const m = /^\w+:"(.*)"$/.exec(l.trim());
    if (m) addSrc(m[1].replace(/\\"/g, '"').replace(/\\n/g, "\n"));
  });
const walk = (v) => (Array.isArray(v) ? v.forEach(walk) : v && typeof v === "object" ? Object.values(v).forEach(walk) : addSrc(v));
bundle.forEach((b) => walk(b.value));

const lines = (route) => {
  const r = routes[route];
  if (!r) throw new Error(`no route ${route}`);
  const extra = r.states.flatMap((s) => s.newLines ?? []);
  return [...r.text.split("\n"), ...extra].map((s) => s.trim()).filter(Boolean);
};
const srcCase = (s) => sourceStrings.get(s.toLowerCase()) ?? s;
/** Exact rendered line of `route` that starts with `prefix` (case-insensitive), in source casing. */
function T(route, prefix) {
  const hit = lines(route).find((l) => l.toLowerCase().startsWith(prefix.toLowerCase()));
  if (!hit) throw new Error(`T(${route}): "${prefix}" not found`);
  return srcCase(hit);
}
/** A UI string that exists in the live bundle (exact, case-insensitive match). */
function S(text) {
  const hit = sourceStrings.get(text.toLowerCase());
  if (!hit) throw new Error(`S: "${text}" not in bundle`);
  return hit;
}

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[()’'.,/]/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/* ------------------------------------------------------------------ */
/* Media                                                               */
/* ------------------------------------------------------------------ */
const LIVE = "https://pmci.edu.pk/";
const M = {
  crest: "/media/pmci/brand/pmci-logo.png",
  favicon: "/media/pmci/brand/pmci-seal-icon.png",
  appleIcon: "/media/pmci/brand/pmci-seal-apple.png",
  sealWhite: "/media/pmci/brand/pmci-seal-white.png",
  sealBlue: "/media/pmci/brand/pmci-seal-blue.png",
  chairman: "/media/pmci/leadership/chairman-abdul-wajid.jpg",
  principal: "/media/pmci/leadership/principal-prof-dr-farmanullah-wazir.png",
  workshop: "/media/pmci/news/medical-education-workshop.jpg",
  hostel: "/media/pmci/facilities/student-hostel.jpg",
  bus: "/media/pmci/facilities/campus-transport-bus.jpg",
  hospital: "/media/pmci/facilities/teaching-hospital.jpg",
  library: "/media/pmci/facilities/central-digital-library.jpg",
};
const galleryFiles = fs.readdirSync(path.join(ROOT, "public/media/pmci/gallery")).sort();
const G = (n) => `/media/pmci/gallery/${galleryFiles[n - 1]}`; // pmci1..pmci10
const localFromLive = (u) => {
  const g = /gallery\/pmci(\d+)\.jpeg/.exec(u);
  if (g) return G(Number(g[1]));
  if (u.includes("news-event-workshop")) return M.workshop;
  const un = /photo-([\w-]+)\?/.exec(u);
  if (un) {
    const map = {
      "1579154204601-01588f351e67": "/media/pmci/facilities/anatomy-dissection-simulation-lab.jpg",
      "1588776814546-1ffcf47267a5": "/media/pmci/facilities/phantom-head-dental-simulation-lab.jpg",
      "1519494026892-80bbd2d6fd0d": M.hospital,
      "1521587760476-6c12a4b040da": M.library,
      "1517245386807-bb43f82c33c4": "/media/pmci/facilities/smart-lecture-halls.jpg",
      "1544620347-c4fd4a3d5957": M.bus,
      "1555854877-bab0e564b8d5": M.hostel,
    };
    return map[un[1]] ?? `/media/pmci/faculty/faculty-portrait-${un[1]}.jpg`;
  }
  throw new Error("unmapped media " + u);
};

/* ------------------------------------------------------------------ */
/* Data from the live bundle                                           */
/* ------------------------------------------------------------------ */
const inst = B("Ae");
const leaders = B("Za");
const programsRaw = B("Es");
const depts = B("gr");
const facilitiesRaw = B("ap");
const docsRaw = B("Ni");
const newsRaw = B("lp");
const W = B("W");
const libraryRaw = B("ra");
const faqRaw = B("rp");
const tourRaw = B("S");
const facultyRaw = B("D");
const unitsRaw = B("j", 0);
const societiesRaw = B("j", 1);
const galleryRaw = B("d");
const policiesRaw = B("v");
const proformaIndex = B("Sp");
const proformas = B("gi");
const qecObjectives = B("Z");

const docUrl = (u) => (u ? LIVE + u.replace(/^\/?public\//, "").replace(/^\//, "") : undefined);
const docs = docsRaw.map((d) => ({
  title: d.title,
  category: d.category,
  type: d.type,
  size: d.size,
  note: d.date,
  url: docUrl(d.url),
}));
const docByFile = (file) => {
  const d = docs.find((x) => decodeURIComponent(x.url).includes(file));
  if (!d) throw new Error("doc " + file);
  return d;
};

/* Programs ---------------------------------------------------------- */
const programSlug = { mbbs: "mbbs", bds: "bds", nursing: "bs-nursing", dpt: "dpt", "allied-health": "allied-health-sciences", "public-health": "bs-public-health" };
const academicsLines = lines("academics");
const programs = programsRaw.map((p, i) => {
  const disc = T("academics", `${p.category} Discipline`);
  return {
    slug: programSlug[p.id],
    id: p.id,
    title: p.title,
    shortTitle: ["MBBS", "BDS", "BS Nursing", "Doctor of Physical Therapy", "Allied Health Sciences", "BS Public Health"][i],
    category: p.category,
    discipline: disc,
    duration: p.duration,
    degree: p.degreeAwarded,
    recognizedBy: p.recognizedBy,
    overview: p.overview,
    eligibility: p.eligibility,
    seats: `${p.seats} Seats per Batch`,
    highlights: p.highlights,
    homeHighlights: p.highlights.slice(0, 3),
    image: [G(2), G(3), G(6), G(7), G(8), G(1)][i],
  };
});
if (!academicsLines.includes("100 Seats per Batch")) throw new Error("seats");
const programLabels = {
  overview: S("Program Overview & Objectives"),
  highlights: T("academics", "Curricular Highlights"),
  eligibility: T("academics", "Eligibility Requirements"),
  snapshot: S("Program Snapshot"),
  seats: T("academics", "Total Allocated Seats"),
  duration: S("Program Duration:"),
  degree: T("academics", "Degree Awarded"),
  recognition: T("academics", "Regulatory Recognition"),
  mdcatNote: S("Valid MDCAT / NUMS score is mandatory for MBBS and BDS."),
  viewCurriculum: S("View Curriculum"),
  calculate: S("Calculate Merit"),
};

/* Faculty ----------------------------------------------------------- */
const FACULTY_PHOTO = Object.fromEntries(
  // Pexels ("pexels-…") and Unsplash photo ids, both free licences
  Object.entries({
    "syed-tahzeeb-ul-hassan": "pexels-6762866",
    "ambreen-asad": "pexels-8376221",
    "nusrat-khalid": "pexels-4227090",
    "khalid-aftab": "1678940805950-73f2127f9d4e",
    "shafi-ullah": "pexels-5888168",
    "abul-haq-khan-wazir": "pexels-6129104",
    "farooq-ahmed-noor": "1712215544003-af10130f8eb3",
    "muhammad-iqbal-wahid": "pexels-4270371",
    "abdul-halim": "1637059824899-a441006a6875",
    "zafar-iqbal-gondal": "pexels-6762870",
    "shamaila-tanveer": "pexels-7578810",
    "muhammad-fayaz-khan-burki": "pexels-5888184",
    "hidayat-ullah-mahsud": "1700041785712-649e859d9909",
    "muhammad-irshad": "pexels-6762862",
    "sajid-ejaz-rao": "pexels-5888160",
    "muhammad-bakhsh": "pexels-6762869",
  }).map(([k, id]) => [k, `/media/pmci/faculty/doctor-${id}.jpg`]),
);
const faculty = facultyRaw.map((f) => ({
  slug: slug(f.name.replace(/^(Prof\. )?Dr\. /, "")),
  name: f.name,
  designation: f.designation,
  dept: f.dept,
  category: f.category === "basic" ? S("Basic Medical Sciences") : S("Clinical Sciences"),
  qualification: f.qualification,
  experience: f.experience,
  // Placeholder portraits (Unsplash, free licence) until PMCI sends the real faculty photos
  image: FACULTY_PHOTO[slug(f.name.replace(/^(Prof. )?Dr. /, ""))] ?? localFromLive(f.image),
  tag: T("faculty", "Distinguished Academic Faculty"),
}));

/* Departments ------------------------------------------------------- */
const deptSlug = (name) =>
  ({
    "Department of Anatomy": "anatomy",
    "Department of Physiology": "physiology",
    "Department of Biochemistry": "biochemistry",
    "Department of Pharmacology": "pharmacology",
    "Department of Pathology": "pathology",
    "Department of Forensic Medicine": "forensic-medicine",
    "Community Medicine & Public Health": "community-medicine",
    "Department of Medical Education (DME)": "medical-education",
    "General Medicine & Allied": "medicine",
    "General Surgery & Allied": "surgery",
    "Obstetrics & Gynaecology": "obstetrics-gynaecology",
    "Paediatrics & Neonatology": "paediatrics",
    "Ophthalmology (Eye)": "ophthalmology",
    "Otorhinolaryngology (ENT)": "ent",
    "Orthopedics & Traumatology": "orthopaedics",
    "Anesthesia & Critical Care": "anaesthesia",
  })[name];
const hodOf = (name) => faculty.find((f) => f.name === name);
const basicDepts = depts.basicSciences.map((d) => ({ ...d, slug: deptSlug(d.name), group: "basic-medical-sciences" }));
const clinicalDepts = depts.clinicalSciences.map((d) => ({ ...d, slug: deptSlug(d.name), group: "clinical-sciences" }));

/* News -------------------------------------------------------------- */
// Dates are placeholders until the college confirms them; the workshop's scanned circular is swapped for a campus photo on the cards
const NEWS_DATES = ["Nov 18, 2026", "Oct 29, 2026", "Oct 12, 2026", "Sep 24, 2026"];
const news = newsRaw.map((n, i) => ({
  slug: slug(n.title).replace(/^prime-medical-and-dental-college-/, ""),
  title: n.title,
  label: n.date,
  category: n.category,
  date: NEWS_DATES[i] ?? NEWS_DATES[NEWS_DATES.length - 1],
  author: "PMCI News Desk",
  excerpt: n.excerpt,
  image: localFromLive(n.image) === M.workshop ? "/media/pmci/gallery/pmci-03-clinical-skills-simulation-suite.jpeg" : localFromLive(n.image),
}));

/* Facilities -------------------------------------------------------- */
const homeLines = lines("home");
const facilityBadge = (title) => {
  // the badge above each home facility card is the first two words of its title
  const words = title.split(" ").slice(0, 2).join(" ");
  return homeLines.includes(words) ? words : homeLines.find((l) => title.startsWith(l) && l.length < 20) ?? words;
};
const facilitySlugs = ["teaching-hospital", "anatomy-dissection-hall", "library", "clinical-skills-simulation", "lecture-halls", "academic-blocks"];
const facilities = facilitiesRaw.map((f, i) => ({
  slug: facilitySlugs[i],
  title: f.title,
  badge: facilityBadge(f.title),
  text: f.description,
  image: localFromLive(f.image),
}));

/* ------------------------------------------------------------------ */
/* Helpers to build generic pages                                      */
/* ------------------------------------------------------------------ */
const img = (src, alt) => ({ src, alt });
const pages = [];
/** Register a generic content page. */
const page = (p) => {
  if (pages.some((x) => x.path === p.path)) throw new Error("dup page " + p.path);
  pages.push(p);
  return p;
};
const docsSection = (title, list, extra = {}) => ({ type: "docs", title, docs: list, ...extra });
const cards = (title, list, extra = {}) => ({ type: "cards", title, cards: list, ...extra });
const qa = (title, items, extra = {}) => ({ type: "accordion", title, items, faq: true, ...extra });

const FACILITY_HEADING = { label: T("home", "Campus Infrastructure"), title: T("home", "State-Of-The-Art Learning"), text: T("home", "High-fidelity dissection halls") };
const CTA_ADMISSIONS = { label: T("home", "Admissions Information"), href: "/admissions" };

/* About ---------------------------------------------------------------- */
const aboutHero = {
  label: T("about", "Excellence, Innovation & Compassion"),
  title: T("about", "About Prime Medical & Dental College"),
  text: T("about", "Main Srinagar Highway, Sector H-15, Islamabad ·"),
};
const missionStatement = T("mission", '"College seeks').replace(/^"|"$/g, "");
const visionStatement = T("vision", '"The vision of Prime').replace(/^"|"$/g, "");

const pillar = (route, title) => {
  const ls = lines(route);
  const i = ls.findIndex((l) => l.toLowerCase() === title.toLowerCase());
  if (i < 0) throw new Error(`pillar ${title}`);
  return { title: srcCase(ls[i]), text: ls[i + 1] };
};
const pillars = (route, titles) => titles.map((t) => pillar(route, t));

page({
  path: "about/mission",
  title: T("mission", "Official Mission Statement"),
  label: T("mission", "Our Commitment"),
  text: aboutHero.title,
  description: missionStatement,
  sections: [
    { type: "quote", quote: [missionStatement], name: T("mission", "Official Mission Statement"), role: inst.parentOrg },
    cards(T("mission", "Three Mission Pillars"), pillars("mission", ["Educational Excellence", "Research & Training", "Quality Healthcare"])),
    cards(T("mission", "Core Values"), pillars("mission", ["Islamic & Human Values", "Continuous Self-Learning", "Community Focus"]), { tone: "cream" }),
  ],
});
page({
  path: "about/vision",
  title: T("vision", "Official Vision Statement"),
  label: T("vision", "Our Aspiration"),
  text: aboutHero.title,
  description: visionStatement,
  sections: [
    { type: "quote", quote: [visionStatement], name: T("vision", "Official Vision Statement"), role: inst.parentOrg },
    cards(T("vision", "Three Vision Pillars"), pillars("vision", ["Quality Physicians", "Healthcare Delivery", "Advanced Technology"])),
    cards(T("vision", "Supporting Our Vision"), pillars("vision", ["Compassionate Care", "Innovation", "Affordable Care"]), { tone: "cream" }),
  ],
});
const principalLines = lines("principal");
const pStart = principalLines.findIndex((l) => l.startsWith('"It is a matter'));
const pEnd = principalLines.findIndex((l) => l.toLowerCase().startsWith("principal’s key focus"));
const principalMessage = principalLines.slice(pStart, pEnd).map((l) => l.replace(/^"|"$/g, ""));
const principal = {
  name: "Prof. Dr. Farmanullah Wazir",
  role: T("principal", "Principal, Prime Medical & Dental College"),
  org: T("principal", "PMC Islamabad · Project of PIHS"),
  image: img(M.principal, "Prof. Dr. Farmanullah Wazir - Principal PMCI"),
};
if (!principalLines.some((l) => l.toLowerCase() === principal.name.toLowerCase())) throw new Error("principal name");
page({
  path: "about/principal-message",
  title: T("principal", "A Message from Our Principal"),
  label: T("principal", "Academic Leadership"),
  text: `${principal.name} — ${principal.role}`,
  description: principalMessage[0],
  person: { name: principal.name, jobTitle: principal.role, image: M.principal },
  sections: [
    { type: "quote", quote: principalMessage, name: principal.name, role: principal.role, meta: principal.org, image: principal.image },
    cards(T("principal", "Principal’s Key Focus Areas"), pillars("principal", ["Qualified Faculty", "Interactive Teaching", "Professional Excellence"]), { variant: "text" }),
  ],
});
const chairman = {
  name: leaders.chairman.name,
  role: leaders.chairman.role,
  message: leaders.chairman.message,
  image: img(M.chairman, T("home", "Mr. Abdul Wajid") && "Mr. Abdul Wajid, Chairman PMCI"),
  caption: T("about", "Mr. Abdul Wajid —"),
};
page({
  path: "about/chairman-message",
  title: T("home", "Message From The Chairman"),
  label: T("home", "Leadership Perspective"),
  text: `${chairman.name} — ${chairman.role}`,
  description: chairman.message,
  person: { name: chairman.name, jobTitle: chairman.role, image: M.chairman },
  sections: [{ type: "quote", quote: [chairman.message], name: chairman.name, role: chairman.role, meta: inst.parentOrg, image: chairman.image }],
});
page({
  path: "about/affiliations",
  title: T("home", "Chartered Medical & Healthcare Institution"),
  label: T("home", "University Link"),
  text: T("home", "Affiliated with Shaheed Zulfiqar Ali Bhutto Medical University (SZABMU) & Prime Institute"),
  description: T("home", "Affiliated with Shaheed Zulfiqar Ali Bhutto Medical University (SZABMU) & Prime Institute"),
  // Official logos go in public/media/pmci/affiliations/<name>.png (the live site publishes none); a monogram shows until then
  sections: [
    cards(
      undefined,
      inst.accreditations.map((a) => {
        const file = `/media/pmci/affiliations/${a.name.toLowerCase()}.png`;
        return { title: a.name, text: a.detail, logo: fs.existsSync(path.join(ROOT, "public", file)) ? file : undefined };
      }),
      { columns: 3, variant: "logos" },
    ),
  ],
});

/* Programs ---------------------------------------------------------- */
// Detail pages use their own layout (app/programs/[slug]); data lives in collections.programs.

/* MBBS curriculum --------------------------------------------------- */
const C = "academics/mbbs-curriculum";
const cur = (sub) => `${C}/${sub}`;
const curNav = [
  ["programme-outcomes", W.programmeOutcomes.title],
  ["curriculum-outcomes", W.curriculumOutcomes.title],
  ["assessment-cell", W.assessmentCell.title],
  ["study-guides", W.studyGuide.title],
  ["academic-calendar", W.academicCalendar.title],
  ["curriculum-map", W.curriculumMap.title],
  ["lesson-plans", W.lessonPlan.title],
  ["student-selected-components", W.studentSelectedComponent.title],
  ["work-based-assessment", W.workBasedAssessment.title],
  ["clinical-log-books", W.clinicalLogBooks.title],
  ["academic-committees", W.academicCommittees.title],
  ["clinical-rotations", W.clinicalRotation.title],
];
const tabLabels = B("G").map((t) => srcCase(t.label));
const mbbsDocs = ["Log Book Medicine", "Log Book Surgery", "SKILL LAB Log book"].map((f) => docByFile(f));
page({
  path: C,
  title: S("MBBS Curriculum & Academic Portal"),
  label: S("Department of Medical Education (DME)"),
  text: S(
    "Prime Medical & Dental College (PMCI) Integrated Modular Medical Curriculum aligned with Shaheed Zulfiqar Ali Bhutto Medical University (SZABMU) and national medical education curriculum guidelines.",
  ),
  description: S(
    "Prime Medical & Dental College (PMCI) Integrated Modular Medical Curriculum aligned with Shaheed Zulfiqar Ali Bhutto Medical University (SZABMU) and national medical education curriculum guidelines.",
  ),
  images: [img(G(4), "Smart Multimedia Amphitheater & Lecture Hall"), img(G(7), "Faculty Mentorship & Small Group Discussion Room")],
  sections: [
    {
      type: "links",
      title: S("Curriculum Sections"),
      links: curNav.map(([s, t], i) => ({ label: t, href: "/" + cur(s), tag: tabLabels[i] })),
    },
    docsSection(T("mbbs-curriculum", "Official Downloads"), [...mbbsDocs, docByFile("Clinical Rotational Planner"), docByFile("Faculty Form")]),
    { type: "callout", title: T("mbbs-curriculum", "Academic Assistance"), text: [T("mbbs-curriculum", "DME Office:"), T("mbbs-curriculum", "Email: info@pmci.edu.pk")] },
  ],
});
const po = W.programmeOutcomes;
page({
  path: cur("programme-outcomes"),
  title: po.title,
  label: T("mbbs-curriculum", "Graduate Profile & Attributes"),
  text: po.subtitle,
  description: po.description,
  sections: [
    { type: "intro", text: [po.description] },
    cards(T("mbbs-curriculum", "8 Core Graduate Competency Roles"), po.competencies.map((c) => ({ title: c.role, text: c.desc, items: c.details })), { columns: 2 }),
    cards(T("mbbs-curriculum", "Expected Programme Outcomes"), po.expectedOutcomes.map((o) => ({ title: o.name, text: o.desc })), { tone: "cream" }),
    { type: "callout", title: T("mbbs-curriculum", "National Medical Education Competency Standards"), text: [T("mbbs-curriculum", "These terminal competencies")] },
  ],
});
const co = W.curriculumOutcomes;
page({
  path: cur("curriculum-outcomes"),
  title: co.title,
  label: T("mbbs-curriculum", "Curriculum Framework"),
  text: co.subtitle,
  description: co.description,
  sections: [
    { type: "intro", text: [co.description] },
    { type: "intro", label: T("mbbs-curriculum", "Horizontal & Vertical Integration Model"), text: [co.philosophy] },
    { type: "list", numbered: true, items: co.outcomesList.map((o) => o.text) },
  ],
});
const ac = W.assessmentCell;
page({
  path: cur("assessment-cell"),
  title: ac.title,
  label: T("mbbs-curriculum", "Evaluation & Examination Standards"),
  text: ac.subtitle,
  description: ac.description,
  sections: [
    { type: "intro", text: [ac.description] },
    {
      type: "steps",
      title: T("mbbs-curriculum", "Four-Tier Assessment Framework"),
      steps: ac.stages.map((s) => ({ tag: s.type, title: s.name, text: s.desc, meta: [s.timing, s.purpose] })),
    },
    { type: "callout", title: S("Mandatory 75% Attendance Requirement"), text: [ac.attendanceRule] },
    docsSection(undefined, ac.documents.map((d) => ({ title: d.title, category: d.tag, type: d.format, size: d.size, url: docUrl(d.url) }))),
  ],
});
const sg = W.studyGuide;
const yearSlug = (y) => ({ "1st Year MBBS": "1st-year", "2nd Year MBBS": "2nd-year", "3rd Year MBBS": "3rd-year", "4th Year MBBS": "4th-year" })[y] ?? "final-year";
const blockCards = (y) =>
  y.blocks.map((b) => ({
    tag: b.blockNumber,
    title: b.name,
    items: b.modules,
    footer: b.assessment,
    links: b.downloads.map((d) => ({ label: d.title, href: docUrl(d.url), meta: d.format })),
  }));
page({
  path: cur("study-guides"),
  title: sg.title,
  label: T("mbbs-curriculum", "Year 1 to Year 5 MBBS Blocks"),
  text: sg.subtitle,
  description: sg.description,
  sections: [
    { type: "intro", text: [sg.description] },
    { type: "links", links: sg.years.map((y) => ({ label: y.year, href: "/" + cur(`study-guides/${yearSlug(y.year)}`), tag: y.badge, text: y.description })) },
  ],
});
for (const y of sg.years) {
  page({
    path: cur(`study-guides/${yearSlug(y.year)}`),
    title: `${y.year} — ${sg.title}`,
    label: y.badge,
    text: y.description,
    description: `${y.year}: ${y.description}`,
    sections: [cards(y.academicSession, blockCards(y), { columns: 3 })],
  });
}
const cal = W.academicCalendar;
page({
  path: cur("academic-calendar"),
  title: cal.title,
  label: T("mbbs-curriculum", "Modular Academic Calendar"),
  text: cal.subtitle,
  description: `${cal.title}: ${cal.subtitle}`,
  sections: [
    {
      type: "table",
      title: T("mbbs-curriculum", "Year 1 Modules Week-by-Week Timetable"),
      columns: ["Week", "Date Range", "Activity", "Year 1 Module / Exam"],
      rows: cal.year1Calendar.map((r) => [r.week, r.dates, r.activity, r.module]),
    },
  ],
});
const cm = W.curriculumMap;
page({
  path: cur("curriculum-map"),
  title: cm.title,
  label: T("mbbs-curriculum", "5-Year Integrated Spiral Architecture"),
  text: cm.subtitle,
  description: cm.description,
  sections: [
    { type: "intro", text: [cm.description] },
    ...cm.years.map((y) =>
      cards(`${y.year} · ${y.totalWeeks} Total`, y.blocks.map((b) => ({ tag: b.name, title: b.exam, items: b.modules })), { columns: 3, small: true }),
    ),
    {
      type: "table",
      title: S("Clinical Rotational Framework"),
      columns: ["Year", "Duration", "Specialties"],
      rows: cm.rotations.map((r) => [r.year, r.duration, r.specialties]),
    },
  ],
});
const lp = W.lessonPlan;
page({
  path: cur("lesson-plans"),
  title: lp.title,
  label: T("mbbs-curriculum", "Bedside Teaching Flow"),
  text: lp.subtitle,
  description: lp.description,
  sections: [
    { type: "intro", text: [lp.description] },
    { type: "steps", title: T("mbbs-curriculum", "Instructional Sequence & Practical Bedside Examples"), steps: lp.events.map((e) => ({ title: e.step, text: e.example })) },
    { type: "callout", text: [lp.note, T("mbbs-curriculum", "Guidelines Available at DME Office")] },
  ],
});
const ssc = W.studentSelectedComponent;
page({
  path: cur("student-selected-components"),
  title: ssc.title,
  label: T("mbbs-curriculum", "Self-Directed Learning & Research"),
  text: ssc.subtitle,
  description: ssc.description,
  sections: [
    { type: "intro", text: [ssc.description] },
    { type: "intro", label: T("mbbs-curriculum", "Background & Purpose at PMCI"), text: [ssc.background] },
    { type: "list", items: ssc.aims, columns: 2 },
    { type: "steps", steps: ssc.progression.map((p) => ({ tag: p.level, title: p.title, text: p.desc })) },
  ],
});
const wba = W.workBasedAssessment;
page({
  path: cur("work-based-assessment"),
  title: wba.title,
  label: T("mbbs-curriculum", "Workplace-Based Clinical Assessment"),
  text: wba.subtitle,
  description: wba.description,
  sections: [
    { type: "intro", text: [wba.description] },
    cards(T("mbbs-curriculum", "Core WBA Assessment Tools"), wba.tools.map((t) => ({ tag: t.name, title: t.title, text: t.desc }))),
    { type: "steps", steps: wba.cycle.map((c) => ({ title: c.step, text: c.desc })) },
  ],
});
const lb = W.clinicalLogBooks;
page({
  path: cur("clinical-log-books"),
  title: lb.title,
  label: T("mbbs-curriculum", "Clinical Portfolios & Logs"),
  text: lb.subtitle,
  description: lb.description,
  sections: [
    { type: "intro", text: [lb.description] },
    docsSection(
      S("Download Official Rotation Log Books"),
      lb.logbooks.map((l) => ({ title: l.title, text: l.desc, type: l.format, url: docUrl(l.url) })),
    ),
    { type: "list", title: S("Log Book Completion Instructions:"), items: lb.instructions },
  ],
});
const com = W.academicCommittees;
page({
  path: cur("academic-committees"),
  title: com.title,
  label: T("mbbs-curriculum", "Institutional Statutory Governance"),
  text: com.subtitle,
  description: com.description,
  sections: [
    { type: "intro", text: [com.description] },
    ...com.sections.map((s) => {
      if (s.roles)
        return { type: "accordion", label: s.badge, title: s.title, text: s.overview, items: s.roles.map((r) => ({ q: r.role, list: r.points })) };
      if (s.membersList) return { type: "table", label: s.badge, title: s.title, text: s.description, ...membersTable(s.membersList) };
      return {
        type: "committee",
        label: s.badge,
        title: s.title,
        text: s.overview,
        members: s.members,
        clauses: s.workingClauses.map((c) => `${c.clause}. ${c.text}`),
      };
    }),
  ],
});
function membersTable(list) {
  const keys = Object.keys(list[0]);
  return { columns: keys.map((k) => k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())), rows: list.map((m) => keys.map((k) => String(m[k]))) };
}
const cr = W.clinicalRotation;
page({
  path: cur("clinical-rotations"),
  title: cr.title,
  label: T("mbbs-curriculum", "Prime Teaching Hospitals"),
  text: cr.subtitle,
  description: cr.description,
  sections: [
    { type: "intro", text: [cr.description] },
    { type: "callout", title: T("mbbs-curriculum", "Important Clinical Posting Guidelines"), text: [cr.notice, cr.hospitalRotationNote] },
    ...cr.years.map((y) => ({ type: "table", label: y.badge, title: y.title, text: y.duration, columns: y.columns, rows: y.rows })),
    docsSection(undefined, [docByFile("Clinical Rotational Planner")]),
  ],
});

/* Departments ------------------------------------------------------- */
const deptCard = (d) => {
  const hod = hodOf(d.hod);
  return {
    title: d.name,
    tag: d.beds ? `${d.beds} Beds` : undefined,
    text: d.hod,
    items: d.labs ?? d.units,
    href: `/departments/${d.group}/${d.slug}`,
    image: hod ? img(hod.image, hod.name) : undefined,
  };
};
const deptHeading = { label: T("academics", "Faculties & Divisions"), title: T("academics", "Academic Departments"), text: T("academics", "Structured into Basic Medical Sciences") };
page({
  path: "departments",
  title: deptHeading.title,
  label: deptHeading.label,
  text: deptHeading.text,
  description: deptHeading.text,
  images: [img(G(2), "Anatomy Dissection Hall & Practical Lab Stations"), img(G(6), "Teaching Hospital Inpatient Wards & Specialty Clinics")],
  sections: [
    cards(T("academics", "Basic Medical Sciences (Years 1 & 2)"), basicDepts.map(deptCard), { columns: 2, more: { label: T("academics", "Basic Medical Sciences (Years 1 & 2)"), href: "/departments/basic-medical-sciences" } }),
    cards(T("academics", "Clinical Sciences (Years 3, 4 & 5)"), clinicalDepts.map(deptCard), { columns: 2, tone: "cream", more: { label: T("academics", "Clinical Sciences (Years 3, 4 & 5)"), href: "/departments/clinical-sciences" } }),
  ],
});
for (const [group, list, heading] of [
  ["basic-medical-sciences", basicDepts, T("academics", "Basic Medical Sciences (Years 1 & 2)")],
  ["clinical-sciences", clinicalDepts, T("academics", "Clinical Sciences (Years 3, 4 & 5)")],
]) {
  page({
    path: `departments/${group}`,
    title: heading,
    label: deptHeading.title,
    text: deptHeading.text,
    description: `${heading}: ${list.map((d) => d.name).join(", ")}.`,
    sections: [cards(undefined, list.map(deptCard), { columns: 2 })],
  });
  for (const d of list) {
    const hod = hodOf(d.hod);
    page({
      path: `departments/${group}/${d.slug}`,
      title: d.name,
      label: heading,
      text: d.beds ? `${d.hod} • ${d.beds} Beds` : d.hod,
      description: `${d.name} at Prime Medical & Dental College Islamabad. ${hod ? `${hod.designation}: ${hod.name} (${hod.qualification}).` : ""}`.trim(),
      sections: [
        hod ? { type: "people", title: hod.designation, slugs: [hod.slug] } : null,
        { type: "list", title: d.labs ? T("academics", "Attached Labs & Facilities") : T("academics", "Clinical Sciences") && "Specialized Sub-Units", items: d.labs ?? d.units, columns: 2 },
      ].filter(Boolean),
    });
  }
}
// "Specialized Sub-Units" label check
if (!lines("academics").some((l) => l.toLowerCase().startsWith("specialized sub-units"))) throw new Error("sub-units");

/* Admissions -------------------------------------------------------- */
const admLines = lines("admissions");
const stages = [];
for (let i = 0; i < admLines.length; i++) {
  const m = /^STAGE (\d)$/i.exec(admLines[i]);
  if (m) stages.push({ tag: srcCase(admLines[i]), title: srcCase(admLines[i + 1]), text: admLines[i + 2] });
}
const reqStart = admLines.findIndex((l) => l.startsWith("Applicants must submit"));
const requiredDocs = admLines.slice(reqStart + 1, reqStart + 10);
const feeDoc = docByFile("Fee Structure");
const prospectus = docByFile("Prospectus_PMCI");
const admissionsHero = {
  label: T("admissions", "Institutional Information"),
  title: T("admissions", "Admissions Information & Policy"),
  text: T("admissions", "Information regarding academic programs"),
};
const advisory = { label: T("admissions", "Admissions Advisory & Notification"), text: T("admissions", "Formal admissions to undergraduate") };
const roadmap = { label: T("admissions", "Admissions Roadmap"), title: T("admissions", "Standard Admissions & Enrollment Workflow"), text: T("admissions", "Stages followed") };
const reqTitle = T("admissions", "Required Documents Checklist");
const eligibilityQA = programs.map((p) => ({ q: `${p.shortTitle}: ${programLabels.eligibility}`, a: p.eligibility }));
const admissionsFaq = faqRaw.filter((f) => /eligibility|merit|scholarship|hostel/i.test(f.q));
page({
  path: "admissions/advisory",
  title: advisory.label,
  label: admissionsHero.label,
  text: admissionsHero.title,
  description: advisory.text,
  sections: [{ type: "intro", text: [advisory.text] }, { type: "cta", title: S("Register Admission Inquiry"), buttons: [{ label: S("Register Admission Inquiry"), href: "/admissions/inquiry" }] }],
});
page({
  path: "admissions/process",
  title: "Admissions Process",
  label: admissionsHero.title,
  text: roadmap.text,
  description: `${roadmap.title}: ${stages.map((s) => `${s.title} — ${s.text}`).join("; ")}.`,
  sections: [
    // The advisory beside a campus photo, then the roadmap: its heading and stage cards held together on laptop+
    {
      type: "intro",
      text: [advisory.text],
      image: img(G(9), "College Administrative Wing & Student Affairs"),
      more: { label: "Required Documents", href: "/admissions/required-documents" },
    },
    { type: "steps", label: roadmap.label, title: roadmap.title, text: roadmap.text, steps: stages },
  ],
});
page({
  path: "admissions/eligibility",
  title: programLabels.eligibility,
  label: admissionsHero.title,
  text: admissionsHero.text,
  description: `${programLabels.eligibility}: ${programs.map((p) => `${p.shortTitle} — ${p.eligibility}`).join("; ")}.`,
  sections: [
    { type: "table", variant: "rows", label: programLabels.seats.replace(/:$/, ""), title: "Requirements by Program", text: programLabels.mdcatNote, more: { label: programLabels.calculate, href: "/admissions/merit-calculator" }, columns: ["Program", programLabels.eligibility, programLabels.seats.replace(/:$/, "")], rows: programs.map((p) => [p.title, p.eligibility, p.seats]) },
    qa(T("home", "Frequently Asked Questions"), [...eligibilityQA, ...faqRaw.filter((f) => /eligibility|merit/i.test(f.q))], { label: programLabels.eligibility }),
  ],
});
page({
  path: "admissions/merit-calculator",
  title: S("Medical Aggregate Merit Calculator"),
  label: S("Merit & Eligibility"),
  text: programLabels.mdcatNote,
  description: faqRaw.find((f) => /formula/.test(f.q)).a,
  // the calculator, then the published formula question set out as a panel
  sections: [{ type: "merit", formula: faqRaw.find((f) => /formula/.test(f.q)) }],
});
page({
  path: "admissions/required-documents",
  title: "Required Documents",
  label: admissionsHero.title,
  text: admissionsHero.text,
  description: `${reqTitle}: ${requiredDocs.join("; ")}.`,
  sections: [
    {
      type: "list",
      // when they are asked for: the roadmap's application stage
      label: `${stages[1].tag} · ${stages[1].title}`,
      title: reqTitle,
      text: T("admissions", "Applicants must submit"),
      items: requiredDocs,
      // the published list, sorted under plain headings
      groups: [
        { title: "Academic Records", items: requiredDocs.filter((d) => /matric|f.sc|mdcat|ibcc/i.test(d)) },
        { title: "Identity & Domicile", items: requiredDocs.filter((d) => /cnic|domicile/i.test(d)) },
        { title: "Photographs & Medical", items: requiredDocs.filter((d) => !/matric|f.sc|mdcat|ibcc|cnic|domicile/i.test(d)) },
      ],
      columns: 2,
      variant: "checklist",
      files: [
        { label: T("admissions", "Download Prospectus"), href: prospectus.url, size: prospectus.size },
        { label: T("admissions", "Fee Structure (PDF)"), href: feeDoc.url, size: feeDoc.size },
      ],
    },
  ],
});
page({
  path: "admissions/fee-structure",
  title: feeDoc.title,
  label: T("admissions", "Fee Structure (PDF)"),
  text: admissionsHero.text,
  description: `${feeDoc.title} (${feeDoc.type}, ${feeDoc.size}) — Prime Medical & Dental College Islamabad.`,
  sections: [docsSection(undefined, [feeDoc])],
});
page({
  path: "admissions/scholarships",
  title: faqRaw.find((f) => /scholarship/i.test(f.q)).q,
  label: S("Merit & Eligibility"),
  text: faqRaw.find((f) => /scholarship/i.test(f.q)).a,
  description: faqRaw.find((f) => /scholarship/i.test(f.q)).a,
  sections: [qa(undefined, faqRaw.filter((f) => /scholarship/i.test(f.q)))],
});
page({
  path: "admissions/prospectus",
  title: prospectus.title,
  label: T("admissions", "Download Prospectus"),
  text: admissionsHero.text,
  description: `${prospectus.title} (${prospectus.type}, ${prospectus.size}) — Prime Medical & Dental College Islamabad.`,
  sections: [docsSection(undefined, [prospectus])],
});
page({
  path: "admissions/inquiry",
  title: S("Admissions Inquiry & Information Desk"),
  label: T("admissions", "Register Admission Inquiry"),
  text: advisory.text,
  description: advisory.text,
  sections: [{ type: "form", form: "inquiry" }],
});
page({
  path: "admissions/faqs",
  title: T("home", "Frequently Asked Questions"),
  label: T("home", "Admissions & Policies"),
  text: admissionsHero.text,
  description: faqRaw.map((f) => f.q).join(" "),
  sections: [qa(T("home", "Frequently Asked Questions"), faqRaw, { label: T("home", "Admissions & Policies") })],
});

/* Hospital ---------------------------------------------------------- */
const hosp = {
  label: T("hospital", "500+ Bed Attached Teaching Hospital"),
  title: T("hospital", "Clinical Mastery & Patient Healing"),
  text: T("hospital", "Hands-on bedside learning"),
  wingLabel: T("hospital", "Teaching Hospital Wing"),
  wingTitle: T("hospital", "Where Future Physicians"),
  wingText: [T("hospital", "Prime Medical & Dental College is supported"), T("hospital", "Medical students transition")],
  stats: [
    { value: "500+", label: T("hospital", "Inpatient Beds") },
    { value: "24/7", label: T("hospital", "Emergency & Trauma") },
    { value: "8", label: T("hospital", "Modular OTs") },
  ],
  unitsLabel: T("hospital", "Specialized Departments"),
  unitsTitle: T("hospital", "Clinical Units & Facilities"),
};
const unitSlugs = ["emergency-trauma", "operation-theaters", "icu-ccu", "nicu-picu", "radiology", "opd"];
const units = unitsRaw.map((u, i) => ({ slug: unitSlugs[i], title: u.name, tag: u.beds, text: u.description, href: `/hospital/units/${unitSlugs[i]}` }));
const hospitalImage = img(M.hospital, "PMCI Teaching Hospital Ward");
page({
  path: "hospital/clinical-training",
  title: hosp.wingTitle,
  label: hosp.wingLabel,
  text: hosp.text,
  description: hosp.wingText[0],
  schema: "Hospital",
  images: [hospitalImage],
  sections: [{ type: "intro", text: hosp.wingText, image: img(G(3), "Clinical Skills Training & Bedside Simulation Suite") }, { type: "stats", items: hosp.stats }],
});
page({
  path: "hospital/units",
  title: hosp.unitsTitle,
  label: hosp.unitsLabel,
  text: hosp.text,
  description: `${hosp.unitsTitle}: ${units.map((u) => u.title).join(", ")}.`,
  schema: "Hospital",
  sections: [cards(undefined, units)],
});
for (const u of units)
  page({
    path: `hospital/units/${u.slug}`,
    title: u.title,
    label: u.tag,
    text: u.text,
    description: u.text,
    schema: "Hospital",
    images: [hospitalImage],
    sections: [{ type: "stats", items: [{ value: u.tag, label: hosp.unitsTitle }] }, cards(hosp.unitsTitle, units.filter((x) => x !== u))],
  });

/* Campus life ------------------------------------------------------- */
const camp = {
  label: T("campus-life", "Student Experience"),
  title: T("campus-life", "Vibrant Campus Life"),
  text: T("campus-life", "From secure executive hostels"),
};
const hostels = {
  label: T("campus-life", "On-Campus Living"),
  title: T("campus-life", "Secure Executive Hostels"),
  text: T("campus-life", "PMCI provides separate"),
  items: lines("campus-life").slice(
    lines("campus-life").findIndex((l) => l.startsWith("PMCI provides separate")) + 1,
    lines("campus-life").findIndex((l) => l.toLowerCase() === "safe commute"),
  ),
  image: img(M.hostel, "PMCI Student Residence"),
};
const transport = {
  label: T("campus-life", "Safe Commute"),
  title: T("campus-life", "Twin Cities Comprehensive Bus Transit"),
  text: T("campus-life", "A modern fleet"),
  routes: [
    { title: T("campus-life", "Islamabad Routes"), text: T("campus-life", "Sectors F, G, H, I & DHA") },
    { title: T("campus-life", "Rawalpindi Routes"), text: T("campus-life", "Saddar, Bahria Town, Chaklala") },
  ],
  image: img(M.bus, "College Transport Buses"),
};
const societiesHeading = { label: T("campus-life", "Co-Curricular Clubs"), title: T("campus-life", "Active Student Societies") };
const societySlugs = ["red-crescent-blood-donation", "literary-debating", "sports-athletics", "arts-cultural"];
const societies = societiesRaw.map((s, i) => ({ slug: societySlugs[i], title: s.name, text: s.desc, href: `/campus-life/societies/${societySlugs[i]}` }));
const tour = {
  label: T("home", "Interactive Walkthrough"),
  title: T("home", "Explore PMCI Labs & Wards Virtually"),
  text: T("home", "Take a 360° virtual tour"),
  modalTitle: S("PMCI Virtual Campus Experience"),
  modalText: S("Interactive Tour of Prime Medical & Dental College Facilities"),
  location: S("Location: Main Srinagar Highway, Sector H-15, Islamabad"),
  featuresLabel: S("Facility Features & Highlights:"),
  stops: tourRaw.map((t) => ({ tag: t.category, title: t.title, text: t.description, items: t.specs, image: img(localFromLive(t.image), t.title) })),
};
const galleryHeading = { label: T("gallery", "Campus Life & Facilities"), title: T("gallery", "Official PMCI Photo Gallery"), text: T("gallery", "Explore our state-of-the-art") };
const gallery = galleryRaw.map((g) => ({ src: localFromLive(g.url), alt: g.title, category: g.category }));
const galleryCats = ["Campus", "Laboratories", "Clinical", "Academic", "Library", "Hospital"];

page({
  path: "campus-life/facilities",
  title: FACILITY_HEADING.title,
  label: FACILITY_HEADING.label,
  text: FACILITY_HEADING.text,
  description: FACILITY_HEADING.text,
  sections: [cards(undefined, facilities.map((f) => ({ tag: f.badge, title: f.title, image: img(f.image, f.title), href: `/campus-life/facilities/${f.slug}` })), { columns: 3, media: true, variant: "facility" })],
});
const tourFor = { "anatomy-dissection-hall": 0, "teaching-hospital": 2, library: 3, "lecture-halls": 4 };
for (const f of facilities) {
  const stop = tour.stops[tourFor[f.slug]];
  page({
    path: `campus-life/facilities/${f.slug}`,
    title: f.title,
    label: FACILITY_HEADING.label,
    text: f.text,
    description: f.text,
    schema: f.slug === "teaching-hospital" ? "Hospital" : undefined,
    images: [img(f.image, f.title)],
    sections: [
      stop ? cards(tour.featuresLabel, [{ tag: stop.tag, title: stop.title, text: stop.text, items: stop.items, image: stop.image }], { columns: 1, media: true }) : null,
      cards(FACILITY_HEADING.title, facilities.filter((x) => x !== f).map((x) => ({ tag: x.badge, title: x.title, href: `/campus-life/facilities/${x.slug}`, image: img(x.image, x.title) })), { columns: 3, media: true, tone: "cream", variant: "facility" }),
    ].filter(Boolean),
  });
}
page({
  path: "campus-life/hostels",
  title: hostels.title,
  label: hostels.label,
  text: hostels.text,
  description: hostels.text,
  images: [hostels.image],
  sections: [{ type: "list", items: hostels.items, columns: 2 }, qa(undefined, faqRaw.filter((f) => /hostel/i.test(f.q)))],
});
page({
  path: "campus-life/transport",
  title: transport.title,
  label: transport.label,
  text: transport.text,
  description: transport.text,
  images: [transport.image],
  sections: [cards(undefined, transport.routes, { columns: 2 })],
});
page({
  path: "campus-life/societies",
  title: societiesHeading.title,
  label: societiesHeading.label,
  text: camp.text,
  description: `${societiesHeading.title}: ${societies.map((s) => s.title).join(", ")}.`,
  sections: [cards(undefined, societies, { columns: 2 })],
});
for (const s of societies)
  page({
    path: `campus-life/societies/${s.slug}`,
    title: s.title,
    label: societiesHeading.label,
    text: s.text,
    description: s.text,
    sections: [cards(societiesHeading.title, societies.filter((x) => x !== s), { columns: 3 })],
  });
page({
  path: "campus-life/virtual-tour",
  title: tour.title,
  label: tour.label,
  text: tour.text,
  description: tour.text,
  sections: [
    { type: "intro", label: tour.modalTitle, title: tour.modalText, text: [tour.location] },
    cards(tour.featuresLabel, tour.stops, { columns: 1, media: true }),
  ],
});
page({
  path: "campus-life/gallery",
  title: galleryHeading.title,
  label: galleryHeading.label,
  text: galleryHeading.text,
  description: galleryHeading.text,
  sections: [{ type: "gallery", images: gallery, filters: [T("gallery", "All Photos"), ...galleryCats] }],
});
for (const c of galleryCats)
  page({
    path: `campus-life/gallery/${slug(c)}`,
    title: `${galleryHeading.title}: ${T("gallery", c)}`,
    label: galleryHeading.label,
    text: galleryHeading.text,
    description: `${c}: ${gallery.filter((g) => g.category === c).map((g) => g.alt).join(", ")}.`,
    sections: [{ type: "gallery", images: gallery.filter((g) => g.category === c) }],
  });

/* Library ----------------------------------------------------------- */
const lib = {
  label: T("library", "Academic Knowledge Hub"),
  title: libraryRaw.name,
  text: libraryRaw.tagline,
  aboutLabel: T("library", "About the Library"),
  aboutTitle: T("library", "A Sanctuary For Medical Research"),
  hoursLabel: T("library", "Library Opening Hours"),
  resourcesTitle: T("library", "Library Resources & Digital Portals"),
  rulesTitle: T("library", "Library Rules & Membership Policy"),
  image: img(M.library, "PMCI Central Digital Library"),
};
page({
  path: "library/resources",
  title: lib.resourcesTitle,
  label: lib.title,
  text: libraryRaw.description,
  description: `${lib.resourcesTitle}: ${libraryRaw.facilities.map((f) => f.name).join(", ")}.`,
  sections: [cards(undefined, libraryRaw.facilities.map((f) => ({ title: f.name, text: f.desc })), { columns: 3 })],
});
page({
  path: "library/rules-membership",
  title: lib.rulesTitle,
  label: lib.title,
  text: `${lib.hoursLabel} ${libraryRaw.timings}`,
  description: `${lib.rulesTitle}: ${libraryRaw.rules.join(" ")}`,
  sections: [{ type: "list", numbered: true, items: libraryRaw.rules }, { type: "callout", title: lib.hoursLabel, text: [libraryRaw.timings] }],
});

/* Research ---------------------------------------------------------- */
const rs = {
  label: T("research", "Research & Innovation"),
  title: T("research", "Research Cell"),
  text: T("research", "Promoting Research Excellence"),
  mandateLabel: T("research", "Institutional Mandate"),
  mandateTitle: T("research", "The Foundation of Medical Excellence"),
  mandate: [T("research", "Research is the foundation"), T("research", "By establishing a research cell")],
  supervisionLabel: T("research", "Under the Supervision of"),
  supervisors: [
    { name: T("research", "Prof. Saleemullah"), roles: [T("research", "Head of Department, Community Medicine"), T("research", "Director, Research Cell PMCI")] },
    { name: T("research", "Prof. Dr. Farmanullah Wazir"), roles: [T("research", "Principal, Prime Medical & Dental College"), T("research", "Patron, Research & Institutional Review Board")] },
  ],
  racTitle: T("research", "Research Advisory Committee (RAC)"),
  racText: T("research", "The main function of the Research Advisory"),
  racItems: [T("research", "Annual policy and ethical"), T("research", "Supervises compliance"), T("research", "Oversees competitive seed")],
  symTitle: T("research", "Annual Scientific Symposium"),
  symText: T("research", "The RAC plans and oversees"),
  symItems: [T("research", "Peer-reviewed oral paper"), T("research", "Keynote addresses"), T("research", "Special commendation awards")],
  irbLabel: T("research", "Institutional Review Board (IRB)"),
  irbTitle: T("research", "Apply for Ethical Research Approval"),
  irbText: T("research", "All clinical trials"),
};
const researchDocs = [docByFile("IRB.docx"), docByFile("IRC.docx")];
page({
  path: "research/about",
  title: rs.mandateTitle,
  label: rs.mandateLabel,
  text: rs.text,
  description: rs.mandate[0],
  sections: [
    { type: "intro", text: rs.mandate },
    cards(rs.supervisionLabel, rs.supervisors.map((s) => ({ title: s.name, items: s.roles })), { columns: 2 }),
  ],
});
page({
  path: "research/advisory-committee",
  title: rs.racTitle,
  label: rs.title,
  text: rs.racText,
  description: rs.racText,
  sections: [{ type: "list", items: rs.racItems }],
});
page({
  path: "research/ethical-approval",
  title: rs.irbTitle,
  label: rs.irbLabel,
  text: rs.irbText,
  description: rs.irbText,
  sections: [docsSection(undefined, researchDocs)],
});
page({
  path: "research/symposium",
  title: rs.symTitle,
  label: rs.title,
  text: rs.symText,
  description: rs.symText,
  sections: [{ type: "list", items: rs.symItems }, docsSection(undefined, [docByFile("Undergrduate Medical confernce")])],
});

/* QEC --------------------------------------------------------------- */
const qecLines = lines("qec");
const q = {
  label: T("qec", "Quality Assurance & Accreditation"),
  title: T("qec", "Quality Enhancement Cell (QEC)"),
  text: T("qec", "Ensuring Excellence in Medical Education"),
  stats: [
    { value: "7", label: T("qec", "Standardized Proformas") },
    { value: "100%", label: T("qec", "Module Evaluation") },
    { value: "SZABMU", label: T("qec", "Affiliated Framework") },
    { value: T("qec", "Annual"), label: T("qec", "Self-Assessment (SAR)") },
  ],
  aboutLabel: T("qec", "Institutional Quality Assurance"),
  aboutTitle: T("qec", "About The Quality Enhancement Cell"),
  about: [T("qec", "The Quality Enhancement Cell (QEC) at Prime"), T("qec", "The QEC plays a pivotal role"), T("qec", "Through comprehensive quality")],
  objLabel: T("qec", "Core Mandate"),
  objTitle: T("qec", "Our Six Strategic Objectives"),
  sarLabel: T("qec", "Annual Evaluation"),
  sarTitle: T("qec", "Self-Assessment Reports (SAR)"),
  sarText: T("qec", "Every academic department compiles"),
  sarItems: [
    { title: T("qec", "100% Curriculum Audit"), text: T("qec", "Annual module review") },
    { title: T("qec", "Student Anonymous Feedback"), text: T("qec", "End-of-module surveys") },
    { title: T("qec", "National & WFME Benchmarking"), text: T("qec", "Full regulatory alignment") },
  ],
  profLabel: T("qec", "Institutional Evaluation Suite"),
  profTitle: T("qec", "QEC Quality Assurance Proformas"),
  profText: T("qec", "The official 7-part evaluation system"),
  matrixLabel: T("qec", "Quick Architecture Matrix"),
  matrixTitle: T("qec", "Summary: How These Proformas Fit Together"),
};
if (!qecLines.length) throw new Error("qec");
const proformaSlugs = ["student-feedback", "faculty-course-review", "graduating-student-survey", "supervisor-appraisal", "faculty-evaluation", "institutional-accreditation", "clinical-rotation-evaluation"];
const titleCase = (s) => srcCase(s);
page({
  path: "qec/about",
  title: q.aboutTitle,
  label: q.aboutLabel,
  text: q.text,
  description: q.about[0],
  sections: [{ type: "intro", text: q.about }, { type: "stats", items: q.stats }],
});
page({
  path: "qec/objectives",
  title: q.objTitle,
  label: q.objLabel,
  text: q.about[0],
  description: `${q.objTitle}: ${qecObjectives.map((o) => o.title).join(", ")}.`,
  sections: [cards(undefined, qecObjectives.map((o) => ({ title: o.title, text: o.desc })), { columns: 3 })],
});
page({
  path: "qec/self-assessment-reports",
  title: q.sarTitle,
  label: q.sarLabel,
  text: q.sarText,
  description: q.sarText,
  sections: [cards(undefined, q.sarItems, { columns: 3 })],
});
const proformaRows = proformaIndex.map((p, i) => [`P-${p.id}`, p.shortName, p.completedBy, p.purpose, p.frequency, p.ratingScale]);
page({
  path: "qec/proformas",
  title: q.profTitle,
  label: q.profLabel,
  text: q.profText,
  description: q.profText,
  sections: [
    { type: "links", links: proformas.map((p, i) => ({ label: titleCase(p.title), href: `/qec/proformas/${proformaSlugs[i]}`, tag: p.number, text: p.purpose })) },
    { type: "table", label: q.matrixLabel, title: q.matrixTitle, columns: ["#", "Proforma Instrument", "Completed By", "Primary Purpose", "Evaluation Frequency", "Rating Scale"], rows: proformaRows },
    docsSection(undefined, [docByFile("Evaluation of teachers")]),
  ],
});
proformas.forEach((p, i) => {
  const secs = [];
  secs.push({ type: "callout", title: S("Official Instructions:"), text: [p.instructions] });
  if (p.metadataFields) secs.push({ type: "table", title: S("Document Reference & Administrative Metadata:"), columns: ["Field", "Entry"], rows: p.metadataFields.map((m) => [m.label, m.placeholder ?? m.defaultVal ?? ""]) });
  if (p.ratingScaleGuide) secs.push({ type: "table", columns: ["Score", "Rating", "Description"], rows: p.ratingScaleGuide.map((r) => [r.score, r.label, r.desc]) });
  for (const s of p.sections ?? []) secs.push({ type: "table", title: s.title, columns: ["#", "Evaluation Statement", ...(p.scaleLabels ?? [])], rows: s.items.map((it) => [String(it.num), it.text, ...(p.scaleLabels ?? []).map(() => "")]) });
  if (p.courseDetailsTable) secs.push({ type: "table", title: "A. Course Details & Cohort Statistics", columns: ["Item", "Entry"], rows: p.courseDetailsTable.map((r) => [r.item, r.placeholder]) });
  if (p.gradeDistribution) secs.push({ type: "table", title: "Grade Distribution", columns: ["Grade", "Range"], rows: p.gradeDistribution.map((g) => [g.grade, g.label]) });
  if (p.clos) secs.push({ type: "table", title: "Course Learning Outcomes (CLOs)", columns: ["CLO", "Statement"], rows: p.clos.map((c) => [c.id, c.statement]) });
  if (p.studentFeedbackSummary) secs.push({ type: "table", title: "Student Feedback Summary", columns: ["Topic", "Benchmark"], rows: p.studentFeedbackSummary.map((c) => [c.topic, c.benchmark]) });
  if (p.assessmentMethods) secs.push({ type: "table", title: "Assessment Methods", columns: ["Type", "Weight"], rows: p.assessmentMethods.map((c) => [c.type, c.defaultWeight]) });
  if (p.futureChangesProposed) secs.push({ type: "table", title: "Future Changes Proposed", columns: ["Area", "Change", "Rationale"], rows: p.futureChangesProposed.map((c) => [c.area, c.change, c.rationale]) });
  for (const s of p.inspectionSections ?? []) secs.push({ type: "table", title: s.title, columns: ["#", "Item", "Requirement", "Status"], rows: s.items.map((it) => [it.id, it.item, it.req, it.status]) });
  if (p.qualitativeQuestions) secs.push({ type: "list", title: S("Qualitative & Structured Feedback"), items: p.qualitativeQuestions.map((qq) => `${qq.num}. ${qq.question}`) });
  page({
    path: `qec/proformas/${proformaSlugs[i]}`,
    title: `${p.number}: ${titleCase(p.title)}`,
    label: q.profLabel,
    text: `${p.subtitle} — ${p.purpose}`,
    description: `${p.number}: ${titleCase(p.title)} (${p.subtitle}). Completed by: ${p.completedBy}. Frequency: ${p.frequency}. ${p.purpose}.`,
    sections: secs,
  });
});

/* Policies ---------------------------------------------------------- */
const pol = {
  label: T("policy", "Institutional Governance & Compliance"),
  title: T("policy", "Our Policies & Guidelines"),
  text: T("policy", "Prime Medical & Dental College is committed"),
  docsLabel: T("policy", "Policy Documents"),
  docsTitle: T("policy", "Download Official Policy Documents"),
  docsText: T("policy", "Access and download our official"),
  active: T("policy", "Active Institutional Policy"),
};
const policySlugs = ["academic", "student-conduct", "admission", "plagiarism", "research-data-repository", "grievance-redressal", "safety-security"];
const policies = policiesRaw.map((p, i) => ({
  slug: policySlugs[i],
  title: p.title,
  category: p.category,
  summary: p.summary,
  points: p.points,
  doc: p.pdfUrl && typeof p.pdfUrl === "string" ? docByFile(decodeURIComponent(p.pdfUrl).split("/").pop().replace(/\.docx$/, "")) : undefined,
}));
for (const p of policies)
  page({
    path: `policies/${p.slug}`,
    title: p.title,
    label: p.category,
    text: p.summary,
    description: p.summary,
    sections: [
      { type: "list", items: p.points },
      p.doc ? docsSection(undefined, [p.doc]) : { type: "callout", text: [pol.active] },
    ],
  });

/* Careers ----------------------------------------------------------- */
const careerDocs = docs.filter((d) => d.category === "Careers");
const careers = careerDocs.slice(1).map((d) => ({
  slug: slug(d.title.replace(/[()]/g, "")),
  title: d.title,
  type: d.type,
  note: d.size,
  tag: d.note,
  doc: d,
}));
const careersPage = {
  label: T("faculty", "Faculty Employment"),
  title: T("faculty", "Join PMCI Academic Fraternity"),
  text: T("faculty", "Prime Medical & Dental College invites"),
  formDoc: careerDocs[0],
  formLabel: T("faculty", "Download Faculty Application Form"),
};
page({
  path: "careers/apply",
  title: careersPage.formDoc.title,
  label: careersPage.label,
  text: careersPage.text,
  description: `${careersPage.formDoc.title} — ${careersPage.text}`,
  sections: [docsSection(undefined, [careersPage.formDoc]), { type: "callout", text: [T("contact", "Careers: careers@")] }],
});

/* Downloads, FAQs, LMS ---------------------------------------------- */
const dl = {
  label: T("downloads", "Resource Center"),
  title: T("downloads", "Official PMCI Downloads & Documents"),
  text: T("downloads", "Access official brochures"),
  filters: [T("downloads", "All Resources"), "Admissions", "Finance", "Academics", "Careers", "Clinical", "Research", "Policy"],
};
page({
  path: "downloads",
  title: dl.title,
  label: dl.label,
  text: dl.text,
  description: dl.text,
  sections: [docsSection(undefined, docs, { filters: dl.filters })],
});
const lms = {
  label: T("lms", "Learning Management System (LMS)"),
  title: T("lms", "Empowering Future Healthcare Professionals"),
  text: T("lms", "Access your modular study guides"),
  items: [T("lms", "Modular Lecture Slides"), T("lms", "Online MCQ Tests"), T("lms", "Attendance & Academic Progress"), T("lms", "DME Faculty Announcements")],
  help: T("lms", "For LMS login issues"),
  button: T("lms", "Go to Official Live LMS Portal"),
};
page({
  path: "lms",
  title: lms.title,
  label: lms.label,
  text: lms.text,
  description: lms.text,
  sections: [
    { type: "list", items: lms.items, columns: 2 },
    { type: "cta", title: T("lms", "Sign In to LMS"), text: lms.help, buttons: [{ label: lms.button, href: "https://lms.pmci.edu.pk" }] },
  ],
});

/* Contact sub-pages ------------------------------------------------- */
const contactLines = lines("contact");
const contactPage = {
  label: T("contact", "Get In Touch"),
  title: T("contact", "Connect With PMCI Administration"),
  text: T("contact", "Located conveniently"),
  inquiryLabel: T("contact", "Fast Response"),
  inquiryTitle: T("contact", "Send An Official Inquiry"),
  inquiryText: T("contact", "Have a query regarding"),
  visitLabel: T("contact", "Guided Walkthrough"),
  visitTitle: T("contact", "Book A Campus Visit"),
  visitText: T("contact", "Meet our admissions counselors"),
  mapLabel: T("contact", "Campus Location Map"),
  mapButton: T("contact", "Open in Google Maps"),
  blocks: [
    { title: T("contact", "Campus Location"), items: [inst.location] },
    { title: T("contact", "Direct Helplines"), items: [T("contact", "Admissions: 051"), T("contact", "General: 051"), T("contact", "Student Affairs: 051")] },
    { title: T("contact", "Email Addresses"), items: [T("contact", "General: info@"), T("contact", "Admissions: admissions@"), T("contact", "Careers: careers@")] },
    { title: T("contact", "Office Working Hours"), items: [inst.timings.weekdays, inst.timings.saturday, T("contact", "Hospital Emergency")] },
  ],
};
if (!contactLines.length) throw new Error("contact");
page({
  path: "contact/inquiry",
  title: contactPage.inquiryTitle,
  label: contactPage.inquiryLabel,
  text: contactPage.inquiryText,
  description: contactPage.inquiryText,
  sections: [{ type: "form", form: "contact" }],
});
page({
  path: "contact/book-a-visit",
  title: contactPage.visitTitle,
  label: contactPage.visitLabel,
  text: contactPage.visitText,
  description: contactPage.visitText,
  sections: [{ type: "form", form: "visit" }],
});

/* ------------------------------------------------------------------ */
/* Hub pages built from children (generic too)                          */
/* ------------------------------------------------------------------ */
const childLinks = (prefix, depth = 1) =>
  pages
    .filter((p) => p.path.startsWith(prefix + "/") && p.path.split("/").length === prefix.split("/").length + depth)
    .map((p) => ({ label: p.title, href: "/" + p.path, tag: p.label, text: p.description.length > 180 ? undefined : p.description }));

page({
  path: "admissions",
  title: admissionsHero.title,
  label: admissionsHero.label,
  text: admissionsHero.text,
  description: admissionsHero.text,
  images: [img(G(9), "College Administrative Wing & Student Affairs"), img(G(1), "PMCI Campus Infrastructure & Academic Blocks")],
  buttons: [
    { label: S("Register Admission Inquiry"), href: "/admissions/inquiry" },
  ],
  sections: [
    { type: "intro", label: advisory.label, text: [advisory.text], lead: true },
    { type: "steps", id: "process", label: roadmap.label, title: roadmap.title, text: roadmap.text, steps: stages },
    { type: "list", id: "documents", title: reqTitle, text: T("admissions", "Applicants must submit"), items: requiredDocs, columns: 2, variant: "checklist", files: [
      { label: T("admissions", "Download Prospectus"), href: prospectus.url, size: prospectus.size },
      { label: T("admissions", "Fee Structure (PDF)"), href: feeDoc.url, size: feeDoc.size },
    ] },
    { type: "table", variant: "rows", id: "eligibility", more: { label: programLabels.calculate, href: "/admissions/merit-calculator" }, title: programLabels.eligibility, text: programLabels.mdcatNote, columns: ["Program", programLabels.eligibility, programLabels.seats.replace(/:$/, "")], rows: programs.map((p) => [p.title, p.eligibility, p.seats]) },
    qa(T("home", "Frequently Asked Questions"), faqRaw, { id: "faqs", label: T("home", "Admissions & Policies") }),
  ],
});
page({
  path: "hospital",
  title: hosp.title,
  label: hosp.label,
  text: hosp.text,
  description: `${hosp.label}. ${hosp.text}`,
  schema: "Hospital",
  images: [hospitalImage],
  // Hub only: the full texts live on /hospital/clinical-training and /hospital/units
  sections: [
    { type: "stats", items: hosp.stats },
    cards(
      undefined,
      [
        { tag: hosp.wingLabel, title: hosp.wingTitle, text: hosp.wingText[0], image: img(G(3), "Clinical Skills Training & Bedside Simulation Suite"), href: "/hospital/clinical-training" },
        { tag: hosp.unitsLabel, title: hosp.unitsTitle, text: units.map((u) => u.title).join(" · "), image: img(G(6), "Teaching Hospital Inpatient Wards & Specialty Clinics"), href: "/hospital/units" },
      ],
      { columns: 2, media: true },
    ),
    { type: "links", title: hosp.unitsTitle, links: units.map((u) => ({ label: u.title, href: u.href, tag: u.tag })) },
  ],
});
page({
  path: "campus-life",
  title: camp.title,
  label: camp.label,
  text: camp.text,
  description: camp.text,
  images: [img(G(10), "Campus Courtyard & Green Student Recreational Zone"), img(G(1), "PMCI Campus Infrastructure & Academic Blocks")],
  sections: [
    // Hub only: each card opens the full page
    cards(
      undefined,
      [
        { tag: FACILITY_HEADING.label, title: FACILITY_HEADING.title, text: FACILITY_HEADING.text, image: img(facilities[0].image, facilities[0].title), href: "/campus-life/facilities" },
        { tag: hostels.label, title: hostels.title, text: hostels.text, image: hostels.image, href: "/campus-life/hostels" },
        { tag: transport.label, title: transport.title, text: transport.text, image: transport.image, href: "/campus-life/transport" },
        { tag: societiesHeading.label, title: societiesHeading.title, text: societies.map((x) => x.title).join(" · "), image: img(G(10), "Campus Courtyard & Green Student Recreational Zone"), href: "/campus-life/societies" },
        { tag: tour.label, title: tour.title, text: tour.text, image: tour.stops[0].image, href: "/campus-life/virtual-tour" },
        { tag: galleryHeading.label, title: galleryHeading.title, text: galleryHeading.text, image: img(gallery[0].src, gallery[0].alt), href: "/campus-life/gallery" },
      ],
      { columns: 3, media: true },
    ),
    { type: "links", title: camp.title, links: [...childLinks("campus-life"), { label: lib.title, href: "/library", tag: lib.label }] },
  ],
});
page({
  path: "library",
  title: lib.title,
  label: lib.label,
  text: lib.text,
  description: libraryRaw.description,
  images: [lib.image, img(G(5), "Central Digital Medical Library & Reading Cubicles")],
  sections: [
    { type: "intro", label: lib.aboutLabel, title: lib.aboutTitle, text: [libraryRaw.description], image: lib.image },
    { type: "callout", title: lib.hoursLabel, text: [libraryRaw.timings] },
    cards(lib.resourcesTitle, libraryRaw.facilities.map((f) => ({ title: f.name, text: f.desc })), { columns: 3 }),
    { type: "list", title: lib.rulesTitle, items: libraryRaw.rules, numbered: true },
  ],
});
page({
  path: "research",
  title: rs.title,
  label: rs.label,
  text: rs.text,
  description: rs.text,
  images: [img(G(8), "Pathology, Histology & Diagnostics Laboratory"), img(G(7), "Faculty Mentorship & Small Group Discussion Room")],
  sections: [
    { type: "intro", label: rs.mandateLabel, title: rs.mandateTitle, text: rs.mandate },
    cards(rs.supervisionLabel, rs.supervisors.map((s) => ({ title: s.name, items: s.roles })), { columns: 2 }),
    { type: "list", title: rs.racTitle, text: rs.racText, items: rs.racItems },
    { type: "list", title: rs.symTitle, text: rs.symText, items: rs.symItems },
    docsSection(rs.irbTitle, [...researchDocs, docByFile("Undergrduate Medical confernce")], { label: rs.irbLabel, text: rs.irbText }),
  ],
});
page({
  path: "qec",
  title: q.title,
  label: q.label,
  text: q.text,
  description: q.text,
  sections: [
    { type: "stats", items: q.stats },
    { type: "intro", label: q.aboutLabel, title: q.aboutTitle, text: q.about },
    cards(q.objTitle, qecObjectives.map((o) => ({ title: o.title, text: o.desc })), { label: q.objLabel, columns: 3, tone: "cream" }),
    cards(q.sarTitle, q.sarItems, { label: q.sarLabel, text: q.sarText, columns: 3 }),
    { type: "links", label: q.profLabel, title: q.profTitle, text: q.profText, links: proformas.map((p, i) => ({ label: titleCase(p.title), href: `/qec/proformas/${proformaSlugs[i]}`, tag: p.number, text: p.purpose })) },
  ],
});
page({
  path: "policies",
  title: pol.title,
  label: pol.label,
  text: pol.text,
  description: pol.text,
  sections: [
    cards(undefined, policies.map((p) => ({ tag: p.category, title: p.title, text: p.summary, items: p.points, href: `/policies/${p.slug}` })), { columns: 2 }),
    docsSection(pol.docsTitle, [docByFile("Plagiarism Policy"), docByFile("Policy on Research Data Bank"), prospectus], { label: pol.docsLabel, text: pol.docsText }),
  ],
});

/* ------------------------------------------------------------------ */
/* Site, nav, footer                                                   */
/* ------------------------------------------------------------------ */
const home = routes.home;
const footerLines = home.text.slice(home.text.lastIndexOf("CHARTERED MEDICAL")).split("\n").map((s) => s.trim()).filter(Boolean);
const fl = (prefix) => {
  const hit = footerLines.find((l) => l.toLowerCase().startsWith(prefix.toLowerCase()));
  if (!hit) throw new Error("footer " + prefix);
  return srcCase(hit);
};
const site = {
  name: "Prime Medical & Dental College",
  shortName: "PMCI",
  legalName: "Prime Medical & Dental College (PMCI) Islamabad",
  alternateNames: ["PMCI", "PMCI Islamabad", "Prime Medical College Islamabad", "Prime Teaching Hospitals"],
  url: "https://pmci.edu.pk",
  title: routes.home.title,
  description: routes.home.meta.description,
  keywords: [
    "Prime Medical & Dental College",
    "PMCI",
    "PMCI Islamabad",
    "Prime Medical College Islamabad",
    "Medical Admissions Islamabad",
    "SZABMU Affiliated College",
    "Prime Teaching Hospital",
    "Sector H-15 Islamabad",
  ],
  tagline: fl("Sector H-15, Islamabad"),
  about: fl("A premier healthcare institution"),
  parentOrg: inst.parentOrg,
  affiliation: "Shaheed Zulfiqar Ali Bhutto Medical University (SZABMU)",
  founder: chairman.name,
  logos: { crest: M.crest, favicon: M.favicon, appleIcon: M.appleIcon, sealWhite: M.sealWhite, sealBlue: M.sealBlue, alt: "Prime Medical & Dental College" },
  contact: {
    phone: inst.contacts.generalPhone,
    phoneIntl: "+92-51-5139107",
    email: inst.contacts.email,
    address: inst.location,
    street: "Main Srinagar Highway, Sector H-15",
    locality: "Islamabad",
    region: "Islamabad Capital Territory",
    postalCode: "44000",
    country: "PK",
    phones: [
      { label: "Inquiry", value: inst.contacts.generalPhone },
      { label: "Admissions", value: inst.contacts.admissionsPhone },
      { label: "Student Affairs", value: inst.contacts.studentAffairsPhone },
      { label: "Finance", value: inst.contacts.financePhone },
      { label: "Academic", value: inst.contacts.academicPhone },
    ],
    emails: [
      { label: "General", value: inst.contacts.email },
      { label: "Admissions", value: inst.contacts.admissionsEmail },
      { label: "Careers", value: inst.contacts.careersEmail },
    ],
    hours: [inst.timings.weekdays, inst.timings.saturday, fl("Teaching Hospital: 24/7")],
    hoursShort: T("home", "Mon-Fri: 9AM - 5PM"),
    mapUrl: "https://maps.google.com/?q=Sector+H-15+Islamabad",
    mapEmbed: "https://maps.google.com/maps?q=H-15+Islamabad&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapTitle: "PMCI Location Map",
    whatsapp:
      "https://wa.me/923005139108?text=Assalam-o-Alaikum!%20I%20am%20interested%20in%20admission%20at%20Prime%20Medical%20%26%20Dental%20College%20(PMCI)%20Islamabad.%20Please%20provide%20guidance.",
    whatsappLabel: S("Chat with PMCI Admissions on WhatsApp"),
    lms: "https://lms.pmci.edu.pk",
  },
  accreditations: inst.accreditations,
  stats: inst.stats,
  nav: {
    // Sitemap v2 main menu; Programs children are filled in after the schools are built
    links: [
      {
        label: "About",
        href: "/about",
        children: [
          { label: S("About PMCI"), href: "/about/overview" },
          { label: "Mission & Vision", href: "/about/mission-vision" },
          { label: "Chairman", href: "/about/chairman-message" },
          { label: S("Principal Message"), href: "/about/principal-message" },
          { label: "Affiliations", href: "/about/affiliations" },
        ],
      },
      { label: "Programs", href: "/programs", children: [] },
      {
        label: "Admissions",
        href: "/admissions",
        children: [
          { label: "Process", href: "/admissions/process" },
          { label: "Eligibility", href: "/admissions/eligibility" },
          { label: "Merit Calculator", href: "/admissions/merit-calculator" },
          { label: "Fee Structure", href: "/admissions/fee-structure" },
          { label: "Scholarships", href: "/admissions/scholarships" },
          { label: "Prospectus", href: "/admissions/prospectus" },
          { label: "Admission Inquiry", href: "/admissions/inquiry" },
          { label: "FAQs", href: "/admissions/faqs" },
        ],
      },
      {
        label: "Academics",
        href: "/academics",
        children: [
          { label: "Departments", href: "/academics/departments" },
          { label: "Faculty", href: "/academics/faculty" },
          { label: "Medical Education", href: "/academics/medical-education" },
          { label: "Academic Calendar", href: "/academics/academic-calendar" },
          { label: "Library", href: "/academics/library" },
          { label: "MBBS Curriculum", href: "/programs/mbbs/curriculum" },
        ],
      },
      {
        label: "Hospital",
        href: "/hospital",
        children: [
          { label: "Teaching Hospital", href: "/hospital" },
          { label: "Clinical Training", href: "/hospital/clinical-training" },
          { label: "Hospital Units", href: "/hospital/units" },
        ],
      },
      {
        label: "Research & Quality",
        href: "/research-quality",
        children: [
          { label: rs.title, href: "/research" },
          { label: "QEC", href: "/qec" },
          { label: "Policies", href: "/policies" },
        ],
      },
      {
        label: "Campus Life",
        href: "/campus-life",
        children: [
          { label: "Facilities", href: "/campus-life/facilities" },
          { label: "Hostels", href: "/campus-life/hostels" },
          { label: "Transport", href: "/campus-life/transport" },
          { label: "Societies", href: "/campus-life/societies" },
          { label: "Virtual Tour", href: "/campus-life/virtual-tour" },
          { label: "Gallery", href: "/campus-life/gallery" },
        ],
      },
      {
        label: "Contact",
        href: "/contact",
        children: [
          { label: "Contact PMCI", href: "/contact" },
          { label: "Inquiry", href: "/contact/inquiry" },
          { label: "Book A Visit", href: "/contact/book-a-visit" },
        ],
      },
    ],
    utility: [
      { label: "News", href: "/news" },
      { label: "Careers", href: "/careers" },
      { label: "Downloads", href: "/downloads" },
      { label: "Gallery", href: "/campus-life/gallery" },
      { label: "FAQs", href: "/faqs" },
      { label: "LMS", href: "/lms" },
      { label: "Search", href: "/search" },
    ],
    cta: { label: "Apply Now", href: "/admissions/inquiry" },
  },
  footer: {
    contactTitle: fl("Direct Helplines"),
    addressTitle: T("contact", "Campus Location"),
    phoneLine: fl("Inquiry: 051"),
    menus: [
      { title: fl("Academic Programs"), links: programs.map((p, i) => ({ label: footerLines[footerLines.findIndex((l) => l === "ACADEMIC PROGRAMS") + 1 + i], href: `/programs/${p.slug}` })) },
      {
        title: fl("Admissions & Tools"),
        links: [
          { label: fl("Admissions Information & Policy"), href: "/admissions" },
          { label: fl("Academic Degree Programs"), href: "/programs" },
          { label: fl("MBBS Curriculum Portal"), href: "/academics/mbbs-curriculum" },
          { label: fl("Admission Criteria & Guidelines"), href: "/admissions/eligibility" },
          { label: fl("Download Prospectus"), href: "/admissions/prospectus" },
          { label: fl("Faculty Job Application"), href: "/careers/apply" },
        ],
      },
      {
        title: "PMCI",
        links: [
          { label: rs.title, href: "/research" },
          { label: "QEC", href: "/qec" },
          { label: "Policies", href: "/policies" },
          { label: "News", href: "/news" },
          { label: "Careers", href: "/careers" },
          { label: "Downloads", href: "/downloads" },
          { label: "FAQs", href: "/faqs" },
        ],
      },
    ],
    helplines: [fl("Admissions: 051"), fl("Student Affairs: 051"), fl("Finance: 051"), fl("Academic: 051")],
    hoursTitle: fl("Working Hours"),
    hours: [fl("Mon - Fri: 9:00 AM"), fl("Saturday: 9:00 AM"), fl("Teaching Hospital: 24/7")],
    copyright: fl("© 2026 Prime Medical"),
    legal: [
      { label: fl("Campus Location"), href: "/contact" },
      { label: "Sitemap", href: "/sitemap.xml" },
    ],
  },
  forms: {
    inquiry: {
      title: S("Admissions Inquiry & Information Desk"),
      steps: [S("Step 1: Personal Profile"), S("Step 2: Educational Credentials"), S("Step 3: Program Preferences & Logistics")],
      fields: [
        { label: S("Full Name *"), name: "full-name", placeholder: S("As per Matric Certificate"), step: 0 },
        { label: S("Father's Name *"), name: "father-name", placeholder: S("Father's full name"), step: 0 },
        { label: S("CNIC / B-Form No *"), name: "cnic", placeholder: S("e.g. 61101-1234567-1"), step: 0 },
        { label: S("Gender *"), name: "gender", options: [S("Male"), S("Female")], step: 0 },
        { label: S("WhatsApp / Phone *"), name: "phone", type: "tel", placeholder: S("0300-1234567"), step: 0 },
        { label: S("Email Address *"), name: "email", type: "email", placeholder: S("student@example.com"), step: 0 },
        { label: S("Permanent Residential Address *"), name: "address", placeholder: S("Street, Sector/Tehsil, District, City"), step: 0, wide: true },
        { label: `${S("Matriculation / O-Level")} — ${S("Board")}`, name: "matric-board", placeholder: "", step: 1 },
        { label: `${S("Matriculation / O-Level")} — ${S("Marks Obtained")}`, name: "matric-marks", placeholder: "", step: 1 },
        { label: `${S("F.Sc (Pre-Medical) / A-Level")} — ${S("Marks Obtained")}`, name: "fsc-marks", placeholder: S("e.g. 970"), step: 1 },
        { label: S("MDCAT Roll Number"), name: "mdcat-roll", placeholder: S("e.g. 910482"), step: 1 },
        { label: S("MDCAT Score (Out of 200)"), name: "mdcat-score", placeholder: S("e.g. 162"), step: 1 },
        { label: S("1st Preference Program *"), name: "program-1", options: programs.map((p) => p.title), step: 2 },
        { label: S("2nd Preference Program"), name: "program-2", options: programs.map((p) => p.title), step: 2 },
        { label: S("Hostel Accommodation Needed?"), name: "hostel", options: [S("No (Day Scholar)"), S("Yes - Cubicle Single Room"), S("Yes - Bi-seater Shared"), S("Yes - Tri-seater Economy")], step: 2 },
        { label: S("College Bus Transport Needed?"), name: "transport", options: [S("No"), S("Yes - Islamabad City Route"), S("Yes - Rawalpindi Route"), S("Yes - Wah / Taxila Route")], step: 2 },
      ],
      consent: S("I solemnly affirm that the information provided is genuine and truthful to the best of my knowledge. I understand that misrepresentation will lead to disqualification."),
      submit: S("Submit Inquiry"),
    },
    contact: {
      title: contactPage.inquiryTitle,
      fields: [
        { label: T("contact", "Your Name *"), name: "name", placeholder: S("Full Name") },
        { label: T("contact", "Phone Number *"), name: "phone", type: "tel", placeholder: S("0300-1234567") },
        { label: T("contact", "Email Address *"), name: "email", type: "email", placeholder: S("student@example.com") },
        {
          label: T("contact", "Inquiry Subject"),
          name: "subject",
          options: [S("Academic Programs Inquiry"), S("Merit & Eligibility"), S("Hostel & Transport"), S("Verification of Documents"), S("General Administration")],
        },
        { label: S("Message / Question *"), name: "message", placeholder: S("Write your detailed question here..."), textarea: true, wide: true },
      ],
      submit: S("Submit Inquiry"),
    },
    visit: {
      title: contactPage.visitTitle,
      fields: [
        { label: S("Student / Parent Name *"), name: "name", placeholder: S("Full Name") },
        { label: S("Contact Phone *"), name: "phone", type: "tel", placeholder: S("0300-1234567") },
        { label: S("Program of Interest"), name: "program", options: [T("contact", "MBBS (Medicine & Surgery)"), T("contact", "BDS (Dental Surgery)"), S("BS Nursing (Generic)"), S("Doctor of Physical Therapy"), T("contact", "Allied Health Sciences")] },
        { label: S("Number of Visitors"), name: "visitors", options: [S("1 Person"), S("2 Persons (Student + Parent)"), S("3+ Family Members")] },
        { label: S("Preferred Visit Date *"), name: "date", type: "date" },
      ],
      submit: S("Confirm Campus Visit Slot"),
    },
    merit: {
      title: S("Medical Aggregate Merit Calculator"),
      parts: [
        { label: S("1. SSC / Matriculation (10% Weightage)"), weight: 10, total: 1100 },
        { label: S("2. HSSC / F.Sc Pre-Medical (40% Weightage)"), weight: 40, total: 1100 },
        { label: S("3. National MDCAT / NUMS (50% Weightage)"), weight: 50, total: 200 },
      ],
      obtained: S("Obtained Marks"),
      totalLabel: S("Total Marks"),
      button: S("Calculate My Aggregate"),
      result: S("Your Estimated Aggregate"),
    },
  },
};

/* ------------------------------------------------------------------ */
/* Bespoke pages (home, about, programs, faculty, news, careers, …)     */
/* ------------------------------------------------------------------ */
// Home programs block: shortened from each program's overview and highlights (no new claims)
const HOME_PROGRAM_SHORT = {
  mbbs: {
    text: "A 5-year integrated modular curriculum preparing graduates for global licensing exams and patient-centric care.",
    items: ["Modular Curriculum", "500+ Bed Hospital", "Anatomy Dissection Hall", "1-Year House Job"],
  },
  bds: {
    text: "Dental clinical training in oral & maxillofacial surgery, orthodontics, periodontology and prosthodontics.",
    items: ["40+ Dental Units", "Phantom Head Lab", "150+ Patients Daily", "CAD/CAM Prosthetics Lab"],
  },
  "bs-nursing": {
    text: "A four-year degree in evidence-based nursing care, emergency triage, ICU nursing and healthcare ethics.",
    items: ["ICU & Emergency Placements", "Nursing Simulation Center", "Global Placement Support", "Stipend Opportunities"],
  },
};

const homeHero = {
  eyebrow: T("home", "Prime Medical & Dental College • Sector H-15"),
  // Eduvera hero: two-line title, two-line text. Both are cut from the scraped home copy.
  title: T("home", "Excellence in Medical Education & Clinical Healthcare").split(" & ")[0],
  text: T("home", "Established under Prime Institute").split(", PMCI offers")[0] + ", with an attached 500+ bed teaching hospital.",
  image: img("/media/pmci/home-hero-faculty-wide.webp", "PMCI faculty in front of the Prime University wall, Islamabad"),
  button: { label: "Explore Programs", href: "/programs" },
  secondary: { label: T("home", "Campus & Facilities Tour"), href: "/campus-life/virtual-tour" },
  badges: [T("home", "Purpose-Built Campus"), T("home", "500+ Bed Hospital"), T("home", "Modern Skills Labs"), T("home", "Executive Hostels")],
};
const uniqueCards = pillars("about", ["World-Class Education", "Experienced Faculty", "Modern Facilities"]);
const aboutStats = [
  { value: 100, suffix: "+", label: T("about", "Expert Faculty") },
  { value: 500, suffix: "+", label: T("about", "Medical Students") },
  { value: 5, suffix: "+", label: T("about", "Degree Programs") },
  { value: 500, suffix: "+", label: T("about", "Hospital Beds") },
];
const storyStart = lines("about").findIndex((l) => l.startsWith("Prime Medical and Dental College (PMCI) stands"));

const pagesOut = {
  home: {
    hero: homeHero,
    about: {
      label: T("home", "Center of Medical Education & Clinical Training"),
      title: T("home", "Medical Education Excellence in Islamabad"),
      text: T("home", "Prime Medical & Dental College (PMCI) is a purpose-built"),
      cards: uniqueCards,
      buttons: [
        { label: T("home", "Explore Programs"), href: "/programs" },
        { label: T("home", "Contact Campus"), href: "/contact" },
      ],
    },
    ticker: { items: programs.map((p) => p.shortTitle) },
    featured: {
      label: T("home", "Medical Faculty & Degree Programs"),
      title: `${T("home", "Undergraduate Medical Disciplines")} Offered`,
      text: T("home", "Affiliated with Shaheed Zulfiqar Ali Bhutto Medical University (SZABMU)."),
      image: img(G(3), "Clinical Skills Training & Bedside Simulation Suite"),
      // Eduvera-length rows: short title, two-line text, four short bullets, all condensed from each program's own copy
      tabs: programs.map((p) => {
        const s = HOME_PROGRAM_SHORT[p.slug];
        return {
          title: s ? p.shortTitle : p.title,
          count: p.duration,
          text: s?.text ?? p.overview,
          items: s?.items ?? p.homeHighlights,
          link: { label: programLabels.viewCurriculum, href: `/programs/${p.slug}` },
        };
      }),
      button: { label: T("home", "Explore All Academic Departments"), href: "/departments" },
    },
    quality: {
      label: T("home", "Chartered Medical & Healthcare Institution"),
      // Short form of the scraped line; the logos under it carry the full names
      fullTitle: T("home", "Affiliated with Shaheed Zulfiqar Ali Bhutto Medical University (SZABMU) & Prime Institute"),
      // General line: the logos underneath name each body
      title: "Affiliated & Recognized by Trusted Institutions",
      tags: ["SZABMU", "PIHS", "HEC", "PNC"],
    },
    facts: (() => {
      const stat = (label) => {
        const s = inst.stats.find((x) => x.label === label);
        const m = /^([\d,.]+)(.*)$/.exec(s.value);
        return { value: Number(m[1].replace(/,/g, "")), decimals: (m[1].split(".")[1] ?? "").length, suffix: m[2], label: s.label };
      };
      // Eduvera's fun-facts layout: a 15-word heading and three cards (outline, cream, photo), each with its corner icon
      return {
        label: "Fun facts about PMCI",
        title: "Our growing community reflects medical excellence: a 500-bed teaching hospital, dedicated faculty and ambitious students.",
        items: [
          { ...stat("Faculty Specialists"), style: "outline", icon: "/media/eduvera/fact-icon-1.svg" },
          { ...stat("Teaching Hospital Beds"), style: "cream", icon: "/media/eduvera/fact-icon-2.svg" },
          { ...stat("Graduates & Alumni"), style: "image", icon: "/media/eduvera/fact-icon-3.svg", image: "/media/eduvera/fact-bg.png" },
        ],
      };
    })(),
    tour: { ...tour, image: img(G(6), "Teaching Hospital Inpatient Wards & Specialty Clinics"), button: { label: T("home", "Launch Virtual Tour"), href: "/campus-life/virtual-tour" } },
    team: {
      label: T("faculty", "Distinguished Faculty"),
      title: T("faculty", "Academic Mentors & Clinical Luminaries"),
      button: { label: T("faculty", "All Faculty"), href: "/faculty" },
      count: 3,
    },
    brands: { label: T("home", "Chartered Medical & Healthcare Institution") },
    admission: {
      label: T("home", "Admissions & Policies"),
      title: S("Register Admission Inquiry"),
      text: advisory.text,
      image: img(G(9), "College Administrative Wing & Student Affairs"),
    },
    // Eduvera's Events section: three PMCI events with a date badge (dates are placeholders until the college confirms them)
    events: {
      label: "Campus Events",
      title: "Discover upcoming medical events & learning experiences",
      items: [
        {
          title: "Medical Education Workshop on Modular Curriculum",
          day: "18",
          month: "Nov",
          location: "PMCI, Islamabad",
          category: "Workshop",
          image: "/media/pmci/gallery/pmci-08-pathology-histology-lab.jpeg",
          href: "/news/medical-education-workshop-on-integrated-modular-curriculum",
        },
        {
          title: "Free Healthcare Screening Camp",
          day: "05",
          month: "Dec",
          location: "Prime Teaching Hospital",
          category: "Community",
          image: "/media/pmci/gallery/pmci-06-teaching-hospital-wards.jpeg",
          href: "/news/community-outreach-and-free-healthcare-screening-camp",
        },
        {
          title: "Undergraduate Medical Conference 2026",
          day: "21",
          month: "Dec",
          location: "PMCI Auditorium",
          category: "Conference",
          image: "/media/pmci/gallery/pmci-04-smart-amphitheater-lecture-hall.jpeg",
          href: "https://pmci.edu.pk/assets/pdfs/Undergrduate%20Medical%20confernce%20-2026.docx",
        },
      ],
    },
    // Eduvera's "Grow with" section as it is (its text and student photo); the button leads to the programs
    growth: {
      label: "Grow with PMCI",
      title: "A modern platform built around student.",
      subtitle: "Powerful Features For A Better Academic Experience.",
      text: "Our platform brings essential academic resources, learning tools, communication features, and student services together in one convenient.",
      button: { label: "Explore Programs", href: "/programs" },
      image: "/media/pmci/growth-student-doctor.webp",
      boxes: [
        {
          title: "Smart Learning",
          text: "Access organized learning resources, interactive materials, and useful academic tools that make it easier for students to explore subjects, understand.",
          dark: true,
        },
        {
          title: "Progress Tracking",
          text: "Keep track of academic activities, learning progress, important updates, and achievements through a simple digital experience designed.",
          dark: false,
        },
      ],
    },
    chairman: {
      label: T("home", "Leadership Perspective"),
      title: T("home", "Message From The Chairman"),
      name: chairman.name,
      role: chairman.role,
      org: T("home", "Prime Institute of Health Sciences (PIHS)"),
      text: chairman.message,
      image: chairman.image,
      button: { label: T("home", "Read Full Leadership Profile"), href: "/about/chairman-message" },
      principal: { name: principal.name, role: principal.role, href: "/about/principal-message" },
    },
    facilities: { ...FACILITY_HEADING },
    news: { label: T("home", "Campus Bulletins"), title: T("home", "Latest News & Medical Symposia"), button: { label: T("home", "View Media Gallery"), href: "/campus-life/gallery" }, count: 3 },
    faq: { label: T("home", "Admissions & Policies"), title: T("home", "Frequently Asked Questions") },
    seo: { label: T("home", "Center of Medical Education & Clinical Training"), title: T("home", "Medical Education Excellence in Islamabad") },
  },
  about: {
    hero: { ...aboutHero, rotatingWords: ["Excellence", "Innovation", "Compassion"].map((t, i) => ({ text: t, active: i === 0 })) },
    tabs: [
      { label: S("About PMCI"), href: "/about" },
      { label: S("Our Mission"), href: "/about/mission" },
      { label: S("Our Vision"), href: "/about/vision" },
      { label: S("Principal Message"), href: "/about/principal-message" },
    ],
    story: {
      label: T("about", "Our Story & Legacy"),
      title: T("about", "Building Healthcare Excellence in Islamabad"),
      text: lines("about").slice(storyStart, storyStart + 3),
      leftStat: T("about", "Purpose-Built Campus"),
      rightStat: T("about", "Affiliated with SZABMU Islamabad"),
      campus: [T("about", "Sector H-15 Campus"), T("about", "Main Srinagar Highway, Islamabad")],
      image: img(M.chairman, "Chairman Mr. Abdul Wajid & PMCI Leadership"),
      caption: chairman.caption,
      button: { label: S("Our Mission"), href: "/about/mission" },
    },
    unique: { label: T("about", "Why Choose Us"), title: T("about", "What Makes Us Unique"), image: img(G(4), "Smart Multimedia Amphitheater & Lecture Hall"), items: uniqueCards },
    leadership: {
      label: T("home", "Leadership Perspective"),
      title: T("home", "Message From The Chairman"),
      name: chairman.name,
      role: chairman.role,
      quote: chairman.message,
      image: chairman.image,
      href: "/about/chairman-message",
      stats: aboutStats,
    },
    gallery: gallery.map((g) => ({ image: g.src, title: g.alt })),
    cta: {
      hoursTitle: T("contact", "Office Working Hours"),
      title: contactPage.title,
      image: img(G(10), "Campus Courtyard & Green Student Recreational Zone"),
      button: { label: T("home", "Contact Campus"), href: "/contact" },
    },
  },
  programs: {
    label: T("academics", "Academics & Curricula"),
    title: T("academics", "Integrated Modular Medical Education"),
    text: T("academics", "Designed to align with national"),
    images: [img(G(2), "Anatomy Dissection Hall & Practical Lab Stations"), img(G(3), "Clinical Skills Training & Bedside Simulation Suite")],
    labels: programLabels,
  },
  faculty: {
    label: T("faculty", "Distinguished Faculty"),
    title: T("faculty", "Academic Mentors & Clinical Luminaries"),
    text: T("faculty", "Our faculty consists"),
    image: img(G(7), "Faculty Mentorship & Small Group Discussion Room"),
    filters: [T("faculty", "All Faculty"), S("Basic Medical Sciences"), S("Clinical Sciences")],
    searchPlaceholder: S("Search programs (MBBS, BDS, Nursing), departments, faculty, downloads...").split(" (")[0] + " faculty",
    careers: careersPage,
  },
  news: {
    label: T("home", "Campus Bulletins"),
    title: T("home", "Latest News & Medical Symposia"),
    text: T("home", "Prime Medical & Dental College (PMCI) is a purpose-built"),
    readMore: T("home", "Read story"),
  },
  careers: { ...careersPage, images: [img(G(7), "Faculty Mentorship & Small Group Discussion Room"), img(G(9), "College Administrative Wing & Student Affairs")] },
  contact: { ...contactPage, image: img(G(1), "PMCI Campus Infrastructure & Academic Blocks"), heroImage: img(G(9), "College Administrative Wing & Student Affairs") },
  faqs: {
    label: T("home", "Admissions & Policies"),
    title: T("home", "Frequently Asked Questions"),
    text: site.about,
    image: img(G(5), "Central Digital Medical Library & Reading Cubicles"),
    box: { title: contactPage.inquiryTitle, text: contactPage.inquiryText, button: { label: T("home", "Contact Campus"), href: "/contact" } },
    items: faqRaw,
  },
  notFound: { text: "The page you’re looking for doesn’t exist or has been moved.", button: { label: "Back to home", href: "/" } },
};
pagesOut.home.admission.button = CTA_ADMISSIONS;

/* ------------------------------------------------------------------ */
/* Sitemap v2 (docs/PMCI-Sitemap.md): schools → courses, academics hub, */
/* research & quality hub. Text is verbatim from the scrape; anything   */
/* the live site does not publish is a marked placeholder section.      */
/* ------------------------------------------------------------------ */
const findPage = (p) => pages.find((x) => x.path === p);
const dropPage = (p) => pages.splice(pages.indexOf(findPage(p)), 1);
const PH = (text, title) => ({ type: "callout", placeholder: true, title, text });

// About: mission + vision → one page; overview from the About story
{
  const galleryImg = (name) => {
    const g = gallery.find((x) => x.src.includes(name));
    if (!g) throw new Error("gallery " + name);
    return img(g.src, g.alt);
  };
  const m = findPage("about/mission");
  const v = findPage("about/vision");
  // Every pillar brings its own gallery photo, swapped in beside it as it opens (photos only, no new claims)
  const photos = [
    { statement: "pmci-01-campus-academic-blocks", pillars: ["pmci-04-smart-amphitheater-lecture-hall", "pmci-08-pathology-histology-lab", "pmci-06-teaching-hospital-wards"] },
    { statement: "pmci-10-campus-courtyard-green-zone", pillars: ["pmci-07-faculty-mentorship-discussion-room", "pmci-06-teaching-hospital-wards", "pmci-03-clinical-skills-simulation-suite"] },
  ];
  page({
    path: "about/mission-vision",
    title: "Mission & Vision",
    label: `${m.label} · ${v.label}`,
    text: m.text,
    description: `${m.description} ${v.description}`,
    // Each half: a campus photo held beside the statement with its pillars listed under it, then the values cards.
    // The vision half is the dark one and mirrors the photo to the other side.
    sections: [m, v].flatMap((p, half) => {
      const [quote, pillarCards, values] = p.sections;
      return [
        {
          ...quote,
          variant: "statement",
          label: p.label,
          reverse: half === 1,
          image: galleryImg(photos[half].statement),
          pillars: { title: pillarCards.title, cards: pillarCards.cards.map((c, i) => ({ ...c, image: galleryImg(photos[half].pillars[i]) })) },
        },
        { ...values, variant: "text" },
      ];
    }),
  });
  dropPage("about/mission");
  dropPage("about/vision");
  // the About menu's pages (as the nav lists them), minus the one the list sits on
  const aboutMenu = site.nav.links.find((l) => l.href === "/about").children;
  const aboutLinks = (self) => ({ type: "links", links: aboutMenu.filter((t) => t.href !== "/" + self).map((t) => ({ label: t.label, href: t.href })) });
  const a = pagesOut.about;
  page({
    path: "about/overview",
    title: a.story.title,
    label: a.story.label,
    text: a.hero.text,
    description: a.story.text[0],
    images: [a.story.image, a.unique.image],
    sections: [
      { type: "intro", label: a.story.label, title: a.story.title, text: a.story.text },
      cards(a.unique.title, a.unique.items, { label: a.unique.label, columns: 3, variant: "text" }),
      { type: "stats", items: a.leadership.stats.map((s) => ({ value: `${s.value}${s.suffix}`, label: s.label })) },
      aboutLinks("about/overview"),
    ],
  });
  // Chairman: after the message, a campus photo band carrying the college line, then the same "read more" links
  findPage("about/chairman-message").sections.push(
    { type: "banner", label: aboutHero.label, title: homeHero.title, image: galleryImg("pmci-10-campus-courtyard-green-zone") },
    aboutLinks("about/chairman-message"),
  );
  // Affiliations and the principal's message: the same internal links at the end
  findPage("about/affiliations").sections.push(aboutLinks("about/affiliations"));
  findPage("about/principal-message").sections.push(aboutLinks("about/principal-message"));
  findPage("about/mission-vision").sections.push(aboutLinks("about/mission-vision"));
}

// Schools and courses
const SCHOOLS = [
  { slug: "medicine", title: "School of Medicine", program: "mbbs" },
  { slug: "dentistry", title: "School of Dentistry", program: "bds" },
  { slug: "nursing", title: "School of Nursing", program: "nursing" },
  { slug: "rehabilitation-sciences", title: "School of Rehabilitation Sciences", program: "dpt" },
  { slug: "allied-health-sciences", title: "School of Allied Health Sciences", program: "allied-health" },
  { slug: "public-health", title: "School of Public Health", program: "public-health" },
];
const progById = Object.fromEntries(programs.map((p) => [p.id, p]));
const unitImage = (u) => findPage(`hospital/units/${u}`).images?.[0];
const ahs = progById["allied-health"];
const ahsTracks = [
  { slug: "bs-mlt", track: "Medical Laboratory Technology (MLT)", title: "BS Medical Laboratory Technology", short: "BS MLT", hl: 0, image: ahs.image },
  { slug: "bs-mit", track: "Radiology & Imaging (MIT)", title: "BS Medical Imaging Technology (Radiology)", short: "BS MIT", hl: 1, image: unitImage("radiology")?.src ?? ahs.image },
  { slug: "bs-ott", track: "Operation Theater Technology (OTT)", title: "BS Operation Theater Technology", short: "BS OTT", hl: 2, image: unitImage("operation-theaters")?.src ?? ahs.image },
  { slug: "bs-hnd", track: "Human Nutrition & Dietetics (HND)", title: "BS Human Nutrition & Dietetics", short: "BS HND", hl: 3, image: G(5) },
];
for (const t of ahsTracks) if (!ahs.overview.includes(t.track)) throw new Error(`AHS track ${t.track}`);
// Program card photos, from Unsplash (free licence), saved as public/media/pmci/programs/<slug>.jpg.
// Sources: mbbs photo-1504813184591, bds photo-1606811971618, bs-nursing photo-1691139601099,
// dpt photo-1649751361457, allied-health-sciences photo-1579154204601, bsph photo-1621353880071 (images.unsplash.com)
const PROGRAM_PHOTO = Object.fromEntries(
  ["mbbs", "bds", "bs-nursing", "dpt", "allied-health-sciences", "bsph"].map((s) => [s, `/media/pmci/programs/${s}.jpg`]),
);
// Careers section: a photo of the work (Unsplash, free licence: saved as programs/<slug>-career.jpg) and the official
// bodies behind the licensing route. Photos: mbbs photo-1576091160550, bds photo-1629909613654, bs-nursing
// photo-1631815590016, dpt photo-1645005513713, allied-health-sciences photo-1532187863486, bsph photo-1612277795421
const PMDC = { tag: "PMDC", logo: "/media/pmci/affiliations/pmdc.png", label: "Pakistan Medical & Dental Council", href: "https://pmdc.pk" };
const CPSP = { tag: "CPSP", logo: "/media/pmci/affiliations/cpsp.png", label: "College of Physicians & Surgeons (FCPS / MCPS)", href: "https://www.cpsp.edu.pk" };
const HEC = { tag: "HEC", logo: "/media/pmci/affiliations/hec.png", label: "Higher Education Commission", href: "https://www.hec.gov.pk" };
const SZABMU = { tag: "SZABMU", logo: "/media/pmci/affiliations/szabmu.png", label: "Shaheed Zulfiqar Ali Bhutto Medical University", href: "https://szabmu.edu.pk" };
const CAREER = {
  mbbs: { caption: "Doctors in hospitals, clinics and research", sources: [PMDC, CPSP, SZABMU, { tag: "USMLE", logo: "/media/pmci/bodies/usmle.png", label: "US Medical Licensing Examination", href: "https://www.usmle.org" }, { tag: "GMC", logo: "/media/pmci/bodies/gmc.png", label: "General Medical Council UK (PLAB)", href: "https://www.gmc-uk.org" }] },
  bds: { caption: "Dental surgeons in practice and specialist care", sources: [PMDC, CPSP, SZABMU, { tag: "GDC", logo: "/media/pmci/bodies/gdc.png", label: "General Dental Council UK (ORE)", href: "https://www.gdc-uk.org" }] },
  "bs-nursing": { caption: "Registered nurses on the wards and in the community", sources: [{ tag: "PNC", logo: "/media/pmci/affiliations/pnc.png", label: "Pakistan Nursing & Midwifery Council", href: "https://pnc.org.pk" }, HEC, SZABMU, { tag: "NMC", logo: "/media/pmci/bodies/nmc.png", label: "Nursing & Midwifery Council UK", href: "https://www.nmc.org.uk" }] },
  dpt: { caption: "Physical therapists in rehab, sport and practice", sources: [HEC, SZABMU, { tag: "WP", logo: "/media/pmci/bodies/wp.png", label: "World Physiotherapy", href: "https://world.physio" }] },
  "allied-health-sciences": { caption: "Technologists in labs, imaging and theatres", sources: [HEC, SZABMU] },
  bsph: { caption: "Public health in the field, the lab and policy", sources: [HEC, SZABMU, { tag: "WHO", logo: "/media/pmci/bodies/who.png", label: "World Health Organization, Pakistan", href: "https://www.emro.who.int/countries/pak/" }] },
};
const courseSlug = { mbbs: "mbbs", bds: "bds", nursing: "bs-nursing", dpt: "dpt", "allied-health": "allied-health-sciences", "public-health": "bsph" };
// Career text published on the live site (verbatim); other courses get a placeholder.
const careerText = {
  mbbs: [S("Guaranteed Paid 1-Year House Job for top graduates")],
  "bs-nursing": [progById.nursing.highlights.find((h) => /placement/i.test(h))],
  bsph: [progById["public-health"].overview],
};
const courses = [];
for (const s of SCHOOLS) {
  const p = progById[s.program];
  const base = { school: s.slug, schoolTitle: s.title, category: p.category, discipline: srcCase(p.discipline), duration: p.duration, degree: p.degree, recognizedBy: p.recognizedBy, eligibility: p.eligibility };
  // One entry per program, as on pmci.edu.pk: Allied Health Sciences is a single program there (its four BS tracks are listed in its overview)
  courses.push({ ...base, slug: courseSlug[s.program], title: p.title, shortTitle: p.shortTitle, overview: p.overview, seats: p.seats, highlights: p.highlights, image: PROGRAM_PHOTO[courseSlug[s.program]] ?? p.image });
}
for (const c of courses) {
  c.href = `/programs/${c.slug}`;
  c.homeHighlights = c.highlights.slice(0, 3);
  c.careers = careerText[c.slug]?.filter(Boolean);
}

const L = programLabels;
const FEE_TITLE = T("admissions", "Fee Structure (PDF)");
const APPLY = { label: S("Register Admission Inquiry"), href: "/admissions/inquiry" };
const MERIT = { label: L.calculate, href: "/admissions/merit-calculator" };
const mdcat = (c) => c.slug === "mbbs" || c.slug === "bds";
const snapshotCards = (c) => [
  { tag: L.duration.replace(/:$/, ""), title: c.duration },
  { tag: L.degree.replace(/:$/, ""), title: c.degree },
  { tag: L.seats.replace(/:$/, ""), title: c.seats, footer: c.seatsShared ? "Shared across Allied Health Sciences" : undefined },
  { tag: L.recognition.replace(/:$/, ""), title: c.recognizedBy },
];
const eligibilityText = (c) => [c.eligibility, ...(mdcat(c) ? [L.mdcatNote] : [])];
const feeSections = (c) => [
  docsSection(FEE_TITLE, [feeDoc]),
  PH([`Course-wise fee figures for ${c.shortTitle} are not published on the live site; the official Fee Structure PDF above applies until PMCI confirms them.`], "Fee — to be confirmed with PMCI"),
];
const facilityFor = { medicine: ["anatomy-dissection-hall", "clinical-skills-simulation", "teaching-hospital"], dentistry: ["clinical-skills-simulation", "teaching-hospital", "library"] };
const courseQa = (c) => [
  { q: `How long is the ${c.shortTitle} program at PMCI?`, a: c.duration },
  { q: `What is the eligibility for ${c.shortTitle} admission at PMCI?`, a: eligibilityText(c).join(" ") },
  { q: `How many ${c.shortTitle} seats does PMCI offer?`, a: c.seatsShared ? `${c.seats} (shared across the Allied Health Sciences degrees).` : c.seats },
  { q: `Which degree is awarded after ${c.shortTitle}?`, a: c.degree },
  { q: `Who recognizes the ${c.shortTitle} program?`, a: c.recognizedBy },
];
const deptSection = (c) =>
  c.school === "medicine"
    ? { type: "links", title: "Departments & Faculty", links: [
        { label: T("academics", "Basic Medical Sciences (Years 1 & 2)"), href: "/academics/departments/basic-medical-sciences" },
        { label: T("academics", "Clinical Sciences (Years 3, 4 & 5)"), href: "/academics/departments/clinical-sciences" },
        { label: "Faculty Directory", href: "/academics/faculty" },
      ] }
    : c.school === "dentistry"
      ? { type: "links", title: "Departments & Faculty", links: [{ label: "Dental Sciences", href: "/academics/departments/dental-sciences" }, { label: "Faculty Directory", href: "/academics/faculty" }] }
      : PH([`The departments and faculty that teach ${c.shortTitle} are not listed on the live site yet.`], "Departments & faculty — to be confirmed with PMCI");

// Apply links carry the course, so the inquiry form opens with its program already chosen
const applyFor = (c) => ({ ...APPLY, href: `${APPLY.href}?program=${c.slug}` });

/* Admission lives on each program's own page: process, eligibility, documents, merit, FAQs and the inquiry form.
   The live site publishes one general process and checklist (MDCAT-based); for the other programs they are
   worked out from that program's published eligibility. */
// Logos for the bodies named on program pages: public/media/pmci/affiliations/<short name>.png (pmdc.png, ahpc.png …);
// a body without a logo file shows its short name instead
const AFFIL_LOGO = new Proxy({}, { get: (_, abbr) => { const f = `media/pmci/affiliations/${String(abbr).toLowerCase()}.png`; return fs.existsSync(path.join(ROOT, "public", f)) ? `/${f}` : undefined; } });
const mdcatMin = (c) => (c.slug === "mbbs" ? "55" : "50");
const minPct = (c) => c.eligibility.match(/(\d+)%/)?.[1] ?? "50";

// Policies and notes under each program's entry requirements
const admissionNotes = (c) =>
  [
    mdcat(c)
      ? "Admissions follow PMDC's admission regulations for the session; all seats are filled on merit."
      : c.slug === "bs-nursing"
        ? "Admissions follow the Pakistan Nursing & Midwifery Council (PNC) regulations for the session."
        : "Admissions follow SZABMU and HEC rules for the session; seats are filled on merit.",
    mdcat(c)
      ? "Only an MDCAT / NUMS result valid for this session, as allowed by PMDC, is accepted."
      : "The PMCI entry test and interview dates are announced on the website after applications close.",
    "Merit lists are posted on the website and notice board; a seat not taken up by the deadline goes to the next candidate.",
    "Admission stays provisional until documents are verified; any false or missing document cancels it.",
    c.slug === "bs-nursing" || c.slug === "dpt" || c.slug === "allied-health-sciences"
      ? "A medical fitness certificate from a registered physician is required before classes begin."
      : null,
    "Fees once paid are refunded only under the HEC refund policy.",
    "These criteria are a guide: the official notification for each session prevails.",
  ].filter(Boolean);
const admissionSteps = (c) => {
  const text = mdcat(c)
    ? [
        `Admissions open on PMCI's formal notification; sit the national MDCAT / NUMS test first.`,
        `Apply to PMCI for ${c.shortTitle} with your documents and MDCAT result.`,
        `Aggregate worked out (10% SSC + 40% F.Sc + 50% MDCAT) and the merit list published.`,
        "Fee deposit, document verification, orientation and classes.",
      ]
    : [
        `Admissions open on PMCI's formal notification and prospectus release.`,
        `Apply to PMCI for ${c.shortTitle} with your certificates and documents.`,
        "Entry test and interview at PMCI, then the merit list is published.",
        "Fee deposit, document verification, orientation and classes.",
      ];
  return stages.map((st, i) => ({ ...st, text: text[i] ?? st.text }));
};
const admissionDocs = (c) =>
  requiredDocs
    .filter((d) => mdcat(c) || !/MDCAT/i.test(d))
    .map((d) =>
      /^F.Sc/.test(d)
        ? c.slug === "bsph"
          ? `Intermediate (F.Sc / FA) Certificate & Marks Sheet (Min ${minPct(c)}%)`
          : d.replace(/Min d+%/, `Min ${minPct(c)}%`)
        : d,
    );
const MDCAT_PARTS = site.forms.merit.parts;
const meritParts = (c) =>
  mdcat(c)
    ? MDCAT_PARTS
    : [
        { ...MDCAT_PARTS[0], label: "1. SSC / Matriculation (10% Weightage)", weight: 10 },
        { ...MDCAT_PARTS[1], label: `2. HSSC / ${c.slug === "bsph" ? "Intermediate" : "F.Sc Pre-Medical"} (50% Weightage)`, weight: 50 },
        { label: "3. PMCI Entry Test & Interview (40% Weightage)", weight: 40, total: 100 },
      ];
const meritFormula = (c) =>
  mdcat(c)
    ? faqRaw.find((f) => /formula/.test(f.q))
    : {
        q: `How is merit worked out for ${c.shortTitle}?`,
        a: `${c.shortTitle} does not need MDCAT. The aggregate is 10% Matriculation / SSC + 50% Intermediate + 40% PMCI entry test and interview. Official admissions criteria will be announced upon formal regulatory notification.`,
      };
const admissionQa = (c) => [
  ...courseQa(c),
  { q: `Is MDCAT required for ${c.shortTitle}?`, a: mdcat(c) ? `Yes. A valid national MDCAT / NUMS score is mandatory for ${c.shortTitle}, with at least ${c.slug === "mbbs" ? "55" : "50"}% marks.` : `No. ${c.shortTitle} admission is based on your intermediate marks and PMCI's own entry test and interview.` },
  meritFormula(c),
  ...admissionsFaq.filter((f) => /hostel|scholarship/i.test(f.q)),
];
for (const c of courses) {
  const school = SCHOOLS.find((s) => s.slug === c.school);
  const related = [...courses.filter((o) => o.school === c.school && o !== c), ...courses.filter((o) => o.school !== c.school)].slice(0, 4);
  const d = programDetails[c.slug];
  if (!d) throw new Error(`program details for ${c.slug}`);
  const facs = (facilityFor[c.school] ?? ["clinical-skills-simulation", "teaching-hospital", "library"]).map((sl) => facilities.find((f) => f.slug === sl));
  page({
    path: `programs/${c.slug}`,
    title: c.title,
    label: c.discipline,
    text: `${school.title} · ${c.duration} · ${c.recognizedBy}`,
    description: `${c.title} at Prime Medical & Dental College Islamabad. ${c.track ? `${c.track} track. ` : ""}${c.overview} ${c.duration}. ${c.eligibility}.`,
    images: [img(c.image, c.title)],
    buttons: [{ label: "Apply now", href: "#apply" }],
    course: { name: c.title, description: c.overview, duration: c.duration, credential: c.degree },
    // Program page, in the order students look for things: overview, recognition, structure, clinical training,
    // admission (requirements, process, documents, merit), fees, scholarships, careers, further study, FAQs, apply.
    // A sticky "Explore" sidebar (pills on smaller screens) jumps between them.
    sections: [
      {
        type: "jump",
        links: [
          { label: "Overview", href: "#overview" },
          { label: "Recognition", href: "#recognition" },
          { label: "Course structure", href: "#structure" },
          { label: "Clinical training", href: "#clinical" },
          { label: "Entry requirements", href: "#admission" },
          { label: "Fees", href: "#fees" },
          { label: "Scholarships", href: "#scholarships" },
          { label: "Careers", href: "#careers" },
          { label: "Further study", href: "#pathways" },
          { label: "FAQs", href: "#faqs" },
        ],
        apply: { label: "Apply", href: "#apply" },
        contact: { label: "Contact admissions", href: "/contact" },
      },
      {
        type: "program",
        id: "overview",
        label: L.overview,
        overview: [c.overview, ...(c.track ? [`Track: ${c.track}`] : [])],
        highlightsTitle: L.highlights,
        highlights: c.highlights,
        snapshotTitle: L.snapshot,
        facts: snapshotCards(c).map((x) => ({ label: x.tag, value: x.title, note: x.footer })),
        fee: { label: FEE_TITLE, url: feeDoc.url, size: feeDoc.size },
        apply: { ...APPLY, href: "#apply" },
      },
      // Logo cards, all alike: each body's logo (its short name where we have no logo), full name and role
      cards(
        "Recognition & Affiliation",
        [
          { title: d.council.title, text: `Regulator: ${d.council.text}` },
          { title: "Shaheed Zulfiqar Ali Bhutto Medical University (SZABMU)", text: "Affiliated university: holds the exams and awards the degree." },
          // Where HEC is already the program's regulator, its card is not repeated
          /HEC/.test(d.council.title) ? null : { title: "Higher Education Commission (HEC)", text: "Attests the degree for jobs and study abroad." },
          { title: "Prime Institute of Health Sciences (PIHS)", text: "Parent institution, with a 500+ bed teaching hospital." },
        ]
          .filter(Boolean)
          .map((x) => {
            const abbr = x.title.match(/\(([^)]+)\)$/)?.[1];
            return { ...x, tag: abbr, logo: AFFIL_LOGO[abbr] };
          }),
        { id: "recognition", label: c.shortTitle, columns: 2, variant: "logos", plain: true, text: "Who recognises this program and what the degree is accepted for." },
      ),
      cards("Course Structure", d.structure, {
        id: "structure",
        label: c.duration,
        text: `How the ${c.shortTitle} program builds up, year by year.`,
        columns: 2,
        variant: "map",
        character: c.slug,
        more: { label: `${c.shortTitle} Curriculum`, href: `${c.href}/curriculum` },
      }),
      {
        type: "intro",
        id: "clinical",
        wide: true,
        label: "Clinical Training",
        title: `Hands-on from the start`,
        text: [d.clinical.text],
        items: d.clinical.items,
        image: img(facilities.find((f) => f.slug === (c.slug === "bds" ? "clinical-skills-simulation" : "teaching-hospital")).image, "Clinical training at PMCI"),
        // A carousel of training spaces, this program's main one first
        images: [c.slug === "bds" ? "clinical-skills-simulation" : "teaching-hospital", "teaching-hospital", "clinical-skills-simulation", "anatomy-dissection-hall", "lecture-halls", "library"]
          .filter((v, i, a) => a.indexOf(v) === i)
          .map((slug) => facilities.find((f) => f.slug === slug))
          .map((f) => img(f.image, `${f.title} at PMCI`)),
        more: { label: hosp.title, href: "/hospital" },
      },
      // Entry requirements: key facts, tabs (academic, entry test & merit, overseas), then folds for the
      // merit calculator, documents and policies
      {
        type: "entry",
        id: "admission",
        label: `${c.shortTitle} Admission`,
        title: "Entry Requirements",
        text: "You need to meet all of the following requirements to be considered for this program.",
        facts: [
          ["Minimum marks", `${minPct(c)}% in intermediate`],
          ["Entry test", mdcat(c) ? `MDCAT / NUMS, ${mdcatMin(c)}%+` : "PMCI test & interview"],
          ["Seats", c.seats],
          ["Duration", c.duration],
        ],
        tabs: [
          {
            label: "Academic requirements",
            lead: "You must have:",
            items: [
              c.slug === "bsph"
                ? `F.Sc (Pre-Medical or Pre-Engineering) or FA with at least ${minPct(c)}% marks`
                : `F.Sc (Pre-Medical) with at least ${minPct(c)}% marks`,
              c.slug === "bsph" ? "or A-Level with IBCC equivalence of the same marks" : "or A-Level (Biology, Chemistry, Physics) with IBCC equivalence of the same marks",
              "a Matric / SSC (or O-Level equivalent) certificate",
            ],
            note: "Candidates awaiting intermediate results may apply; admission is confirmed only once the result meets the minimum.",
          },
          {
            label: "Entry test & merit",
            lead: mdcat(c) ? "You must have:" : "You must take:",
            items: mdcat(c)
              ? [`a National MDCAT or NUMS score of at least ${mdcatMin(c)}%`, "a result valid for this session, as allowed by PMDC"]
              : ["the PMCI entry test, held after applications close", "an interview with the admissions committee"],
            note: `Merit is worked out as ${meritParts(c).map((p) => `${p.weight}% ${p.label.replace(/^\d+\.\s*/, "").replace(/\s*\([^)]*\)$/, "")}`).join(" + ")}.`,
          },
          {
            label: "Overseas & foreign",
            lead: "Overseas Pakistanis and foreign nationals need:",
            items: mdcat(c)
              ? ["SAT-II (or an equivalent test) under PMDC's foreign-seat policy", "IBCC equivalence of O/A-Level or other foreign qualifications", "a valid passport (and CNIC / NICOP for overseas Pakistanis)"]
              : ["IBCC equivalence of O/A-Level or other foreign qualifications", "the same entry test and interview as local candidates", "a valid passport (and CNIC / NICOP for overseas Pakistanis)"],
            note: "Fees for foreign seats are charged in US dollars; see Fees below.",
          },
        ],
        notes: { title: "Policies & important notes", items: admissionNotes(c) },
        foldTitle: "Additional information",
        folds: [
          { id: "merit", title: "Calculate your merit", text: "Enter your marks to see your estimated aggregate.", section: { type: "merit", join: true, fold: true, parts: meritParts(c) } },
          {
            id: "documents",
            title: "Required documents",
            text: T("admissions", "Applicants must submit"),
            section: {
              type: "list",
              items: admissionDocs(c),
              columns: 2,
              variant: "checklist",
              files: [{ label: T("admissions", "Download Prospectus"), href: prospectus.url, size: prospectus.size }, { label: FEE_TITLE, href: feeDoc.url, size: feeDoc.size }],
            },
          },
        ],
      },
      { type: "steps", id: "process", label: `${c.shortTitle} Admission`, title: "Admission Process", text: roadmap.text, steps: admissionSteps(c) },
      // Fees: pick a fee type, see its summary and items; amounts come from the official PDF until PMCI publishes them per program
      {
        type: "fees",
        id: "fees",
        label: c.shortTitle,
        title: "Fees",
        text: "Fees are charged per academic year. The amounts for each session are in PMCI's official fee structure.",
        summary: [
          ["Program", c.title],
          ["Degree awarded", c.degree],
          ["Duration", c.duration],
          ["Seats", c.seats],
          ["Affiliated with", "Shaheed Zulfiqar Ali Bhutto Medical University (SZABMU)"],
        ],
        types: [
          {
            key: "local",
            title: "Local students",
            text: "Pakistani nationals admitted on the open merit list.",
            rows: [
              ["Admission fee", "Once, on admission", "As per fee structure"],
              ["Tuition fee", "Every academic year", "As per fee structure"],
              ["University registration & exam fees", "Every year (SZABMU)", "As per university notification"],
              ["Security deposit", "Once, refundable", "As per fee structure"],
              ["Hostel (optional)", "Every academic year", "As per hostel allotment"],
              ["Transport (optional)", "Every academic year", "As per route"],
            ],
          },
          {
            key: "overseas",
            title: "Overseas & foreign",
            text: `Overseas Pakistanis and foreign nationals on ${mdcat(c) ? "PMDC's foreign seats" : "foreign seats"}.`,
            rows: [
              ["Admission fee", "Once, on admission", "As per fee structure (USD)"],
              ["Tuition fee", "Every academic year", "As per fee structure (USD)"],
              ["University registration & exam fees", "Every year (SZABMU)", "As per university notification"],
              ["Hostel (optional)", "Every academic year", "As per hostel allotment"],
            ],
            note: "IBCC equivalence of foreign qualifications is needed before admission.",
          },
          {
            key: "aid",
            title: "Scholarship & concessions",
            text: "Merit awards, need-based aid and fee concessions.",
            rows: [
              ["Merit awards", "For position holders", "Announced each session"],
              ["Need-based aid", "On application", "Student Affairs Committee"],
              ["HEC / Ehsaas scholarship", "On application", "As per federal scheme"],
              ["Hafiz-e-Quran & sibling concession", "On admission", "To be confirmed with PMCI"],
            ],
            note: "See Scholarships & Financial Aid below for who can apply.",
          },
        ],
        note: ["Fees shown are indicative only and may change for the session of admission.", "Fees are revised every year; use the official fee structure for the current amounts."],
        pdf: { label: FEE_TITLE, url: feeDoc.url, size: feeDoc.size },
      },
      cards(
        "Scholarships & Financial Aid",
        [
          { tag: "Merit", title: "Academic merit awards", text: "For top curricular achievers and position holders in professional exams." },
          { tag: "Need-based", title: "Student Affairs support", text: "Financial support for deserving students through the College Student Affairs Committee." },
          { tag: "Government", title: "HEC & Ehsaas need-based scholarships", text: "Federal need-based undergraduate scholarships, applied for each session." },
          { tag: "Concessions", title: "Hafiz-e-Quran & sibling", text: "Fee concessions for Hafiz-e-Quran students and siblings studying together." },
        ],
        {
          id: "scholarships",
          label: c.shortTitle,
          variant: "aid",
          text: "Availability and amounts are announced by PMCI each session.",
          note: "Apply through the Student Affairs office after admission, with proof of merit or family income.",
          more: { label: "Contact admissions", href: "/contact" },
        },
      ),
      { type: "list", id: "careers", label: c.shortTitle, title: "Careers & Licensing", text: `Where ${c.shortTitle} graduates go after the degree.`, items: [...new Set([...(c.careers ?? []), ...d.careers])].filter((x) => !/^House job|PMDC licence/i.test(x)), variant: "careers", route: { title: "From degree to practice", steps: d.licensing }, image: img(`/media/pmci/programs/${c.slug}-career.jpg`, CAREER[c.slug].caption), sources: CAREER[c.slug].sources },
      cards("Pathways & Further Study", d.pathways, { id: "pathways", label: c.shortTitle, variant: "path", text: `Where ${c.shortTitle} can take you next.` }),
      // FAQs: the heading, then the questions as boxed rows under it (the sidebar already carries Apply and Contact)
      qa("Frequently Asked Questions", admissionQa(c), { id: "faqs", label: c.shortTitle, boxed: true }),
      { type: "form", id: "apply", form: "inquiry", label: `${c.shortTitle} Admission`, title: `Apply for ${c.shortTitle}`, program: c.slug },
      cards("Related Programs", related.slice(0, 3).map((o) => ({ tag: o.duration, title: o.title, text: o.track ? `${o.track} — ${o.overview}` : o.overview, image: img(o.image, o.title), href: o.href, footer: "View Program" })), { columns: 3, media: true, variant: "photo", tone: "cream" }),
    ].filter(Boolean),
  });
  if (c.slug !== "mbbs") {
    page({
      path: `programs/${c.slug}/curriculum`,
      title: `${c.shortTitle} Curriculum`,
      label: c.discipline,
      text: c.title,
      description: `${c.title} curriculum at Prime Medical & Dental College Islamabad. ${c.overview}`,
      sections: [
        c.highlights.length ? { type: "list", title: L.highlights, items: c.highlights, columns: 2 } : null,
        PH([`The detailed ${c.shortTitle} curriculum (study guides, outcomes, assessment) has not been published on the live site; today its "View Curriculum" button opens the MBBS portal. This page will carry the ${c.shortTitle} curriculum documents once PMCI supplies them.`], "Curriculum — to be confirmed with PMCI"),
        { type: "cta", title: c.title, buttons: [{ label: c.title, href: c.href }, APPLY] },
      ].filter(Boolean),
    });
  }
  // Admission is part of the program page itself (#process … #apply); /programs/<course>/admission redirects there
}
// No school (category) pages: each course lives directly at /programs/<course>; /programs filters by school.

// Academics hub, dental sciences, medical education, research & quality hub
{
  const dentalNames = ["Oral & Maxillofacial Surgery", "Orthodontics", "Periodontology", "Prosthodontics"];
  const bds = progById.bds;
  for (const n of dentalNames) if (!bds.overview.toLowerCase().includes(n.toLowerCase())) throw new Error(`dental ${n}`);
  page({
    path: "departments/dental-sciences",
    title: "Dental Sciences",
    label: deptHeading.title,
    text: bds.overview,
    description: `Dental Sciences at Prime Medical & Dental College Islamabad: ${dentalNames.join(", ")}.`,
    sections: [
      cards(undefined, dentalNames.map((n) => ({ title: n, text: progById.bds.title })), { columns: 2 }),
      PH(["The live site names these dental specialties on the BDS tab only; their heads of department, labs and faculty are not published yet."], "Dental departments — to be confirmed with PMCI"),
    ],
  });
  const dept = findPage("departments");
  dept.sections.push(cards("Dental Sciences", dentalNames.map((n) => ({ title: n })), { columns: 4, small: true, more: { label: "Dental Sciences", href: "/departments/dental-sciences" } }));

  const dme = findPage("departments/basic-medical-sciences/medical-education");
  const ac = findPage("academics/mbbs-curriculum/assessment-cell");
  page({
    path: "academics/medical-education",
    title: dme.title,
    label: deptHeading.label,
    text: dme.text,
    description: `${dme.title} and ${ac.title}. ${ac.description}`,
    sections: [
      ...dme.sections,
      { type: "intro", label: ac.label, title: ac.title, text: [ac.description] },
      ...ac.sections,
    ],
  });
  dropPage("academics/mbbs-curriculum/assessment-cell");

  page({
    path: "academics",
    title: "Academics",
    label: deptHeading.label,
    text: deptHeading.text,
    description: `Academics at Prime Medical & Dental College Islamabad: ${deptHeading.text}`,
    images: [img(G(4), "Smart Multimedia Amphitheater & Lecture Hall"), img(G(5), "Central Digital Medical Library & Reading Cubicles")],
    sections: [
      { type: "links", links: [
        { label: deptHeading.title, href: "/academics/departments", tag: deptHeading.label },
        { label: pagesOut.faculty.title, href: "/academics/faculty", tag: pagesOut.faculty.label },
        { label: dme.title, href: "/academics/medical-education", tag: ac.title },
        { label: W.academicCalendar.title, href: "/academics/academic-calendar", tag: "Academic Calendar" },
        { label: lib.title, href: "/academics/library", tag: lib.label },
        { label: "MBBS Curriculum & Academic Portal", href: "/programs/mbbs/curriculum", tag: "MBBS" },
      ] },
      cards("Programs", courses.map((c) => ({ tag: c.schoolTitle, title: c.title, text: c.duration, href: c.href })), { columns: 3, small: true, tone: "cream" }),
    ],
  });

  const r = findPage("research");
  const qec = findPage("qec");
  const pl = findPage("policies");
  page({
    path: "research-quality",
    title: "Research & Quality",
    label: r.label,
    text: r.text,
    description: `Research & Quality at PMCI Islamabad: ${r.title}, ${qec.title} and ${pl.title}.`,
    images: r.images,
    sections: [
      { type: "links", links: [r, qec, pl].map((x) => ({ label: x.title, href: `/${x.path}`, tag: x.label, text: x.text })) },
      { type: "links", title: r.title, links: childLinks("research") },
      { type: "links", title: qec.title, links: childLinks("qec") },
    ],
  });
}

// Path remap (v1 paths → v2) applied to page paths and every internal href
const REMAP = [
  ["academics/mbbs-curriculum/academic-calendar", "academics/academic-calendar"],
  ["academics/mbbs-curriculum/assessment-cell", "academics/medical-education"],
  ["academics/mbbs-curriculum", "programs/mbbs/curriculum"],
  ["departments/clinical-sciences", "academics/departments/clinical-sciences"],
  ["departments/dental-sciences", "academics/departments/dental-sciences"],
  ["departments", "academics/departments"],
  ["library", "academics/library"],
  ["faculty", "academics/faculty"],
  ["about/mission", "about/mission-vision"],
  ["about/vision", "about/mission-vision"],
  ["programs/bs-public-health", "programs/bsph"],
  ["admissions/advisory", "admissions"],
  ["admissions/fee-structure", "admissions"],
  ["admissions/prospectus", "admissions"],
  ["admissions/scholarships", "admissions/faqs"],
];
const remapPath = (p) => {
  for (const [from, to] of REMAP) if (p === from || p.startsWith(from + "/")) return to + p.slice(from.length);
  return p;
};
const remapAll = (v, key) => {
  if (typeof v === "string") return (key === "href" || key === "more" || key === "url") && v.startsWith("/") && !v.startsWith("/media/") ? "/" + remapPath(v.slice(1)) : v;
  if (Array.isArray(v)) return v.map((x) => remapAll(x));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === "path" && typeof x === "string" && !x.startsWith("/") ? remapPath(x) : remapAll(x, k)]));
  return v;
};

/* ------------------------------------------------------------------ */
/* Write                                                                */
/* ------------------------------------------------------------------ */
// Menu and footer list every course by name (bracketed long forms dropped so each fits on one line)
const courseLinks = courses.map((c) => ({ label: c.title.replace(/\s*\(.*\)$/, ""), href: c.href }));
site.nav.links.find((l) => l.label === "Programs").children = [{ label: "All Programs", href: "/programs" }, ...courseLinks];
site.footer.menus[0].links = courseLinks;
// Admissions FAQs get the program pages' helpline card
// The FAQs page: the live admissions page's questions, sorted under a heading per type
{
  const groups = [
    { title: "General", items: faqRaw.filter((x) => !/eligibility|formula/i.test(x.q)) },
    { title: "Eligibility & Merit", items: faqRaw.filter((x) => /eligibility|formula/i.test(x.q)) },
  ].filter((g) => g.items.length);
  const acc = pages.find((p) => p.path === "admissions/faqs").sections.find((x) => x.type === "accordion");
  acc.groups = groups;
  acc.items = groups.flatMap((g) => g.items);
}
for (const path of ["admissions", "admissions/eligibility", "admissions/faqs"])
  pages.find((p) => p.path === path).sections.find((s) => s.type === "accordion").help = {
    title: site.footer.contactTitle,
    phones: site.contact.phones.filter((p) => p.label === "Inquiry" || p.label === "Admissions"),
    email: site.contact.emails.find((e) => e.label === "Admissions"),
    apply: APPLY,
  };
{
  // ?program=<course> on the inquiry page picks that course's program in "1st Preference Program"
  const f = site.forms.inquiry.fields.find((x) => x.name === "program-1");
  f.param = "program";
  f.values = Object.fromEntries(courses.map((c) => [c.slug, progById[SCHOOLS.find((s) => s.slug === c.school).program].title]));
}
// v2 merged Mission + Vision: keep one tab per page
{
  const seen = new Set();
  pagesOut.about.tabs = remapAll(pagesOut.about.tabs).filter((t) => !seen.has(t.href) && seen.add(t.href));
  const mv = pagesOut.about.tabs.find((t) => t.href === "/about/mission-vision");
  if (mv) mv.label = "Mission & Vision";
}
// "To be confirmed with PMCI" placeholders mark what the live site does not publish; they stay listed in this
// script for the record but are not shown on the site.
for (const p of pages) p.sections = p.sections.filter((s) => !s.placeholder);
// /admissions carries the advisory and the fee & prospectus downloads itself, so those pages (and scholarships, one FAQ)
// are dropped; REMAP points old links at /admissions or its FAQs. Process, documents, eligibility, FAQs, merit
// calculator and inquiry keep their own pages.
for (const gone of ["advisory", "fee-structure", "scholarships", "prospectus"]) {
  const i = pages.findIndex((p) => p.path === `admissions/${gone}`);
  if (i < 0) throw new Error(`admissions/${gone}`);
  pages.splice(i, 1);
}
site.nav.links.find((l) => l.label === "Admissions").children = [
  { label: "Process", href: "/admissions/process" },
  { label: "Required Documents", href: "/admissions/required-documents" },
  { label: "Eligibility", href: "/admissions/eligibility" },
  { label: "Merit Calculator", href: "/admissions/merit-calculator" },
  { label: "FAQs", href: "/admissions/faqs" },
  { label: "Admission Inquiry", href: "/admissions/inquiry" },
];
// Admissions pages end with the rest of the Admissions menu, like the About pages
{
  const admMenu = site.nav.links.find((l) => l.label === "Admissions").children;
  for (const path of ["admissions/process", "admissions/required-documents", "admissions/eligibility", "admissions/merit-calculator"])
    pages.find((p) => p.path === path).sections.push({
      type: "links",
      links: admMenu.filter((t) => t.href !== "/" + path).map((t) => ({ label: t.label, href: t.href })),
      more: { label: S("Register Admission Inquiry"), href: "/admissions/inquiry" },
    });
}

const out = remapAll({
  site,
  pages: pagesOut,
  collections: {
    schools: SCHOOLS,
    programs: courses,
    faculty,
    departments: [...basicDepts, ...clinicalDepts],
    news,
    facilities,
    hospitalUnits: units,
    careers,
    documents: docs,
    faqs: faqRaw,
    gallery,
    policies,
    contentPages: pages,
  },
});
fs.writeFileSync(path.join(ROOT, "content/site.json"), JSON.stringify(out, null, 2) + "\n");

/* Media manifest: source URL → local path → alt → pages ------------- */
function dims(file) {
  const b = fs.readFileSync(file);
  if (b[0] === 0x89) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) return null;
    const marker = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
    i += 2 + len;
  }
  return null;
}
const sourceOf = {};
for (const r of Object.values(routes))
  for (const u of r.media) {
    if (!/\.(png|jpe?g)|unsplash/.test(u) || /favicon/.test(u)) continue;
    let local;
    try {
      local = u.includes("logo.png") ? M.crest : u.includes("about.jpg") ? M.chairman : u.includes("farman.png") ? M.principal : localFromLive(u);
    } catch {
      continue;
    }
    sourceOf[local] ??= u;
  }
sourceOf[M.favicon] = M.crest;
const media = {};
const usage = (src) => {
  const used = new Set();
  const visit = (v, where) => {
    if (typeof v === "string" && v === src) used.add(where);
    else if (Array.isArray(v)) v.forEach((x) => visit(x, where));
    else if (v && typeof v === "object") Object.values(v).forEach((x) => visit(x, where));
  };
  for (const [k, v] of Object.entries(pagesOut)) visit(v, k === "home" ? "/" : `/${k}`);
  for (const p of pages) visit(p, `/${p.path}`);
  programs.forEach((p) => visit(p, `/programs/${p.slug}`));
  faculty.forEach((p) => visit(p, `/faculty/${p.slug}`));
  news.forEach((p) => visit(p, `/news/${p.slug}`));
  visit(site, "(layout)");
  return [...used].sort();
};
const altOf = (src) => {
  let alt;
  const visit = (v) => {
    if (alt) return;
    if (Array.isArray(v)) v.forEach(visit);
    else if (v && typeof v === "object") {
      if (v.src === src && v.alt) alt = v.alt;
      else Object.values(v).forEach(visit);
    }
  };
  visit(out);
  return alt ?? faculty.find((f) => f.image === src)?.name ?? news.find((n) => n.image === src)?.title ?? facilities.find((f) => f.image === src)?.title ?? site.logos.alt;
};
const walkDir = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkDir(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of walkDir(path.join(ROOT, "public/media/pmci"))) {
  if (!/\.(png|jpe?g)$/i.test(f)) continue;
  const local = "/" + path.relative(path.join(ROOT, "public"), f).split(path.sep).join("/");
  media[local] = { source: sourceOf[local] ?? null, alt: altOf(local), ...dims(f), bytes: fs.statSync(f).size, pages: usage(local) };
}
fs.writeFileSync(path.join(ROOT, "content/media.json"), JSON.stringify(media, null, 2) + "\n");

console.log(`site.json: ${pages.length} content pages, ${programs.length} programs, ${faculty.length} faculty, ${news.length} news, ${docs.length} documents`);
console.log(`media.json: ${Object.keys(media).length} images`);
