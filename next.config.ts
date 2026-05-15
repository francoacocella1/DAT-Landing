import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Prevent Next from inferring a parent folder as the workspace root (breaks Vercel routing).
  turbopack: {
    root,
  },
};

export default nextConfig;
