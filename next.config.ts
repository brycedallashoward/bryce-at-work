import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/bryce-at-work",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
