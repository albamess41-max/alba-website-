/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  // Always put titles, descriptions, canonicals and hreflang in <head> (not streamed into
  // <body>), so every crawler and AI agent reads them without running JavaScript.
  htmlLimitedBots: /.*/,
};
export default nextConfig;
