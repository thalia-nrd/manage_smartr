import type { NextConfig } from 'next';
import path from 'path';

const backendPath = path.resolve(__dirname, '../backend/src');

const nextConfig: NextConfig = {
  transpilePackages: ['@prisma/client'],
  // Note: Turbopack doesn't support imports from outside project root
  // Use webpack instead (remove --turbopack flag) or copy types into frontendrbopack builds)
  webpack: (config) => {
    // Add alias for backend types - must be before other aliases
    if (!config.resolve) {
      config.resolve = {};
    }
    if (!config.resolve.alias) {
      config.resolve.alias = {};
    }

    config.resolve.alias['@backend'] = backendPath;
    config.resolve.alias['@backend/types'] = path.join(backendPath, 'types');

    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'xkyycxoilorgmxafsjuq.supabase.co',
      },
    ],
  },
};

export default nextConfig;
