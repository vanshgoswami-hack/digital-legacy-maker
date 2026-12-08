/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Allow Cloudflare tunnel origins so the public demo works correctly
  allowedDevOrigins: ["*.trycloudflare.com"],
};

export default nextConfig;
