// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "via.placeholder.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "woocommerce-1531534-5907732.cloudwaysapps.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "secure.gravatar.com",
        pathname: "**",
      },
    ],
  },
};

module.exports = nextConfig;
