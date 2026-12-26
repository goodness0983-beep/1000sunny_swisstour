/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dkhciyxxwptpyinivirx.supabase.co",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/itineraries/9days-swisswinter",
        destination: "/itineraries",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
