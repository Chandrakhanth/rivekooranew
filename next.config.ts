import type {NextConfig} from 'next';

const securityHeaders = [
  // Prevents cross-site scripting (XSS) attacks
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block',
  },
  // Prevents clickjacking attacks
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
  // Prevents browsers from MIME-sniffing a response away from the declared content-type
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  // Controls how much referrer information (sent via the Referer header) should be included with requests.
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin',
  },
  // Disables features of the browser that could be used for tracking or fingerprinting
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        pathname: '/**',
      }
    ],
  },
  async headers() {
    return [
      {
        // Apply these headers to all routes in your application.
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
