import type { Metadata } from 'next';
import { PUBLIC_LOCALES, type PublicLocale } from '@/lib/i18n/messages';
import { cleanDisplayProductName } from '@/lib/content/product-editorial';
import { EDITORIAL_STANDARDS_SECTION } from '@/lib/content/legal-pages';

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
  const cleanSiteTitle = siteTitle.trim();
  if (cleanSiteTitle && cleanTitle.toLowerCase().includes(cleanSiteTitle.toLowerCase())) {
    if (cleanTitle.length <= maxLength) {
      return cleanTitle;
    }
    const sliced = cleanTitle.slice(0, maxLength);
    const lastSpace = sliced.lastIndexOf(' ');
    const boundary = lastSpace >= Math.floor(maxLength * 0.5) ? sliced.slice(0, lastSpace) : sliced;
    return boundary.replace(/[\s:,\-–—&]+$/, '').trim() || sliced.trim();
  }

  const suffix = ` | ${cleanSiteTitle}`;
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

function buildOrganizationLogoObject(baseUrl: string) {
  return {
    '@type': 'ImageObject',
    url: `${baseUrl}/logo-512.png`,
    width: 512,
    height: 512,
  };
}

export function buildOrganizationJsonLd() {
  const baseUrl = getSiteBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: 'PickKR',
    url: baseUrl,
    logo: buildOrganizationLogoObject(baseUrl),
    email: 'codenum404@gmail.com',
    description: 'Korea Travel Beauty Guide & Weekly Top 20 Best Sellers',
    publishingPrinciples: `${baseUrl}/en/legal/about`,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'editorial',
      email: 'codenum404@gmail.com',
      url: `${baseUrl}/en/legal/contact`,
      availableLanguage: [...PUBLIC_LOCALES],
    },
  };
}

export function buildWebSiteJsonLd() {
  const baseUrl = getSiteBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: 'PickKR',
    description: 'Korea Travel Beauty Guide & Weekly Top 20 Best Sellers',
    url: baseUrl,
    inLanguage: [...PUBLIC_LOCALES],
    publisher: {
      '@id': `${baseUrl}/#organization`,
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
 * Builds CollectionPage + ordered ItemList JSON-LD for a localized channel Top 20 page.
 */
export function buildChannelItemListJsonLd(
  locale: PublicLocale,
  channel: string,
  name: string,
  description: string,
  items: Array<{ rank: number; name: string; image?: string }>,
  dateModified?: string
) {
  const baseUrl = getSiteBaseUrl();
  const pageUrl = `${baseUrl}/${locale}/channel/${channel}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: pageUrl,
    inLanguage: locale,
    ...(dateModified ? { dateModified } : {}),
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
    mainEntity: {
      '@type': 'ItemList',
      name,
      url: pageUrl,
      inLanguage: locale,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: items.length,
      itemListElement: items.map((item) => ({
        '@type': 'ListItem',
        position: item.rank,
        name: cleanDisplayProductName(item.name),
        url: `${pageUrl}#${channel}-rank-${item.rank}`,
        ...(item.image ? { image: item.image } : {}),
      })),
    },
  };
}

/**
 * Builds Article JSON-LD with ImageObject and WebPage nodes for a localized shopping guide detail page.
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
  const articleUrl = `${baseUrl}/${locale}/guides/${slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    image: {
      '@type': 'ImageObject',
      url: image,
      width: 1200,
      height: 630,
    },
    datePublished,
    dateModified,
    inLanguage: locale,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    author: {
      '@type': 'Organization',
      name: 'PickKR Editorial Team',
      url: `${baseUrl}/${locale}/legal/about#${EDITORIAL_STANDARDS_SECTION}`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: siteTitle,
      url: baseUrl,
      logo: buildOrganizationLogoObject(baseUrl),
    },
  };
}

/**
 * Generates responsive width candidates for Unsplash URLs while keeping non-Unsplash URLs untouched.
 */
export function buildUnsplashSrcSet(url: string): string | undefined {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return undefined;
  }
  if (parsed.hostname !== 'images.unsplash.com') {
    return undefined;
  }
  const widths = [400, 800, 1200];
  return widths
    .map((w) => {
      const h = Math.round((w * 630) / 1200);
      const variant = new URL(parsed.toString());
      variant.searchParams.set('w', String(w));
      variant.searchParams.set('h', String(h));
      return `${variant.toString()} ${w}w`;
    })
    .join(', ');
}

/**
 * Serializes JSON-LD payloads safely for inline HTML <script> tags, neutralizing script breakout characters.
 */
export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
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
  try {
    const parsed = new URL(clean);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return '#';
    }
    return clean;
  } catch {
    return '#';
  }
}
