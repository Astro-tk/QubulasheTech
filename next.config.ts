import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Stock imagery is pulled from Unsplash. To swap the image source,
    // update these patterns and the URLs in lib/content.ts.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
