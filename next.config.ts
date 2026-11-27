import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep file tracing scoped to this app instead of the parent user's workspace.
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
