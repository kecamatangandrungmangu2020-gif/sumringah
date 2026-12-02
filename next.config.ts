import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // trailingSlash sangat penting untuk Firebase Hosting agar rute statis tidak pecah saat refresh/navigasi
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Memaksa paket Node.js tradisional & Genkit/OpenTelemetry dikelola sebagai eksternal agar tidak memicu warning bundling di Vercel
  serverExternalPackages: [
    'docxtemplater',
    'pizzip',
    'genkit',
    '@genkit-ai/core',
    '@genkit-ai/google-genai',
    '@opentelemetry/sdk-node',
    '@opentelemetry/exporter-jaeger',
  ],
  webpack: (config) => {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      '@opentelemetry/exporter-jaeger': false,
    };
    return config;
  },
  async rewrites() {
    return [
      {
        source: '/pengajuansurat/',
        destination: '/pengajuan-surat/',
      },
      {
        source: '/pengajuansurat',
        destination: '/pengajuan-surat/',
      },
      {
        source: '/desa/:slug/',
        destination: '/:slug/',
      },
      {
        source: '/desa/:slug',
        destination: '/:slug/',
      },
    ];
  },
};

export default nextConfig;
