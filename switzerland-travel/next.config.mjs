/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/itineraries/9days-swisswinter",
        destination: "/itineraries",
        permanent: true,
      },
      {
        source: "/itineraries/12days-classic-switzerland",
        destination:
          "https://switzerland-travel.tw/journey/12days/swiss-12days-aescher-classic-rail/",
        permanent: true,
      },
      {
        source: "/itineraries/14days-six-hikes-grand-tour",
        destination:
          "https://switzerland-travel.tw/journey/14days/swiss-14days-pure-hiking/",
        permanent: true,
      },
      {
        source: "/itineraries/18days-railways",
        destination: "https://switzerland-travel.tw/journey/18days/18days-railways/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
