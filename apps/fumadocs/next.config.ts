import type { NextConfig } from "next";

import { createMDX } from "fumadocs-mdx/next";

import "./env.config";
const withMDX = createMDX();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        destination: "/llms.mdx/docs/:path*",
        source: "/docs/:path*.mdx",
      },
    ];
  },
};

export default withMDX(nextConfig);
