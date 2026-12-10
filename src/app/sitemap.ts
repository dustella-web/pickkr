import type { MetadataRoute } from 'next';
import { PUBLIC_LOCALES, type PublicLocale } from '@/lib/i18n/messages';
import { buildLocaleAlternates, escapeXmlUrl } from '@/lib/seo/metadata';
import { getChannelEditorial, HOME_EDITORIAL_UPDATED_AT } from '@/lib/content/channel-editorial';
import { GUIDE_ARTICLES, getGuideCoverImage } from '@/lib/content/guides';
import { getLegalPage, LEGAL_SLUGS } from '@/lib/content/legal-pages';
import { readChannelSnapshot } from '@/lib/storage/json-store';

const CHANNELS = ['lottedfs', 'missha', 'daisomall'] as const;
const GUIDES_INDEX_PUBLISHED_AT = new Date('2026-11-14');

function buildSitemapEntry(
  locale: PublicLocale,
  subPath: string,
  lastModified: Date,
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'],
  priority: number,
  images?: string[]
): MetadataRoute.Sitemap[number] {
  const alternates = buildLocaleAlternates(locale, subPath);
  return {
    url: alternates.canonical,
    lastModified,
    changeFrequency,
    priority,
    alternates: { languages: alternates.languages },
    ...(images && images.length > 0 ? { images: images.map(escapeXmlUrl) } : {}),
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  const channelEntries = await Promise.all(
    CHANNELS.map(async (channel) => {
      const snapshot = await readChannelSnapshot('published', channel);
      const publishedAt = new Date(snapshot?.published_at ?? 0);
      const editorialUpdatedAt = new Date(getChannelEditorial(channel).updatedAt);
      const lastModified = publishedAt > editorialUpdatedAt ? publishedAt : editorialUpdatedAt;
      const images = (snapshot?.items ?? [])
        .slice(0, 20)
        .map((item) => item.image_url)
        .filter((url): url is string => Boolean(url));
      return { channel, lastModified, images };
    })
  );

  const latestHomeDate = channelEntries.reduce(
    (latest, { lastModified }) => (lastModified > latest ? lastModified : latest),
    new Date(HOME_EDITORIAL_UPDATED_AT)
  );

  const latestGuideDate = GUIDE_ARTICLES.reduce((latest, article) => {
    const dt = new Date(article.updatedAt ?? article.publishedAt);
    return dt.getTime() > latest.getTime() ? dt : latest;
  }, GUIDES_INDEX_PUBLISHED_AT);

  for (const locale of PUBLIC_LOCALES) {
    entries.push(buildSitemapEntry(locale, '', latestHomeDate, 'weekly', 1.0));

    for (const { channel, lastModified, images } of channelEntries) {
      entries.push(
        buildSitemapEntry(
          locale,
          `/channel/${channel}`,
          lastModified,
          'weekly',
          0.9,
          images
        )
      );
    }

    entries.push(buildSitemapEntry(locale, '/guides', latestGuideDate, 'weekly', 0.8));
    entries.push(
      buildSitemapEntry(locale, '/tools/tax-refund-calculator', latestHomeDate, 'monthly', 0.85)
    );

    for (const guide of GUIDE_ARTICLES) {
      entries.push(
        buildSitemapEntry(
          locale,
          `/guides/${guide.slug}`,
          new Date(guide.updatedAt ?? guide.publishedAt),
          'monthly',
          0.7,
          [getGuideCoverImage(guide.slug)]
        )
      );
    }

    for (const legal of LEGAL_SLUGS) {
      const modified = new Date(getLegalPage(legal, locale).lastUpdated);
      entries.push(buildSitemapEntry(locale, `/legal/${legal}`, modified, 'yearly', 0.3));
    }
  }

  return entries;
}
