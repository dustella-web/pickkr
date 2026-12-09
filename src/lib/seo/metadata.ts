import type { Metadata } from 'next';
import { PUBLIC_LOCALES, type PublicLocale } from '@/lib/i18n/messages';

const DEFAULT_BASE_URL = 'https://pickkr.vercel.app';

export const DEFAULT_OG_IMAGE =
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80';

const OG_LOCALE_MAP: Record<PublicLocale, string> = {
  en: 'en_US',
  ja: 'ja_JP',
  'zh-CN': 'zh_CN',
  'zh-TW': 'zh_TW',
};

/**
 * Maps public route locale codes to standard OpenGraph locale identifiers.
 */
export function toOpenGraphLocale(locale: PublicLocale): string {
  return OG_LOCALE_MAP[locale];
}

export function getSiteBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_BASE_URL;
  return raw.replace(/\/+$/, '');
}

/**
 * Builds canonical URL and hreflang alternates for all 4 public locales + x-default (/en).
 */
export function buildLocaleAlternates(locale: PublicLocale, subPath: string) {
  const baseUrl = getSiteBaseUrl();
  const normalizedSubPath = subPath
    ? subPath.startsWith('/')
      ? subPath
      : `/${subPath}`
    : '';

  const languages: Record<string, string> = {};
  for (const loc of PUBLIC_LOCALES) {
    languages[loc] = `${baseUrl}/${loc}${normalizedSubPath}`;
  }
  languages['x-default'] = `${baseUrl}/en${normalizedSubPath}`;

  return {
    canonical: `${baseUrl}/${locale}${normalizedSubPath}`,
    languages,
  };
}

/**
 * Builds page-level Metadata including OpenGraph fields, Twitter cards, and hreflang alternates.
 */
export function buildPageMetadata({
  locale,
  subPath,
  title,
  description,
  type = 'website',
  image,
}: {
  locale: PublicLocale;
  subPath: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
  image?: string;
}): Metadata {
  const alternates = buildLocaleAlternates(locale, subPath);
  const ogImage = image || DEFAULT_OG_IMAGE;

  return {
    title,
    description,
    alternates,
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName: 'PickKR',
      locale: toOpenGraphLocale(locale),
      type,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

/**
 * Builds a schema.org BreadcrumbList JSON-LD payload with 1-based positions and absolute URLs.
 */
export function buildProductImageAlt(brand: string, name: string): string {
  const cleanBrand = brand.trim();
  const cleanName = name.trim();
  if (!cleanBrand) return cleanName;
  if (cleanName.toLowerCase().includes(cleanBrand.toLowerCase())) {
    return cleanName;
  }
  return `${cleanBrand} ${cleanName}`;
}

/**
 * Formats an SEO `<title>` with `| siteTitle` within `maxLength` without splitting words mid-token.
 */
export function formatSeoTitle(
  baseTitle: string,
  siteTitle: string,
  maxLength = 60
): string {
  const cleanTitle = baseTitle.trim();
  const suffix = ` | ${siteTitle.trim()}`;
  const full = `${cleanTitle}${suffix}`;
  if (full.length <= maxLength) {
    return full;
  }

  const budget = Math.max(10, maxLength - suffix.length);
  const sliced = cleanTitle.slice(0, budget);
  const lastSpace = sliced.lastIndexOf(' ');
  const boundary = lastSpace >= Math.floor(budget * 0.5) ? sliced.slice(0, lastSpace) : sliced;
  const trimmed = boundary.replace(/[\s:,\-–—&]+$/, '').trim();
  return `${trimmed || cleanTitle.slice(0, budget).trim()}${suffix}`;
}

export function buildOrganizationJsonLd() {
  const baseUrl = getSiteBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: 'PickKR',
    url: baseUrl,
    logo: `${baseUrl}/icon.svg`,
    description: 'Korea Travel Beauty Guide & Weekly Top 20 Best Sellers',
    publishingPrinciples: `${baseUrl}/en/legal/about`,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'editorial',
      url: `${baseUrl}/en/legal/contact`,
      availableLanguage: [...PUBLIC_LOCALES],
    },
  };
}

/**
 * Builds AboutPage or ContactPage JSON-LD linked to the site Organization node.
 */
export function buildLegalPageJsonLd(
  slug: string,
  locale: PublicLocale,
  title: string,
  description: string
) {
  if (slug !== 'about' && slug !== 'contact') {
    return null;
  }
  const baseUrl = getSiteBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': slug === 'about' ? 'AboutPage' : 'ContactPage',
    name: title,
    description,
    url: `${baseUrl}/${locale}/legal/${slug}`,
    inLanguage: locale,
    mainEntity: {
      '@id': `${baseUrl}/#organization`,
    },
  };
}

/**
 * Builds CollectionPage + ItemList JSON-LD for the localized shopping guides index.
 */
export function buildGuidesCollectionJsonLd(
  locale: PublicLocale,
  title: string,
  description: string,
  items: Array<{ name: string; slug: string }>
) {
  const baseUrl = getSiteBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url: `${baseUrl}/${locale}/guides`,
    inLanguage: locale,
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        url: `${baseUrl}/${locale}/guides/${item.slug}`,
      })),
    },
  };
}

/**
 * Builds ItemList JSON-LD for a localized channel Top 20 page.
 */
export function buildChannelItemListJsonLd(
  locale: PublicLocale,
  channel: string,
  name: string,
  description: string,
  items: Array<{ rank: number; name: string; image?: string }>
) {
  const baseUrl = getSiteBaseUrl();
  const pageUrl = `${baseUrl}/${locale}/channel/${channel}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    description,
    url: pageUrl,
    inLanguage: locale,
    numberOfItems: items.length,
    itemListElement: items.map((item) => ({
      '@type': 'ListItem',
      position: item.rank,
      name: item.name,
      url: `${pageUrl}#${channel}-rank-${item.rank}`,
      ...(item.image ? { image: item.image } : {}),
    })),
  };
}

/**
 * Builds Article JSON-LD for a localized shopping guide detail page.
 */
export function buildGuideArticleJsonLd({
  locale,
  slug,
  headline,
  description,
  image,
  datePublished,
  dateModified,
  siteTitle,
}: {
  locale: PublicLocale;
  slug: string;
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
  siteTitle: string;
}) {
  const baseUrl = getSiteBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    image,
    datePublished,
    dateModified,
    inLanguage: locale,
    mainEntityOfPage: `${baseUrl}/${locale}/guides/${slug}`,
    author: {
      '@type': 'Organization',
      name: 'PickKR Editorial Team',
      url: `${baseUrl}/${locale}/legal/about`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: siteTitle,
      url: baseUrl,
    },
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  const baseUrl = getSiteBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path.startsWith('/') ? item.path : `/${item.path}`}`,
    })),
  };
}

/**
 * Escapes XML entities in sitemap URLs without double-escaping existing entities.
 */
export function escapeXmlUrl(url: string): string {
  return url
    .replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Decodes repeated &amp; HTML entities and strips control/tab whitespace from external store URLs.
 */
export function sanitizeExternalUrl(url: string): string {
  let clean = url.replace(/[\u0000-\u001F\u007F]+/g, '').trim();
  while (clean.includes('&amp;')) {
    clean = clean.replace(/&amp;/g, '&');
  }
  return clean;
}
