import type { NextConfig } from "next";

const base = process.env.PAGES_BASE_PATH || "";
// For demos.growna.ai the pages sit at /<slug>/ beside other clients' demos, so the
// shared files (_next and the photos in t/) go under their own folder instead of the root.
const assets = process.env.ASSET_PREFIX || base;

const nextConfig: NextConfig = {
  output: "export",
  basePath: base || undefined,
  assetPrefix: process.env.ASSET_PREFIX || undefined,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE: base, NEXT_PUBLIC_ASSETS: assets },
  trailingSlash: true,
};

export default nextConfig;
