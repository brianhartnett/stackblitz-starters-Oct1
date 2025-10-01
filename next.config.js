/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    loader: 'custom',
    loaderFile: './image-loader.js'
  },
  transpilePackages: ['lucide-react'],
  swcMinify: false,
};

module.exports = nextConfig;