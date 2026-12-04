import type { NextConfig } from "next";

// A static export: the whole site is plain HTML, CSS and JS in out/, hosted anywhere.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
