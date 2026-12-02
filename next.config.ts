import type { NextConfig } from "next";

const repositoryName = "portfolio";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? `/${repositoryName}` : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
