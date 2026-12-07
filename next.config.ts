import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old template URLs and live-site aliases → their PMCI pages
  async redirects() {
    return [
      { source: "/team", destination: "/faculty", permanent: true },
      { source: "/team/:slug", destination: "/faculty", permanent: true },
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
      { source: "/about/overview", destination: "/about", permanent: true },
      { source: "/academics", destination: "/academics/mbbs-curriculum", permanent: true },
      { source: "/research-cell", destination: "/research", permanent: true },
      { source: "/about-pmci", destination: "/about", permanent: true },
      { source: "/mission", destination: "/about/mission", permanent: true },
      { source: "/vision", destination: "/about/vision", permanent: true },
      { source: "/principal", destination: "/about/principal-message", permanent: true },
      { source: "/mbbs-curriculum", destination: "/academics/mbbs-curriculum", permanent: true },
      { source: "/gallery", destination: "/campus-life/gallery", permanent: true },
      { source: "/policy", destination: "/policies", permanent: true },
    ];
  },
};

export default nextConfig;
