import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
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
