import type { NextConfig } from "next";

const base = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: base || undefined,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE: base },
  trailingSlash: true,
};

export default nextConfig;
