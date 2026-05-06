import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: false,
  images: {
    unoptimized: true,
    qualities: [75, 90],
  },
  allowedDevOrigins: [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://0.0.0.0:3000",
    "http://21.0.14.19:3000",
    "http://localhost:81",
    "http://21.0.14.19:81",
    ".space-z.ai",
  ],
};

export default nextConfig;
