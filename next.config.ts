import type { NextConfig } from "next";

// Tailwind CSS v4는 postcss.config.mjs(@tailwindcss/postcss)로 처리하므로 Turbopack 로더 설정은 두지 않는다.
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
