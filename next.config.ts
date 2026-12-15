import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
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
