import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect, vi } from 'vitest';
import {
  buildBreadcrumbJsonLd,
  buildChannelItemListJsonLd,
  buildGuideArticleJsonLd,
  buildGuidesCollectionJsonLd,
  buildLegalPageJsonLd,
  buildLocaleAlternates,
  buildOrganizationJsonLd,
  buildPageMetadata,
  buildProductImageAlt,
  buildUnsplashSrcSet,
  buildWebSiteJsonLd,
  DEFAULT_OG_IMAGE,
  formatSeoTitle,
  getSiteBaseUrl,
  sanitizeExternalUrl,
  toOpenGraphLocale,
} from '../metadata';
import robots from '@/app/robots';
import { buildAdSenseMetaOther, buildAdsTxtContent, getAdSenseClientId, getAdSenseScriptClientId } from '@/lib/seo/adsense';
import { GET as getAdsTxt } from '@/app/ads.txt/route';
import { metadata as adminMetadata } from '@/app/admin/layout';
import { metadata as rootLayoutMetadata } from '@/app/layout';
import LocaleLayout from '@/app/[locale]/layout';
import { Analytics } from '@vercel/analytics/next';
import { generateMetadata as generateHomeMetadata } from '@/app/[locale]/page';
import ChannelTop20Page, { generateMetadata as generateChannelMetadata } from '@/app/[locale]/channel/[channel]/page';
import { generateMetadata as generateGuidesIndexMetadata } from '@/app/[locale]/guides/page';
import { generateMetadata as generateGuideDetailMetadata } from '@/app/[locale]/guides/[slug]/page';
import { GUIDE_ARTICLES } from '@/lib/content/guides';
import nextConfig from '../../../../next.config';
import { getUiMessages, PUBLIC_LOCALES } from '@/lib/i18n/messages';
import { LEGAL_SLUGS, getLegalPage } from '@/lib/content/legal-pages';
import * as snapshotStore from '@/lib/storage/json-store';
import sitemap from '@/app/sitemap';

describe('seo metadata helpers', () => {
  it('should build hreflang alternates for all 4 public locales plus x-default', () => {
    const baseUrl = getSiteBaseUrl();
    const alternates = buildLocaleAlternates('en', '/channel/lottedfs');

    expect(alternates.canonical).toBe(`${baseUrl}/en/channel/lottedfs`);
    expect(alternates.languages).toEqual({
      en: `${baseUrl}/en/channel/lottedfs`,
      ja: `${baseUrl}/ja/channel/lottedfs`,
      'zh-CN': `${baseUrl}/zh-CN/channel/lottedfs`,
      'zh-TW': `${baseUrl}/zh-TW/channel/lottedfs`,
      'x-default': `${baseUrl}/en/channel/lottedfs`,
    });
  });

  it('should handle root locale path without trailing slash', () => {
    const baseUrl = getSiteBaseUrl();
    const alternates = buildLocaleAlternates('ja', '');

    expect(alternates.canonical).toBe(`${baseUrl}/ja`);
    expect(alternates.languages['x-default']).toBe(`${baseUrl}/en`);
  });

  it('should configure noindex and nofollow on /admin layout metadata', () => {
    expect(adminMetadata.robots).toEqual({ index: false, follow: false });
  });

  it('should format ads.txt record from AdSense client ID', () => {
    expect(buildAdsTxtContent('ca-pub-1234567890123456')).toBe(
      'google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n'
    );
    expect(buildAdsTxtContent('pub-1234567890123456')).toBe(
      'google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n'
    );
    expect(buildAdsTxtContent(undefined)).toMatch(/^# PickKR ads\.txt/);
    expect(buildAdsTxtContent('')).toMatch(/^# PickKR ads\.txt/);
    expect(buildAdsTxtContent('ca-pub-placeholder')).toMatch(/^# PickKR ads\.txt/);
  });

  it('normalizes the publisher ID and gates the advertising script independently', () => {
    vi.stubEnv('NEXT_PUBLIC_ADSENSE_CLIENT_ID', ' pub-1234567890123456 ');
    vi.stubEnv('ADSENSE_ENABLE_ADS', undefined);
    try {
      expect(getAdSenseClientId()).toBe('ca-pub-1234567890123456');
      expect(buildAdSenseMetaOther('1234567890123456')).toEqual({
        'google-adsense-account': 'ca-pub-1234567890123456',
      });
      expect(getAdSenseScriptClientId()).toBeUndefined();

      vi.stubEnv('ADSENSE_ENABLE_ADS', 'true');
      expect(getAdSenseScriptClientId()).toBe('ca-pub-1234567890123456');

      vi.stubEnv('NEXT_PUBLIC_ADSENSE_CLIENT_ID', 'ca-pub-placeholder');
      expect(getAdSenseScriptClientId()).toBeUndefined();
      expect(buildAdSenseMetaOther('ca-pub-placeholder')).toBeUndefined();
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it('should serve default PickKR ads.txt record from /ads.txt route when env var is unset', async () => {
    try {
      vi.stubEnv('NEXT_PUBLIC_ADSENSE_CLIENT_ID', undefined);
      expect(getAdSenseClientId()).toBe('ca-pub-8675396341594553');
      const res = getAdsTxt();
      expect(res.headers.get('Content-Type')).toBe('text/plain; charset=utf-8');
      expect(await res.text()).toBe(
        'google.com, pub-8675396341594553, DIRECT, f08c47fec0942fa0\n'
      );

      vi.stubEnv('NEXT_PUBLIC_ADSENSE_CLIENT_ID', '   ');
      expect(getAdSenseClientId()).toBe('ca-pub-8675396341594553');
      const blankEnvRes = getAdsTxt();
      expect(await blankEnvRes.text()).toBe(
        'google.com, pub-8675396341594553, DIRECT, f08c47fec0942fa0\n'
      );
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it('should default site base URL to PickKR and build AdSense metadata.other', () => {
    const prev = process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.NEXT_PUBLIC_SITE_URL;
    try {
      expect(getSiteBaseUrl()).toBe('https://pickkr.vercel.app');
    } finally {
      if (prev !== undefined) process.env.NEXT_PUBLIC_SITE_URL = prev;
    }

    expect(buildAdSenseMetaOther('ca-pub-1234567890123456')).toEqual({
      'google-adsense-account': 'ca-pub-1234567890123456',
    });
    expect(buildAdSenseMetaOther(undefined)).toBeUndefined();
    expect(buildAdSenseMetaOther('  ')).toBeUndefined();
  });

  it('should generate deterministic sitemap timestamps and exclude /admin', async () => {
    const first = await sitemap();
    await new Promise((r) => setTimeout(r, 15));
    const second = await sitemap();

    expect(first.length).toBe(second.length);
    expect(first.some((entry) => entry.url.includes('/admin'))).toBe(false);

    const serialize = (entries: typeof first) =>
      entries.map((e) => ({
        url: e.url,
        lastModified:
          e.lastModified instanceof Date ? e.lastModified.toISOString() : e.lastModified,
      }));
    expect(serialize(first)).toEqual(serialize(second));

    const legalEntry = first.find((entry) => entry.url.endsWith('/en/legal/privacy'));
    expect(legalEntry).toBeDefined();
    const legalLastMod =
      legalEntry?.lastModified instanceof Date
        ? legalEntry.lastModified.toISOString()
        : String(legalEntry?.lastModified);
    expect(legalLastMod.startsWith(getLegalPage('privacy', 'en').lastUpdated)).toBe(true);

    for (const entry of first) {
      expect(Object.keys(entry.alternates?.languages ?? {}).sort()).toEqual([
        'en',
        'ja',
        'x-default',
        'zh-CN',
        'zh-TW',
      ]);
    }
  });

  it('uses the later of the editorial and snapshot dates for home and channel pages', async () => {
    const editorialDate = new Date('2026-11-18');
    const olderSnapshot = '2026-11-14T03:18:27.552Z';
    const newerSnapshot = '2026-11-21T09:30:00.000Z';
    const readSnapshot = vi.spyOn(snapshotStore, 'readChannelSnapshot').mockImplementation(async (_, channel) => {
      if (channel === 'daisomall') return null;
      const publishedAt = channel === 'missha' ? newerSnapshot : olderSnapshot;
      return {
        snapshot_id: 'test-snapshot',
        channel,
        status: 'PUBLISHED',
        collected_at: publishedAt,
        published_at: publishedAt,
        items: [],
      };
    });

    try {
      const entries = await sitemap();
      readSnapshot.mockResolvedValue(null);
      const entriesWithoutSnapshots = await sitemap();
      const baseUrl = getSiteBaseUrl();

      for (const locale of PUBLIC_LOCALES) {
        const home = `${baseUrl}/${locale}`;
        expect(entries.find(({ url }) => url === home)?.lastModified).toEqual(new Date(newerSnapshot));
        expect(entries.find(({ url }) => url === `${home}/channel/missha`)?.lastModified).toEqual(new Date(newerSnapshot));
        expect(entries.find(({ url }) => url === `${home}/channel/lottedfs`)?.lastModified).toEqual(editorialDate);
        expect(entries.find(({ url }) => url === `${home}/channel/daisomall`)?.lastModified).toEqual(editorialDate);
        expect(entriesWithoutSnapshots.find(({ url }) => url === home)?.lastModified).toEqual(editorialDate);
      }
    } finally {
      readSnapshot.mockRestore();
    }
  });

  it('should build OpenGraph metadata and descriptive home page title', async () => {
    expect(toOpenGraphLocale('en')).toBe('en_US');
    expect(toOpenGraphLocale('ja')).toBe('ja_JP');
    expect(toOpenGraphLocale('zh-CN')).toBe('zh_CN');
    expect(toOpenGraphLocale('zh-TW')).toBe('zh_TW');

    const meta = buildPageMetadata({
      locale: 'en',
      subPath: '/guides',
      title: 'Shopping Guides | PickKR',
      description: 'Guide summary',
    });
    expect(meta.openGraph).toEqual({
      title: 'Shopping Guides | PickKR',
      description: 'Guide summary',
      url: `${getSiteBaseUrl()}/en/guides`,
      siteName: 'PickKR',
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: 'Shopping Guides | PickKR',
        },
      ],
    });
    expect(meta.twitter).toEqual({
      card: 'summary_large_image',
      title: 'Shopping Guides | PickKR',
      description: 'Guide summary',
      images: [DEFAULT_OG_IMAGE],
    });

    const t = getUiMessages('en');
    const homeMeta = await generateHomeMetadata({
      params: Promise.resolve({ locale: 'en' }),
    });
    expect(String(homeMeta.title).length).toBeGreaterThan(15);
    expect(String(homeMeta.title)).toContain('PickKR');
    expect(String(homeMeta.title)).toContain(t.siteSubtitle);
    expect(homeMeta.openGraph).toBeDefined();
  });

  it('should build BreadcrumbList JSON-LD with 1-based positions and absolute URLs', () => {
    const baseUrl = getSiteBaseUrl();
    const jsonLd = buildBreadcrumbJsonLd([
      { name: 'PickKR', path: '/en' },
      { name: 'Shopping Guides', path: '/en/guides' },
    ]);

    expect(jsonLd).toEqual({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PickKR',
          item: `${baseUrl}/en`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Shopping Guides',
          item: `${baseUrl}/en/guides`,
        },
      ],
    });
  });

  it('should not configure a temporary 307 redirect on / and keeps canonical metadata on /en', async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    expect(redirects.some((r) => r.source === '/')).toBe(false);
    const enMeta = await generateHomeMetadata({ params: Promise.resolve({ locale: 'en' }) });
    expect(enMeta?.alternates?.canonical).toBe(`${getSiteBaseUrl()}/en`);
  });

  it('should include naver-site-verification meta tag in root layout metadata', () => {
    expect(rootLayoutMetadata.verification).toEqual({
      other: {
        'naver-site-verification': '19d4de2d66d200a2d4acd246a441afc7506d7ef1',
      },
    });
  });

  it('should serve the Google Search Console verification HTML file from public/', () => {
    const filePath = join(process.cwd(), 'public', 'googlea554b8885522e5b6.html');
    const content = readFileSync(filePath, 'utf8');
    expect(content).toBe('google-site-verification: googlea554b8885522e5b6.html');
  });

  it('should render Vercel Analytics inside locale layout body and CDN preconnect links in head', async () => {
    const tree = (await LocaleLayout({
      children: 'test-child',
      params: Promise.resolve({ locale: 'en' }),
    })) as { props: { children: [unknown, { props: { children: unknown[] } }] } };
    const bodyChildren = tree.props.children[1].props.children;
    const hasAnalytics = bodyChildren.some(
      (child) =>
        typeof child === 'object' &&
        child !== null &&
        'type' in child &&
        (child as { type: unknown }).type === Analytics
    );
    expect(hasAnalytics).toBe(true);

    const html = renderToStaticMarkup(
      await LocaleLayout({
        children: 'test-child',
        params: Promise.resolve({ locale: 'en' }),
      })
    );
    for (const origin of [
      'https://static.lottedfs.com',
      'https://missha.com',
      'https://cdn.daisomall.co.kr',
      'https://images.unsplash.com',
    ]) {
      expect(html).toContain(`<link rel="preconnect" href="${origin}"`);
    }
  });

  it('should build product image alt text including brand without duplication', () => {
    expect(buildProductImageAlt('AESTURA', 'Atobarrier365 Cream')).toBe(
      'AESTURA Atobarrier365 Cream'
    );
    expect(buildProductImageAlt('MISSHA', 'MISSHA M Perfect Cover BB Cream RX')).toBe(
      'MISSHA M Perfect Cover BB Cream RX'
    );
    expect(buildProductImageAlt('', 'Lip Sleeping Mask')).toBe('Lip Sleeping Mask');
  });

  it('should include image URLs in sitemap entries for channels and guides', async () => {
    const entries = await sitemap();
    const channelEntry = entries.find((e) => e.url.endsWith('/en/channel/lottedfs'));
    const guideEntry = entries.find((e) => e.url.includes('/en/guides/'));
    expect(channelEntry?.images?.length).toBeGreaterThan(0);
    expect(guideEntry?.images?.length).toBe(1);
  });

  it('should provide public/llms.txt for AI search crawlers (GEO)', () => {
    const llmsPath = join(process.cwd(), 'public', 'llms.txt');
    const content = readFileSync(llmsPath, 'utf8');
    expect(content).toContain('PickKR');
    expect(content).toContain('/en/channel/lottedfs');
    expect(content).toContain('/en/guides');
  });

  it('should configure baseline HTTP security headers in next.config.ts', async () => {
    const headerRules = (await nextConfig.headers?.()) ?? [];
    const globalRule = headerRules.find((rule) => rule.source === '/:path*');
    expect(globalRule).toBeDefined();

    const headerMap = new Map(
      (globalRule?.headers ?? []).map((h) => [h.key.toLowerCase(), h.value])
    );
    expect(headerMap.get('x-content-type-options')).toBe('nosniff');
    expect(headerMap.get('x-frame-options')).toBe('DENY');
    expect(headerMap.get('referrer-policy')).toBe('strict-origin-when-cross-origin');
    expect(headerMap.get('permissions-policy')).toBe('camera=(), microphone=(), geolocation=()');

    const csp = headerMap.get('content-security-policy') ?? '';
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("base-uri 'self'");
  });

  it('should format SEO titles cleanly within maxLength without cutting words or duplicating brand', () => {
    expect(formatSeoTitle('Short Title', 'PickKR', 60)).toBe('Short Title | PickKR');
    expect(formatSeoTitle('About PickKR', 'PickKR', 60)).toBe('About PickKR');
    expect(formatSeoTitle('PickKRについて', 'PickKR', 60)).toBe('PickKRについて');
    const formatted = formatSeoTitle(
      'Korean Skincare Ingredients Explained: Cica, Mugwort & Low-Molecular Hyaluronic Acid',
      'PickKR',
      60
    );
    expect(formatted.length).toBeLessThanOrEqual(60);
    expect(formatted.endsWith(' | PickKR')).toBe(true);
    expect(formatted).not.toMatch(/\s{2,}\| PickKR$/);
  });

  it('should optimize home, channel, guide, and legal metadata lengths across locales', async () => {
    for (const locale of PUBLIC_LOCALES) {
      const homeMeta = await generateHomeMetadata({ params: Promise.resolve({ locale }) });
      const guidesMeta = await generateGuidesIndexMetadata({ params: Promise.resolve({ locale }) });
      const minDesc = locale === 'en' ? 120 : 60;
      const maxDesc = locale === 'en' ? 160 : 120;

      expect(String(homeMeta.description).length, `${locale} home desc`).toBeGreaterThanOrEqual(minDesc);
      expect(String(homeMeta.description).length, `${locale} home desc`).toBeLessThanOrEqual(maxDesc);
      expect(String(guidesMeta.description).length, `${locale} guides desc`).toBeGreaterThanOrEqual(minDesc);
      expect(String(guidesMeta.description).length, `${locale} guides desc`).toBeLessThanOrEqual(maxDesc);
      expect(String(guidesMeta.title).length, `${locale} guides title`).toBeGreaterThanOrEqual(25);

      const misshaMeta = await generateChannelMetadata({
        params: Promise.resolve({ locale, channel: 'missha' }),
      });
      expect(String(misshaMeta.title).length, `${locale} missha title`).toBeGreaterThanOrEqual(25);
    }

    for (const article of GUIDE_ARTICLES) {
      const meta = await generateGuideDetailMetadata({
        params: Promise.resolve({ locale: 'en', slug: article.slug }),
      });
      expect(String(meta.title).length, `${article.slug} en title`).toBeLessThanOrEqual(60);
    }

    for (const slug of LEGAL_SLUGS) {
      expect(getLegalPage(slug, 'en').paragraphs[0].length, `legal/${slug} en desc`).toBeLessThanOrEqual(160);
    }
  });

  it('should build Organization JSON-LD with canonical @id, raster ImageObject logo, publishingPrinciples, and contactPoint', () => {
    const baseUrl = getSiteBaseUrl();
    const org = buildOrganizationJsonLd();
    expect(org).toEqual({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: 'PickKR',
      url: baseUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/logo-512.png`,
        width: 512,
        height: 512,
      },
      email: 'codenum404@gmail.com',
      description: 'Korea Travel Beauty Guide & Weekly Top 20 Best Sellers',
      publishingPrinciples: `${baseUrl}/en/legal/about`,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'editorial',
        email: 'codenum404@gmail.com',
        url: `${baseUrl}/en/legal/contact`,
        availableLanguage: ['en', 'ja', 'zh-CN', 'zh-TW'],
      },
    });
  });

  it('should build multilingual WebSite JSON-LD with unified canonical @id and url', () => {
    const baseUrl = getSiteBaseUrl();
    expect(buildWebSiteJsonLd()).toEqual({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      name: 'PickKR',
      description: 'Korea Travel Beauty Guide & Weekly Top 20 Best Sellers',
      url: baseUrl,
      inLanguage: ['en', 'ja', 'zh-CN', 'zh-TW'],
      publisher: {
        '@id': `${baseUrl}/#organization`,
      },
    });
  });

  it('should build CollectionPage + ordered ItemList for channels and ImageObject/WebPage Article JSON-LD', () => {
    const baseUrl = getSiteBaseUrl();
    const channelSchema = buildChannelItemListJsonLd(
      'en',
      'lottedfs',
      'Lotte Duty Free Beauty Top 20',
      'Weekly duty-free ranking',
      [{ rank: 1, name: '[47% Off 2+] PRRETI Lip Mask', image: 'https://example.com/1.jpg' }],
      '2026-12-09'
    );
    expect(channelSchema).toEqual({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Lotte Duty Free Beauty Top 20',
      description: 'Weekly duty-free ranking',
      url: `${baseUrl}/en/channel/lottedfs`,
      inLanguage: 'en',
      dateModified: '2026-12-09',
      publisher: { '@id': `${baseUrl}/#organization` },
      mainEntity: {
        '@type': 'ItemList',
        name: 'Lotte Duty Free Beauty Top 20',
        url: `${baseUrl}/en/channel/lottedfs`,
        inLanguage: 'en',
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: 1,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'PRRETI Lip Mask',
            url: `${baseUrl}/en/channel/lottedfs#lottedfs-rank-1`,
            image: 'https://example.com/1.jpg',
          },
        ],
      },
    });

    const articleSchema = buildGuideArticleJsonLd({
      locale: 'en',
      slug: 'sample-guide',
      headline: 'Sample Guide',
      description: 'Guide summary',
      image: 'https://images.unsplash.com/photo-1554310603-d39d43033735?auto=format&fit=crop&w=1200&h=630&q=80',
      datePublished: '2026-11-13',
      dateModified: '2026-12-10',
      siteTitle: 'PickKR',
    });
    expect(articleSchema.image).toEqual({
      '@type': 'ImageObject',
      url: 'https://images.unsplash.com/photo-1554310603-d39d43033735?auto=format&fit=crop&w=1200&h=630&q=80',
      width: 1200,
      height: 630,
    });
    expect(articleSchema.mainEntityOfPage).toEqual({
      '@type': 'WebPage',
      '@id': `${baseUrl}/en/guides/sample-guide`,
    });
    expect(articleSchema.author).toEqual({
      '@type': 'Organization',
      name: 'PickKR Editorial Team',
      url: `${baseUrl}/en/legal/about#editorial-standards`,
    });
    expect(articleSchema.publisher.logo).toEqual({
      '@type': 'ImageObject',
      url: `${baseUrl}/logo-512.png`,
      width: 512,
      height: 512,
    });
  });

  it('builds responsive Unsplash srcSet strings and leaves non-Unsplash URLs undefined', () => {
    const unsplash = 'https://images.unsplash.com/photo-1554310603-d39d43033735?auto=format&fit=crop&w=1200&h=630&q=80';
    const srcSet = buildUnsplashSrcSet(unsplash);
    expect(srcSet).toContain('w=400');
    expect(srcSet).toContain('400w');
    expect(srcSet).toContain('800w');
    expect(srcSet).toContain('1200w');
    expect(buildUnsplashSrcSet('https://static.lottedfs.com/item.jpg')).toBeUndefined();
  });

  it('declares explicit AI search crawler allow rules alongside wildcard in robots.ts', () => {
    const config = robots();
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
    const agents = rules.flatMap((r) => (Array.isArray(r.userAgent) ? r.userAgent : [r.userAgent]));
    expect(agents).toContain('*');
    expect(agents).toContain('OAI-SearchBot');
    expect(agents).toContain('Claude-SearchBot');
    expect(agents).toContain('PerplexityBot');
  });

  it('should build AboutPage, ContactPage, and Guides CollectionPage JSON-LD referencing #organization', () => {
    const baseUrl = getSiteBaseUrl();
    expect(buildLegalPageJsonLd('about', 'en', 'About PickKR', 'Editorial guide')).toEqual({
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About PickKR',
      description: 'Editorial guide',
      url: `${baseUrl}/en/legal/about`,
      inLanguage: 'en',
      mainEntity: { '@id': `${baseUrl}/#organization` },
    });
    expect(buildLegalPageJsonLd('contact', 'ja', 'お問い合わせ', 'Contact info')).toEqual({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'お問い合わせ',
      description: 'Contact info',
      url: `${baseUrl}/ja/legal/contact`,
      inLanguage: 'ja',
      mainEntity: { '@id': `${baseUrl}/#organization` },
    });
    expect(buildLegalPageJsonLd('privacy', 'en', 'Privacy Policy', 'Privacy')).toBeNull();

    const collection = buildGuidesCollectionJsonLd(
      'en',
      'Shopping Guides',
      'K-Beauty guides',
      [
        { name: 'Guide 1', slug: 'guide-1' },
        { name: 'Guide 2', slug: 'guide-2' },
      ]
    );
    expect(collection).toEqual({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Shopping Guides',
      description: 'K-Beauty guides',
      url: `${baseUrl}/en/guides`,
      inLanguage: 'en',
      publisher: { '@id': `${baseUrl}/#organization` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: 2,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Guide 1', url: `${baseUrl}/en/guides/guide-1` },
          { '@type': 'ListItem', position: 2, name: 'Guide 2', url: `${baseUrl}/en/guides/guide-2` },
        ],
      },
    });
  });

  it('aligns ChannelTop20Page ItemList JSON-LD URL fragments with scoped product DOM IDs', async () => {
    const tree = await ChannelTop20Page({
      params: Promise.resolve({ locale: 'en', channel: 'missha' }),
    });
    const html = renderToStaticMarkup(tree);
    expect(html).toContain('/en/channel/missha#missha-rank-1');
    expect(html).not.toContain('/en/channel/missha#rank-1');
  });

  it('should list all guide article URLs and ranking methodology in public/llms.txt', () => {
    const llmsPath = join(process.cwd(), 'public', 'llms.txt');
    const content = readFileSync(llmsPath, 'utf8');
    expect(content).toContain('/en/legal/about#ranking-sources');
    for (const article of GUIDE_ARTICLES) {
      expect(content, `llms.txt missing ${article.slug}`).toContain(`/en/guides/${article.slug}`);
    }
  });

  it('sanitizes external product URLs by decoding repeated &amp; entities and removing control whitespace', () => {
    expect(
      sanitizeExternalUrl('https://www.mynunc.com/product/goods/view-goods?goodsId=BO00112475&amp;amp;dspCateId=')
    ).toBe('https://www.mynunc.com/product/goods/view-goods?goodsId=BO00112475&dspCateId=');
    expect(
      sanitizeExternalUrl('https://www.mynunc.com/product/goods/view-goods?goodsId=\tBO00112426\n')
    ).toBe('https://www.mynunc.com/product/goods/view-goods?goodsId=BO00112426');
  });

  it('blocks javascript:/data: URIs in sanitizeExternalUrl and escapes script breakout characters in safeJsonLdStringify', async () => {
    const metadataMod = await import('../metadata');
    expect(metadataMod.sanitizeExternalUrl('javascript:alert(1)')).toBe('#');
    expect(metadataMod.sanitizeExternalUrl('java\tscript:alert(1)')).toBe('#');
    expect(metadataMod.sanitizeExternalUrl('data:text/html,<script>alert(1)</script>')).toBe('#');

    expect(typeof metadataMod.safeJsonLdStringify).toBe('function');
    const serialized = metadataMod.safeJsonLdStringify({
      name: '</script><script>alert(1)</script>&\u2028\u2029',
    });
    expect(serialized).not.toContain('</script>');
    expect(serialized).toContain('\\u003c/script\\u003e');
    expect(serialized).toContain('\\u0026');
    expect(serialized).toContain('\\u2028');
    expect(serialized).toContain('\\u2029');

    expect(buildUnsplashSrcSet('https://evil.com/?ref=images.unsplash.com&w=1200&h=630')).toBeUndefined();
    const baseOnly = buildUnsplashSrcSet('https://images.unsplash.com/photo-1554310603-d39d43033735');
    expect(baseOnly).toContain('w=400');
    expect(baseOnly).toContain('h=210');
  });
});
