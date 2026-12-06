import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // MDX for /notes is compiled via next-mdx-remote/rsc, so no extra
  // webpack/MDX config is needed here.
};

export default nextConfig;
