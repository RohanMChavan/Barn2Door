/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',         // Calls to /api/* in frontend
        destination: 'http://ecom-app-env.eba-m52tfwdx.us-east-1.elasticbeanstalk.com/:path*' // Forward to backend
      },
    ];
  },
};

module.exports = nextConfig;
