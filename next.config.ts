import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: "export",
  experimental: {
    viewTransition: true,
  },
  // Prefer /cn/ -> /cn/index.html for object storage (COS / OSS)
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    // Avoid picking a parent-directory lockfile as the workspace root
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
