/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["cdn.hashnode.com"],
  },
  // Blog articles are Markdown files, imported as plain text.
  webpack: (config) => {
    config.module.rules.push({ test: /\.md$/, type: "asset/source" });
    return config;
  },
};

module.exports = nextConfig;
