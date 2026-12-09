import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old template URLs and live-site aliases → their PMCI pages
  async redirects() {
    return [
      { source: "/team", destination: "/academics/faculty", permanent: true },
      { source: "/team/:slug", destination: "/academics/faculty", permanent: true },
      { source: "/blog", destination: "/news", permanent: true },
      { source: "/blog/:slug", destination: "/news", permanent: true },
      { source: "/career", destination: "/careers", permanent: true },
      { source: "/career/:slug", destination: "/careers", permanent: true },
      { source: "/class", destination: "/programs", permanent: true },
      { source: "/class/:slug", destination: "/programs", permanent: true },
      { source: "/event", destination: "/campus-life/facilities", permanent: true },
      { source: "/event/:slug", destination: "/campus-life/facilities", permanent: true },
      { source: "/pricing", destination: "/admissions/fee-structure", permanent: true },
      { source: "/faq", destination: "/faqs", permanent: true },
      { source: "/404", destination: "/", permanent: false },
      { source: "/research-cell", destination: "/research", permanent: true },
      { source: "/about-pmci", destination: "/about/overview", permanent: true },
      { source: "/mission", destination: "/about/mission-vision", permanent: true },
      { source: "/vision", destination: "/about/mission-vision", permanent: true },
      { source: "/principal", destination: "/about/principal-message", permanent: true },
      { source: "/mbbs-curriculum", destination: "/programs/mbbs/curriculum", permanent: true },
      { source: "/gallery", destination: "/campus-life/gallery", permanent: true },
      { source: "/policy", destination: "/policies", permanent: true },
      // v1 URLs of this site → sitemap v2
      { source: "/faculty", destination: "/academics/faculty", permanent: true },
      { source: "/faculty/:slug", destination: "/academics/faculty/:slug", permanent: true },
      { source: "/academics/mbbs-curriculum/academic-calendar", destination: "/academics/academic-calendar", permanent: true },
      { source: "/academics/mbbs-curriculum/assessment-cell", destination: "/academics/medical-education", permanent: true },
      { source: "/academics/mbbs-curriculum/:path*", destination: "/programs/mbbs/curriculum/:path*", permanent: true },
      { source: "/departments/basic-sciences/:path*", destination: "/academics/departments/basic-medical-sciences/:path*", permanent: true },
      { source: "/departments/:path*", destination: "/academics/departments/:path*", permanent: true },
      { source: "/library/:path*", destination: "/academics/library/:path*", permanent: true },
      { source: "/about/mission", destination: "/about/mission-vision", permanent: true },
      { source: "/about/vision", destination: "/about/mission-vision", permanent: true },
      { source: "/programs/bs-public-health/:path*", destination: "/programs/bsph/:path*", permanent: true },
      // Admissions pages folded into /admissions and its FAQs
      { source: "/admissions/:p(advisory|fee-structure|prospectus)", destination: "/admissions", permanent: true },
      { source: "/admissions/scholarships", destination: "/admissions/faqs", permanent: true },
      // School (category) pages were dropped: courses live directly at /programs/<course>
      { source: "/programs/:school(medicine|dentistry|nursing|rehabilitation-sciences|public-health)", destination: "/programs", permanent: true },
      { source: "/programs/:school(medicine|dentistry|nursing|rehabilitation-sciences|public-health)/:path+", destination: "/programs/:path+", permanent: true },
      // Admission moved onto each program page
      { source: "/programs/:course/admission", destination: "/programs/:course#process", permanent: true },
      // Allied Health Sciences is one program (as on pmci.edu.pk): its old per-track pages go to it
      { source: "/programs/:track(bs-mlt|bs-mit|bs-ott|bs-hnd)", destination: "/programs/allied-health-sciences", permanent: true },
      { source: "/programs/allied-health-sciences/:track(bs-mlt|bs-mit|bs-ott|bs-hnd)", destination: "/programs/allied-health-sciences", permanent: true },
    ];
  },
};

export default nextConfig;
