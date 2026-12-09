/*
 * Program page content that pmci.edu.pk does not publish: recognition, year-by-year structure, clinical training,
 * careers and further study for each program. Written from the usual pattern of these degrees in Pakistan
 * (PMDC / PNC / HEC frameworks); every item here should be confirmed with PMCI before launch.
 * Keyed by program slug.
 */
export const programDetails = {
  mbbs: {
    council: { tag: "Regulator", title: "Pakistan Medical & Dental Council (PMDC)", text: "Registers the college and licenses MBBS graduates." },
    structure: [
      { tag: "Year 1", title: "Foundation of basic sciences", items: ["Anatomy", "Physiology", "Biochemistry", "Islamiat & Pakistan Studies"], footer: "1st Professional Exam", other: ["Behavioural Sciences", "Medical ethics", "Communication skills"],
        modules: [{ name: "Foundation I", from: 0, to: 1 }, { name: "Blood & Immunology I", from: 2, to: 2 }, { name: "Musculoskeletal I", from: 4, to: 5 }, { name: "Cardiovascular I", from: 6, to: 6 }, { name: "Respiratory I", from: 7, to: 7 }] },
      { tag: "Year 2", title: "Systems-based basic sciences", items: ["Anatomy", "Physiology", "Biochemistry", "Behavioural Sciences"], footer: "2nd Professional Exam", other: ["Islamiat & Pakistan Studies", "Research basics"],
        modules: [{ name: "Head, Neck & Special Senses I", from: 0, to: 1 }, { name: "GIT & Nutrition I", from: 2, to: 2 }, { name: "Neurosciences I", from: 4, to: 5 }, { name: "Renal I", from: 6, to: 6 }, { name: "Endocrine & Reproduction I", from: 7, to: 7 }, { name: "Early clinical exposure", from: 4, to: 7, clinical: true }] },
      { tag: "Year 3", title: "Bridge to clinical medicine", items: ["Pathology", "Pharmacology", "Forensic Medicine", "Community Medicine"], footer: "3rd Professional Exam", other: ["Research methodology", "Medicine & Surgery (wards)"],
        modules: [{ name: "Foundation II", from: 0, to: 0 }, { name: "Infectious Diseases", from: 1, to: 2 }, { name: "Blood & Immunology II", from: 4, to: 4 }, { name: "Musculoskeletal II", from: 5, to: 5 }, { name: "Cardiovascular II", from: 6, to: 6 }, { name: "Respiratory II", from: 7, to: 7 }, { name: "Ward rotations (Medicine, Surgery)", from: 0, to: 7, clinical: true }] },
      { tag: "Year 4", title: "Clinical specialties", items: ["Special Pathology", "Community Medicine", "ENT", "Ophthalmology"], footer: "4th Professional Exam", other: ["Medicine & Surgery (wards)", "Research project"],
        modules: [{ name: "Neurosciences II", from: 0, to: 1 }, { name: "GIT & Hepatobiliary II", from: 2, to: 2 }, { name: "Renal II", from: 4, to: 4 }, { name: "Endocrine & Reproduction II", from: 5, to: 5 }, { name: "ENT & Eye", from: 6, to: 7 }, { name: "Ward rotations (Medicine, Surgery, Gynae)", from: 0, to: 7, clinical: true }] },
      { tag: "Year 5", title: "Major clinical disciplines", items: ["Medicine", "Surgery", "Obstetrics & Gynaecology", "Paediatrics"], footer: "Final Professional Exam", other: ["Psychiatry", "Dermatology", "Radiology", "Anaesthesia", "Orthopaedics"],
        modules: [{ name: "Medicine & allied", from: 0, to: 2, clinical: true }, { name: "Surgery & allied", from: 4, to: 5, clinical: true }, { name: "Obstetrics & Gynaecology", from: 6, to: 6, clinical: true }, { name: "Paediatrics", from: 7, to: 7, clinical: true }, { name: "Clinical skills & case reviews", from: 0, to: 7 }] },
    ],
    clinical: {
      text: "Clinical rotations start in Year 2 and grow every year until most of Year 5 is spent on the wards of the attached 500+ bed teaching hospital.",
      items: ["Ward and OPD rotations in Medicine, Surgery, Gynae & Obs and Paediatrics", "Clinical Skills & Simulation Centre before patient contact", "Community health field visits with Community Medicine", "One-year house job after graduation"],
    },
    licensing: ["MBBS degree from SZABMU", "One-year house job", "National Licensing Exam (NLE)", "Full PMDC licence to practise"],
    careers: ["House job (1 year) in a teaching hospital", "Full PMDC licence after the National Licensing Exam (NLE)", "Postgraduate residency: FCPS / MCPS (CPSP), MD / MS", "Medical officer in public or private hospitals", "Licensing abroad: USMLE (USA), PLAB (UK), Gulf licences", "Armed forces and public health services"],
    pathways: [
      { title: "FCPS / MCPS", text: "Specialist training with the College of Physicians & Surgeons Pakistan." },
      { title: "MD / MS", text: "University residency programs in clinical specialties." },
      { title: "MPhil (Basic Sciences)", text: "Anatomy, Physiology, Pathology, Pharmacology and more, for teaching careers." },
      { title: "MPH / MSPH", text: "Public health, epidemiology and health management." },
    ],
  },
  bds: {
    council: { tag: "Regulator", title: "Pakistan Medical & Dental Council (PMDC)", text: "Registers the college and licenses BDS graduates." },
    structure: [
      { tag: "Year 1", title: "Basic and dental sciences", items: ["Anatomy", "Physiology", "Biochemistry", "Oral Biology & Tooth Morphology"], footer: "1st Professional Exam", other: ["Islamiat & Pakistan Studies", "Behavioural Sciences"] },
      { tag: "Year 2", title: "Pre-clinical dentistry", items: ["General Pathology", "Pharmacology", "Science of Dental Materials", "Community Dentistry"], footer: "2nd Professional Exam", other: ["Research basics"],
        modules: [{ name: "Phantom head skills lab", from: 4, to: 7, clinical: true }] },
      { tag: "Year 3", title: "Medicine and oral pathology", items: ["General Medicine", "General Surgery", "Oral Pathology", "Periodontology"], footer: "3rd Professional Exam", other: ["Oral Medicine"],
        modules: [{ name: "Medicine & Surgery wards", from: 0, to: 2, clinical: true }, { name: "Dental OPD rotations", from: 4, to: 7, clinical: true }] },
      { tag: "Year 4", title: "Clinical dentistry", items: ["Oral & Maxillofacial Surgery", "Operative Dentistry", "Prosthodontics", "Orthodontics"], footer: "Final Professional Exam", other: ["Paediatric Dentistry", "Dental Radiology"],
        modules: [{ name: "Clinic rotations (all departments)", from: 0, to: 7, clinical: true }, { name: "Case presentations & patient quota", from: 4, to: 8, clinical: true }] },
    ],
    clinical: {
      text: "Pre-clinical skills are built on phantom heads before students treat patients in the dental OPD and the attached teaching hospital.",
      items: ["Phantom Head Simulation Laboratory for pre-clinical skills", "40+ dental operatory units in the teaching clinic", "Dental OPD serving 150+ patients a day", "One-year house job after graduation"],
    },
    licensing: ["BDS degree from SZABMU", "One-year house job", "PMDC registration", "Licence to practise dentistry"],
    careers: ["House job (1 year) in a dental teaching hospital", "PMDC licence to practise dentistry", "General dental practice, public or private", "Specialist training: FCPS in dental specialties", "Armed forces dental corps", "Licensing abroad: ORE (UK), Gulf licences"],
    pathways: [
      { title: "FCPS (Dental)", text: "Orthodontics, Prosthodontics, Oral Surgery, Operative Dentistry and more." },
      { title: "MDS", text: "Master of Dental Surgery in a clinical specialty." },
      { title: "MSc / MPhil", text: "Oral Pathology, Oral Biology and Dental Materials." },
      { title: "MPH", text: "Dental public health and health management." },
    ],
  },
  "bs-nursing": {
    council: { tag: "Regulator", title: "Pakistan Nursing & Midwifery Council (PNC)", text: "Registers graduates as Registered Nurses." },
    structure: [
      { tag: "Year 1", title: "Nursing foundations", items: ["Fundamentals of Nursing", "Anatomy & Physiology", "Microbiology", "Biochemistry", "English"], footer: "Semesters 1–2" },
      { tag: "Year 2", title: "Adult health nursing", items: ["Adult Health Nursing I", "Pathophysiology", "Pharmacology", "Health Assessment"], footer: "Semesters 3–4" },
      { tag: "Year 3", title: "Family and community care", items: ["Adult Health Nursing II", "Paediatric Nursing", "Community Health Nursing", "Epidemiology"], footer: "Semesters 5–6" },
      { tag: "Year 4", title: "Specialised practice", items: ["Mental Health Nursing", "Critical Care Nursing", "Leadership & Management", "Nursing Research"], footer: "Semesters 7–8 + internship" },
    ],
    clinical: {
      text: "Nursing students practise in the skills centre first, then take placements across the teaching hospital's wards and critical care units.",
      items: ["Placements in Intensive Care, Coronary Care and Emergency", "Advanced Nursing Skills Simulation Centre", "Community health placements", "One-year internship after the degree"],
    },
    licensing: ["BSN degree from SZABMU", "PNC licensing exam", "Registered Nurse (RN)", "Practise or specialise"],
    careers: ["Registered Nurse (PNC) in hospital wards", "ICU, CCU and emergency nursing", "Community and public health nursing", "Nurse educator and clinical instructor", "Overseas nursing: UK, Gulf and US licensing"],
    pathways: [
      { title: "MSN", text: "Master of Science in Nursing for advanced practice and teaching." },
      { title: "Specialty diplomas", text: "Critical care, cardiac, paediatric and midwifery nursing." },
      { title: "MPH", text: "Public health and community health leadership." },
      { title: "Hospital management", text: "Nursing administration and healthcare management." },
    ],
  },
  dpt: {
    council: { tag: "Regulator", title: "Higher Education Commission (HEC)", text: "Sets the DPT curriculum and attests the degree." },
    structure: [
      { tag: "Year 1", title: "Human body and movement", items: ["Anatomy", "Physiology", "Biochemistry", "Kinesiology"], footer: "Semesters 1–2" },
      { tag: "Year 2", title: "Science of rehabilitation", items: ["Biomechanics", "Exercise Physiology", "Pathology", "Electrotherapy"], footer: "Semesters 3–4" },
      { tag: "Year 3", title: "Clinical foundations", items: ["Therapeutic Exercise", "Medicine & Surgery", "Radiology", "Musculoskeletal PT"], footer: "Semesters 5–6" },
      { tag: "Year 4", title: "Specialised physical therapy", items: ["Neurological PT", "Cardiopulmonary PT", "Manual Therapy", "Evidence-Based Practice"], footer: "Semesters 7–8" },
      { tag: "Year 5", title: "Clinical practice and research", items: ["Sports PT", "Paediatric PT", "Clinical Practice", "Research Project"], footer: "Semesters 9–10" },
    ],
    clinical: {
      text: "Students treat patients under supervision at PMCI's physical therapy and rehabilitation clinics and the teaching hospital.",
      items: ["Hands-on practice at PMCI Physical Therapy & Rehab Clinics", "Gait Analysis & Biomechanics Laboratory", "Sports injury management with regional sports clubs", "Hospital rotations in orthopaedics, neurology and cardiac rehab"],
    },
    licensing: ["DPT degree from SZABMU", "Clinical internship", "Professional registration", "Practise or specialise"],
    careers: ["Physical therapist in hospitals and rehab centres", "Sports physiotherapist with clubs and teams", "Private physiotherapy practice", "Paediatric and neuro rehabilitation", "Overseas practice after licensing"],
    pathways: [
      { title: "MS Physical Therapy", text: "Musculoskeletal, neurological, sports or cardiopulmonary PT." },
      { title: "Certifications", text: "Manual therapy, dry needling and sports rehabilitation." },
      { title: "PhD", text: "Research and university teaching." },
      { title: "MPH", text: "Rehabilitation programs and health management." },
    ],
  },
  "allied-health-sciences": {
    council: { tag: "Regulator", title: "Allied Health Professionals Council (AHPC)", text: "Registers allied health graduates." },
    structure: [
      { tag: "Year 1", title: "Common foundation", items: ["Anatomy", "Physiology", "Biochemistry", "English", "Computer Skills"], footer: "Semesters 1–2" },
      { tag: "Year 2", title: "Health sciences core", items: ["Pathology", "Pharmacology", "Microbiology", "Track introduction"], footer: "Semesters 3–4" },
      { tag: "Year 3", title: "Your track", items: ["MLT: Haematology & Chemical Pathology", "MIT: CT, MRI & Ultrasound", "OTT: Anaesthesia & Surgical Technique", "HND: Clinical Nutrition"], footer: "Semesters 5–6" },
      { tag: "Year 4", title: "Advanced practice", items: ["Advanced track subjects", "Hospital rotations", "Research project"], footer: "Semesters 7–8" },
    ],
    clinical: {
      text: "Each track trains in the department it will work in: the hospital's labs, imaging suites, operation theatres and nutrition clinic.",
      items: ["Automated diagnostic biochemistry and haematology labs", "Imaging on 1.5T MRI, 128-slice CT and Doppler ultrasound", "Modular operation theatres with laminar airflow", "Clinical nutrition and dietetics practice"],
    },
    licensing: ["BS degree from SZABMU", "Clinical internship", "AHPC registration", "Practise as a technologist"],
    careers: ["Medical laboratory technologist", "Radiographer and imaging technologist", "Operation theatre and anaesthesia technologist", "Clinical dietitian and nutritionist", "Diagnostic labs, hospitals and research centres"],
    pathways: [
      { title: "MPhil", text: "Haematology, Chemical Pathology, Microbiology and more." },
      { title: "MS Medical Imaging", text: "Advanced imaging and radiology technology." },
      { title: "MS Nutrition", text: "Clinical and public health nutrition." },
      { title: "MPH", text: "Public health and laboratory management." },
    ],
  },
  bsph: {
    council: { tag: "Regulator", title: "Higher Education Commission (HEC)", text: "Sets the curriculum and attests the degree." },
    structure: [
      { tag: "Year 1", title: "Introduction to public health", items: ["Foundations of Public Health", "Human Biology", "Sociology", "English"], footer: "Semesters 1–2" },
      { tag: "Year 2", title: "Core methods", items: ["Epidemiology", "Biostatistics", "Environmental Health", "Health Promotion"], footer: "Semesters 3–4" },
      { tag: "Year 3", title: "Health systems", items: ["Health Policy", "Nutrition", "Communicable & Non-Communicable Diseases", "Research Methods"], footer: "Semesters 5–6" },
      { tag: "Year 4", title: "Field practice", items: ["Health Systems Management", "Field Epidemiology", "Internship", "Thesis"], footer: "Semesters 7–8" },
    ],
    clinical: {
      text: "Public health students learn in the community: field projects, surveillance work and data analysis with real health data.",
      items: ["Field epidemiology community health projects", "Biostatistics and data science with SPSS & R", "Work with national health institutes and NGOs", "Internship with a public health program"],
    },
    licensing: ["BSPH degree from SZABMU", "Field placement", "Public health roles", "MPH or specialise"],
    careers: ["Epidemiologist and surveillance officer", "Public health programs (WHO, UNICEF, NGOs)", "Provincial and federal health departments", "Health research and data analysis", "Health promotion and communication"],
    pathways: [
      { title: "MPH / MSPH", text: "Master of Public Health or Science in Public Health." },
      { title: "MS Epidemiology & Biostatistics", text: "Advanced methods for research careers." },
      { title: "MPhil / PhD", text: "Research and university teaching." },
      { title: "Health management", text: "Hospital and health program management." },
    ],
  },
};
