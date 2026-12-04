import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  basePath: process.env.NEXT_PUBLIC_APP_BASEPATH ?? '',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
