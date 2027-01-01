import type { NextConfig } from "next";
import { securityHeaders } from "./securityHeaders";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/career/ai-tools", destination: "/military-spouse-hub/career/ai-tools", permanent: true },
      { source: "/career/career-breaks", destination: "/military-spouse-hub/career/career-breaks", permanent: true },
      { source: "/career/federal-jobs", destination: "/military-spouse-hub/career/federal-jobs", permanent: true },
      { source: "/career/job-boards", destination: "/military-spouse-hub/career/job-boards", permanent: true },
      { source: "/career/linkedin", destination: "/military-spouse-hub/career/linkedin", permanent: true },
      { source: "/career/relocation-survival-kit", destination: "/military-spouse-hub/career/relocation-survival-kit", permanent: true },
      { source: "/career/remote-red-flags", destination: "/military-spouse-hub/career/remote-red-flags", permanent: true },
      { source: "/career/resume-review", destination: "/services", permanent: true },
      { source: "/career/linkedin-review", destination: "/services", permanent: true },
      { source: "/career/portfolio-review", destination: "/services", permanent: true },
      { source: "/career/interview-prep", destination: "/services", permanent: true },
      { source: "/career/bundles", destination: "/services", permanent: true },
      { source: "/career/faq", destination: "/services", permanent: true },
      { source: "/career/testimonials", destination: "/services", permanent: true },
      { source: "/journey", destination: "/about#founders-journey", permanent: true },
    ];
  },
  outputFileTracingIncludes: {
    "/research": ["./app/research/**/*.md"],
    "/research/*": ["./app/research/**/*.md"],
    "/sitemap.xml": ["./app/research/**/*.md"],
  },
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
