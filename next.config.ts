import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  output: process.env.GITHUB_PAGES === "true" ? "export" : undefined,
};

export default nextConfig;
