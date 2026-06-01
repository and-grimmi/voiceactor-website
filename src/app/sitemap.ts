import type { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://example.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date(),
      alternates: {
        languages: {
          de: `${BASE_URL}/`,
          en: `${BASE_URL}/`,
        },
      },
    },
    {
      url: `${BASE_URL}/impressum`,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/datenschutz`,
      lastModified: new Date(),
    },
  ];
}