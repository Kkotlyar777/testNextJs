import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    output: 'standalone',
    experimental: {
        reactCompiler: true,
        optimizeCss: true
    },
    compress: true,
    productionBrowserSourceMaps: false,

    images: {
        formats: ['image/avif', 'image/webp'],
        unoptimized: true
    }
};

export default nextConfig;
