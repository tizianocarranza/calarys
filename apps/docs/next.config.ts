import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/foundations",
        destination: "/extras",
        permanent: true,
      },
      {
        source: "/foundations/:path*",
        destination: "/extras/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
