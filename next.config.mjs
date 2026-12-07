/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Images are resized by Sanity's / Cosmic's CDNs, not by this server (see the loader).
    loader: 'custom',
    loaderFile: './src/lib/imageLoader.js',
    // Widths the browser can choose from, matched to common screens.
    deviceSizes: [480, 640, 750, 828, 1080, 1200, 1600, 1920, 2560],
    imageSizes: [48, 64, 96, 128, 160, 256, 320, 384],
  },
};

export default nextConfig;
