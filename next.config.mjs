import { imageRatios } from "./scripts/image-ratios.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    IMAGE_RATIOS: JSON.stringify(imageRatios()),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: true,
  },
};
export default nextConfig;
