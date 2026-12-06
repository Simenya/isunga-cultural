/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.GITHUB_PAGES === "true" ? "/isunga-cultural" : "",
  images: {
    unoptimized: true
  }
};

export default nextConfig;
