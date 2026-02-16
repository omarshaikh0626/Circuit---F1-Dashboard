/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,
  
  // Allow images from external sources (for news images, team logos, etc.)
  images: {
    domains: [
      'ergast.com',
      'openf1.org',
      'newsapi.org',
      'images.unsplash.com', // Placeholder images during development
    ],
  },
}

module.exports = nextConfig
