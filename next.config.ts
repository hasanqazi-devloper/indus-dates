import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Static 'out' folder generate karega
  trailingSlash: true, // Static hosting (Netlify / cPanel / Nginx) par clean route resolution
  poweredByHeader: false, // Unnecessary X-Powered-By header off
  compress: true,

  images: {
    unoptimized: true, // Static export ('export') ke liye zaroori hai
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "flagcdn.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;