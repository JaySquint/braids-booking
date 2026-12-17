import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Room for an inspo pic. The browser shrinks photos to about 0.5 MB,
      // and the server refuses anything over 3 MB (lib/inspo-photo.ts).
      bodySizeLimit: "4mb",
    },
  },
};

export default nextConfig;
