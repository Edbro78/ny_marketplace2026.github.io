import type { NextConfig } from "next";

const repoName = process.env.GITHUB_ACTIONS ? "ny_marketplace2026.github.io" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: repoName ? `/${repoName}` : "",
  assetPrefix: repoName ? `/${repoName}/` : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
