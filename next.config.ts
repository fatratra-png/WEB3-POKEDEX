import type { NextConfig } from "next";

// Set only by the GitHub Pages workflow: static export served under /<repo>, without the image optimizer (no server).
const pagesBasePath = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  output: pagesBasePath ? "export" : undefined,
  basePath: pagesBasePath,
  images: {
    unoptimized: Boolean(pagesBasePath),
    remotePatterns: [
      { protocol: "https", hostname: "raw.githubusercontent.com", pathname: "/PokeAPI/sprites/**" },
    ],
  },
};

export default nextConfig;
