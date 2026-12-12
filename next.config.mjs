/** @type {import('next').NextConfig} */
// The production site is served from the root of its custom domain.
// Set NEXT_PUBLIC_BASE_PATH explicitly only when deploying to a subdirectory.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath
  },
  images: {
    unoptimized: true
  }
};

export default nextConfig;
