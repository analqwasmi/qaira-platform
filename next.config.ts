import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { serverActions: { bodySizeLimit: "2mb" } },
  // the admin lesson library reads the lesson files at request time
  outputFileTracingIncludes: { "/admin/library/[dir]/[stem]": ["./content/grade*-*-t*/*.json"] },
};

export default nextConfig;
