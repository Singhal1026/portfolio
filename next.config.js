/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  output: "export",
  // Replace 'portfolio' with your actual GitHub repo name.
  // If your repo IS named yashskd.github.io, set basePath to "".
  basePath: isProd ? "/portfolio" : "",
  images: {
    unoptimized: true, // Required for static export
  },
};

module.exports = nextConfig;
