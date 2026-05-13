import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "enjgcxsqjuskyefpawxx.supabase.co",
      },
    ],
  },
};

export default nextConfig;