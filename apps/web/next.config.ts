import type { NextConfig } from "next";

import "./env.config";
const nextConfig: NextConfig = {
  reactCompiler: true,
  typedRoutes: true,
};

export default nextConfig;
