import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "dodopizza-a.akamaihd.net",
      },
      {
        protocol: "https",
        hostname: "media.dodostatic.net",
      },
      {
        protocol: "https",
        hostname: "www.papirus.com.ua",
      },
      {
        protocol: "https",
        hostname: "bulkahimki.ru",
      },
      {
        protocol: "https",
        hostname: "donerking.com.ua",
      },
      {
        protocol: "https",
        hostname: "frankivskyygroup.com.ua",
      },
      {
        protocol: "https",
        hostname: "image.maudau.com.ua",
      },
      {
        protocol: "https",
        hostname: "images.prom.ua",
      },
      {
        protocol: "https",
        hostname: "img.freepik.com",
      },
      {
        protocol: "https",
        hostname: "mrfood.com.ua",
      },
      {
        protocol: "https",
        hostname: "pablito.com.ua",
      },
      {
        protocol: "https",
        hostname: "pizza-italy.com.ua",
      },
      {
        protocol: "https",
        hostname: "prontopizza.ua",
      },
      {
        protocol: "https",
        hostname: "s7d1.scene7.com",
      },
    ],
  },
};

export default nextConfig;
