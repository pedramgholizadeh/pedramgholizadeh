/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: 'export',
  // The WebGL bundle is loaded client-side only; keeping it out of the server
  // graph avoids any browser-only API evaluation during prerendering.
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};

export default nextConfig;
