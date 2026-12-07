# PMCI (pmci.edu.pk) — Proposed Sitemap v2

Revised 7 Dec 2026 after client feedback on v1:
1. Show it as a hierarchy chart (Home → main menu → pages).
2. PMCI teaches many courses, not only MBBS, so the program hierarchy must be correct.
3. Benchmark other medical and dental colleges.
4. Every course gets its own page.

Image: `docs/PMCI-Sitemap.png` (main hierarchy) and `docs/PMCI-Sitemap-Programs.png` (programs and courses in detail).

---

## 1. What changed from v1, and why

| v1 | v2 |
|---|---|
| "Programs" was a flat list of 6 cards; Allied Health was one page | **6 schools → 9 courses**. Allied Health is split into its 4 BS degrees (MLT, MIT, OTT, HND), each with its own page |
| The MBBS curriculum portal sat at the top level as "Academics", as if it were the whole college | The curriculum portal now lives **under MBBS** (`/programs/medicine/mbbs/curriculum/`). Every other course gets its own Curriculum page |
| Departments only listed the MBBS (basic and clinical) departments | Departments are grouped into Basic Medical Sciences, Clinical Sciences and Dental Sciences |
| 160 pages, many tiny pages | Fewer, stronger pages: about 120, built around a repeatable **course page template** |

**Facts from the live site (crawled 7 Dec 2026):**
- The site has 6 program tabs: MBBS, BDS, BS Nursing, DPT, Allied Health Sciences and BS Public Health.
- The Allied Health tab names 4 tracks: Medical Laboratory Technology (MLT), Radiology & Imaging (MIT), Operation Theater Technology (OTT) and Human Nutrition & Dietetics (HND).
- **Today every program's "View Curriculum" button opens the MBBS curriculum portal.** That is a bug on the live site, and it is why the courses need separate pages.

**Benchmark** (sitemaps and menus of peer colleges, crawled 7 Dec 2026):

| College | How programs are organised |
|---|---|
| **Riphah International University** (riphah.edu.pk) | Faculty of Health & Medical Sciences → college (IIMC medical, IIDC dental, RCN nursing, rehab and allied health) → a programs page for each college → a detail page for each program. Admissions has separate Dates, Fee Structure, Merit Lists and Process pages |
| **Shifa Tameer-e-Millat University** (stmu.edu.pk) | A separate page for each degree and its curriculum: `/bds-bachelor-of-dental-surgery/`, `/bds-curriculum-and-assessment/`, `/dpt-eligibility-criteria/`, `/mbbs-program-outcomes/`, `/doctor-of-pharmacy/`. Each college also has its own admissions and academic-calendar pages |
| **Islamabad Medical & Dental College** (imdc.edu.pk) | Separate colleges (Medical, Dental, Nursing, Pharmacy), with one page for each department and one faculty page for each department. Also has a study guide, program outcomes, fee structure for each session, research cell, policies and leadership messages |

All three follow the same pattern: **school/college → program → program sub-pages (curriculum, eligibility, fee)**. That is the structure below.

---

## 2. Main menu (level 1)

**Home** → About · Programs · Admissions · Academics · Hospital · Research & Quality · Campus Life · Contact

Utility (top bar and footer): News · Careers · Downloads · Gallery · FAQs · LMS · Search · Privacy Policy · Terms of Service

---

## 3. Full tree

```
/                                            HOME
│
├── /about/                                  About PMCI
│   ├── /about/overview/                     PMCI & PIHS · What makes us unique
│   ├── /about/mission-vision/               Mission & Vision
│   ├── /about/chairman-message/
│   ├── /about/principal-message/
│   └── /about/affiliations/                 SZABMU · PM&DC · HEC · PNC · CPSP · PIHS
│
├── /programs/                               All programs (9 courses, filter by school)
│   ├── /programs/medicine/                  School of Medicine
│   │   └── /programs/medicine/mbbs/                              MBBS
│   │       ├── /curriculum/                 MBBS Curriculum & Academic Portal (see 3a)
│   │       └── /admission/                  Eligibility · Merit · Fee · Seats
│   ├── /programs/dentistry/                 School of Dentistry
│   │   └── /programs/dentistry/bds/                              BDS
│   │       ├── /curriculum/
│   │       └── /admission/
│   ├── /programs/nursing/                   School of Nursing
│   │   └── /programs/nursing/bs-nursing/                         BS Nursing (Generic BSN)
│   │       ├── /curriculum/
│   │       └── /admission/
│   ├── /programs/rehabilitation-sciences/   School of Rehabilitation Sciences
│   │   └── /programs/rehabilitation-sciences/dpt/                Doctor of Physical Therapy
│   │       ├── /curriculum/
│   │       └── /admission/
│   ├── /programs/allied-health-sciences/    School of Allied Health Sciences
│   │   ├── /programs/allied-health-sciences/bs-mlt/              BS Medical Laboratory Technology
│   │   ├── /programs/allied-health-sciences/bs-mit/              BS Medical Imaging Technology (Radiology)
│   │   ├── /programs/allied-health-sciences/bs-ott/              BS Operation Theater Technology
│   │   └── /programs/allied-health-sciences/bs-hnd/              BS Human Nutrition & Dietetics
│   │       (each: /curriculum/ · /admission/)
│   └── /programs/public-health/             School of Public Health
│       └── /programs/public-health/bsph/                         BS Public Health
│           ├── /curriculum/
│           └── /admission/
│
├── /admissions/                             Admissions hub
│   ├── /admissions/process/                 Notification → Application → Merit scrutiny → Session start
│   ├── /admissions/eligibility/             All 9 courses in one comparison table
│   ├── /admissions/merit-calculator/
│   ├── /admissions/fee-structure/
│   ├── /admissions/scholarships/
│   ├── /admissions/prospectus/
│   ├── /admissions/merit-lists/             [+] as on Riphah / STMU
│   ├── /admissions/inquiry/                 Admission inquiry form
│   └── /admissions/faqs/
│
├── /academics/                              Academics hub
│   ├── /academics/departments/
│   │   ├── /basic-medical-sciences/         Anatomy · Physiology · Biochemistry · Pharmacology ·
│   │   │                                    Pathology · Forensic Medicine · Community Medicine · DME
│   │   ├── /clinical-sciences/              Medicine · Surgery · Obs & Gynae · Paediatrics ·
│   │   │                                    Ophthalmology · ENT · Orthopaedics · Anaesthesia
│   │   └── /dental-sciences/                [+] Oral & Maxillofacial Surgery · Orthodontics ·
│   │                                        Periodontology · Prosthodontics (named on the BDS tab)
│   │       (each department: its own page, head of department, labs, faculty)
│   ├── /academics/faculty/                  Faculty directory (filter by school/department)
│   │   └── /academics/faculty/[name]/       One profile per faculty member
│   ├── /academics/medical-education/        Department of Medical Education (DME) · Assessment Cell
│   ├── /academics/academic-calendar/
│   └── /academics/library/                  Digital library · resources · rules & membership
│
├── /hospital/                               Prime Teaching Hospital (500+ beds)
│   ├── /hospital/clinical-training/
│   └── /hospital/units/                     Emergency & Trauma · Operation Theaters · ICU/CCU ·
│                                            NICU/PICU · Radiology · OPD
│
├── /research-quality/                       Research & Quality hub
│   ├── /research/                           Research Cell
│   │   ├── /research/advisory-committee/
│   │   ├── /research/ethical-approval/      IRB / IRC forms
│   │   ├── /research/symposium/
│   │   └── /research/publications/          [+]
│   ├── /qec/                                Quality Enhancement Cell
│   │   ├── /qec/self-assessment-reports/
│   │   └── /qec/proformas/                  7 survey instruments
│   └── /policies/                           Academic · Conduct · Admission · Plagiarism ·
│                                            Research Data · Grievance · Safety & Security
│
├── /campus-life/                            Campus Life hub
│   ├── /campus-life/facilities/             Dissection hall · Skills & simulation · Lecture halls ·
│   │                                        Labs · Academic blocks
│   ├── /campus-life/hostels/
│   ├── /campus-life/transport/
│   ├── /campus-life/societies/              Red Crescent · Literary & Debating · Sports · Arts
│   ├── /campus-life/virtual-tour/
│   └── /campus-life/gallery/
│
├── /contact/                                Location · Helplines · Email · Hours · Map
│   ├── /contact/inquiry/
│   └── /contact/book-a-visit/
│
└── Utility:  /news/[slug]/ · /careers/[slug]/ · /careers/apply/ · /downloads/ · /faqs/ ·
              /lms/ · /search/ · /privacy-policy/ · /terms-of-service/ · /404
```

### 3a. MBBS curriculum portal (only under MBBS)

`/programs/medicine/mbbs/curriculum/` contains:
- Programme Outcomes
- Curriculum Outcomes
- Curriculum Map
- Study Guides: 1st, 2nd, 3rd, 4th and Final Year (one page each)
- Academic Calendar
- Lesson Plans
- Student Selected Components
- Work-Based Assessment
- Assessment Cell
- Clinical Log Books
- Clinical Rotations
- Academic Committees

These items come from the 13 tabs on today's live MBBS portal. Other courses get the same structure once their curriculum documents are supplied.

---

## 4. The 9 courses (every one gets its own page)

| School | Course | Duration | Seats | Degree / recognition | Eligibility (as on live site) |
|---|---|---|---|---|---|
| Medicine | **MBBS** | 5 yrs + 1 yr house job | 100 | MBBS · affiliated with SZABMU | 60% F.Sc Pre-Med / A-Level + 55% MDCAT |
| Dentistry | **BDS** | 4 yrs + 1 yr house job | 50 | BDS · affiliated with SZABMU | 60% F.Sc Pre-Med + 50% MDCAT |
| Nursing | **BS Nursing (Generic BSN)** | 4 yrs + 1 yr internship | 75 | BS Nursing · PNC guidelines | F.Sc Pre-Med, 50% |
| Rehabilitation Sciences | **Doctor of Physical Therapy (DPT)** | 5 yrs | 60 | DPT · HEC | F.Sc Pre-Med, 60% |
| Allied Health Sciences | **BS Medical Laboratory Technology** | 4 yrs (8 sem) | 120 shared across AHS | BS (Hons) · HEC | F.Sc Pre-Med, 50% |
| Allied Health Sciences | **BS Medical Imaging Technology (Radiology)** | 4 yrs (8 sem) | 〃 | BS (Hons) · HEC | 〃 |
| Allied Health Sciences | **BS Operation Theater Technology** | 4 yrs (8 sem) | 〃 | BS (Hons) · HEC | 〃 |
| Allied Health Sciences | **BS Human Nutrition & Dietetics** | 4 yrs (8 sem) | 〃 | BS (Hons) · HEC | 〃 |
| Public Health | **BS Public Health (BSPH)** | 4 yrs | 40 | BS Public Health · HEC | F.Sc Pre-Med / Pre-Eng or FA, 50% |

**Course page template** (same blocks on every course page):
1. Hero: name, school, duration, recognition, Apply and Calculate Merit buttons
2. Overview & objectives
3. Curricular highlights & practical exposure
4. Program snapshot: seats, duration, degree, recognition
5. Eligibility & merit
6. Fee
7. Teaching facilities and hospital exposure
8. Departments & faculty
9. Career pathways
10. Course FAQs
11. Related courses

Sub-pages: `/curriculum/` and `/admission/`.

---

## 5. To confirm with PMCI (content the live site does not have yet)

- Curriculum documents for BDS, BS Nursing, DPT, the 4 AHS degrees and BSPH. Today all of them link to the MBBS portal.
- Whether the 120 AHS seats are shared or split per degree, and whether each AHS degree has its own eligibility.
- The dental departments, and their heads and faculty. The BDS tab names only the 4 specialties shown above.
- Any postgraduate, diploma or short courses. None are on the live site.
- Fee figures for each course. Today there is one Fee Structure PDF.
- The final names of the schools. The live site uses "Medicine Discipline", "Dentistry Discipline", and so on.

---

## 6. Old route → new URL

| Current | New |
|---|---|
| `#/home` | `/` |
| `#/about`, `#/about-pmci` | `/about/`, `/about/overview/` |
| `#/mission`, `#/vision` | `/about/mission-vision/` |
| `#/principal` | `/about/principal-message/` |
| `#/academics` | `/programs/` |
| `#/mbbs-curriculum` | `/programs/medicine/mbbs/curriculum/` |
| `#/faculty` | `/academics/faculty/` |
| `#/admissions` | `/admissions/` |
| `#/hospital` | `/hospital/` |
| `#/campus-life` | `/campus-life/` |
| `#/gallery` | `/campus-life/gallery/` |
| `#/library` | `/academics/library/` |
| `#/research`, `#/research-cell` | `/research/` |
| `#/qec` | `/qec/` |
| `#/policy` | `/policies/` |
| `#/downloads` | `/downloads/` |
| `#/contact` | `/contact/` |
| `#/lms` | `/lms/` |

Hash URLs never reach the server, so use history-mode routing plus a small client script that rewrites old `#/x` links.

---

## 7. Page count (about 120)

| Group | Pages |
|---|---|
| Home + About | 6 |
| Programs: hub + 6 schools + 9 courses + 18 course sub-pages | 34 |
| MBBS curriculum portal | 17 |
| Admissions | 10 |
| Academics: hub, 3 department groups + ~20 departments, faculty directory, DME, calendar, library | ~28 (+ faculty profiles) |
| Hospital | 3 (+ units) |
| Research & Quality | ~10 |
| Campus Life | 7 |
| Contact | 3 |
| Utility | ~10 (+ news and career items) |
