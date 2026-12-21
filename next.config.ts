import type { NextConfig } from "next";

// На GitHub Pages сайт живёт в подпапке /<repo>/, в dev-режиме — в корне.
const basePath =
  process.env.PAGES_BASE_PATH ?? (process.env.NODE_ENV === "production" ? "/novaskill-dashboard" : "");

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
