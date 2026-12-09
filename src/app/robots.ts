import type { MetadataRoute } from 'next';
import { getSiteBaseUrl } from '@/lib/seo/metadata';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteBaseUrl();
  const sharedRule = { allow: '/', disallow: ['/admin', '/api/'] };
  return {
    rules: [
      { userAgent: '*', ...sharedRule },
      { userAgent: 'OAI-SearchBot', ...sharedRule },
      { userAgent: 'Claude-SearchBot', ...sharedRule },
      { userAgent: 'PerplexityBot', ...sharedRule },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
