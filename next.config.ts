import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Disable Next.js image optimization so external images from any domain can be used.
    unoptimized: true,
  },
};

export default nextConfig;
