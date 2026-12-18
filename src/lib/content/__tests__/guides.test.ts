import { describe, it, expect } from 'vitest';
import {
  DAISO_BEAUTY_SOURCE,
  LOTTE_DFS_BEAUTY_SOURCE,
  MISSHA_SKINCARE_SOURCE,
} from '../guide-sources';
import {
  GUIDE_ARTICLES,
  estimateReadingMinutes,
  formatReadingTime,
  getGuideBySlug,
  getGuideCoverImage,
  getLocalizedCategory,
  getRelatedGuides,
} from '../guides';
import { PUBLIC_LOCALES } from '@/lib/i18n/messages';

const CORE_ENRICHED_SLUGS = [
  'seoul-kbeauty-shopping-channels-compared',
  'daiso-korea-beauty-under-5-dollars',
  'kbeauty-skincare-ingredients-guide',
  'seoul-beauty-districts-myeongdong-hongdae-seongsu',
  'korea-duty-free-and-tax-refund-tips',
  'airport-liquid-rules-and-packing-kbeauty',
] as const;

const PRIORITY_HUB_SLUGS = [
  'seoul-kbeauty-shopping-channels-compared',
  'korea-duty-free-and-tax-refund-tips',
  'daiso-korea-beauty-under-5-dollars',
  'missha-bestsellers-bb-cream-vs-artemisia',
  'winter-barrier-creams-aestura-larocheposay-kiehls',
] as const;

const NEW_SPOKE_SLUGS = [
  'olive-young-korea-best-sellers-and-big-sale-guide',
  'best-korean-sunscreens-to-buy-in-korea',
  'vt-reedle-shot-daiso-vs-olive-young',
] as const;

describe('GUIDE_ARTICLES', () => {
  it('should keep at least 15 guides in the published collection', () => {
    expect(GUIDE_ARTICLES.length).toBeGreaterThanOrEqual(15);
  });

  it('should have unique slugs and complete 4-locale content for every article', () => {
    const slugs = new Set<string>();
    const uniqueCovers = new Set<string>();
    for (const article of GUIDE_ARTICLES) {
      expect(slugs.has(article.slug)).toBe(false);
      slugs.add(article.slug);

      for (const locale of PUBLIC_LOCALES) {
        expect(article.title[locale].trim().length).toBeGreaterThan(5);
        expect(article.summary[locale].trim().length).toBeGreaterThan(10);
        expect(article.sections[locale].length).toBeGreaterThanOrEqual(5);
        for (const sec of article.sections[locale]) {
          expect(sec.heading.trim().length).toBeGreaterThan(3);
          expect(sec.body.trim().length).toBeGreaterThan(0);
        }
      }

      const cover = getGuideCoverImage(article.slug);
      expect(cover).toMatch(/^https:\/\//);
      expect(cover).not.toMatch(/lottedfs\.com|daisomall\.co\.kr|missha\.com/);
      expect(cover).toContain('w=1200');
      expect(cover).toContain('h=630');
      uniqueCovers.add(cover);
    }
    expect(uniqueCovers.size).toBe(GUIDE_ARTICLES.length);
  });

  it.each([
    {
      slug: 'korea-duty-free-and-tax-refund-tips',
      urls: [
        'https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=248765',
        'https://www.airport.kr/ap_en/1425/subview.do',
        'https://www.airport.kr/ap_en/1531/subview.do',
        'https://airinfo.airport.kr/ap_en/1468/subview.do',
      ],
    },
    {
      slug: 'airport-liquid-rules-and-packing-kbeauty',
      urls: [
        'https://airinfo.airport.kr/ap_en/1433/subview.do',
        'https://airinfo.airport.kr/ap_en/1468/subview.do',
        'https://www.airport.kr/ap_en/1425/subview.do',
      ],
    },
  ])('includes official sources with localized labels for $slug', ({ slug, urls }) => {
    const sources = getGuideBySlug(slug)?.sources ?? [];

    expect(sources.map(({ href }) => href)).toEqual(expect.arrayContaining(urls));
    expect(new Set(sources.map(({ href }) => href)).size).toBe(sources.length);

    for (const source of sources) {
      for (const locale of PUBLIC_LOCALES) {
        expect(source.label[locale]?.trim(), `${source.href} (${locale})`).toBeTruthy();
      }
    }
  });

  it('should spread publishedAt dates across the past month instead of a single day', () => {
    const uniqueDates = new Set<string>();
    for (const article of GUIDE_ARTICLES) {
      expect(article.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(article.publishedAt >= '2026-10-15').toBe(true);
      expect(article.publishedAt <= '2026-11-14').toBe(true);
      uniqueDates.add(article.publishedAt);
    }
    expect(uniqueDates.size).toBeGreaterThanOrEqual(12);
  });

  it('should localize guide categories and reading times for all public locales', () => {
    const categories = [...new Set(GUIDE_ARTICLES.map((a) => a.category))];
    for (const cat of categories) {
      for (const locale of PUBLIC_LOCALES) {
        const label = getLocalizedCategory(cat, locale);
        expect(label.trim().length).toBeGreaterThan(1);
        if (locale !== 'en') {
          expect(label).not.toBe(cat);
        }
      }
    }

    expect(formatReadingTime(8, 'en')).toBe('8 min read');
    expect(formatReadingTime(8, 'ja')).toContain('8');
    expect(formatReadingTime(8, 'zh-CN')).toContain('8');
    expect(formatReadingTime(8, 'zh-TW')).toContain('8');
  });

  it('should return distinct related guides excluding the current slug', () => {
    for (const article of GUIDE_ARTICLES) {
      const related = getRelatedGuides(article.slug, 3);
      expect(related.length).toBe(3);
      const slugs = new Set(related.map((item) => item.slug));
      expect(slugs.size).toBe(3);
      expect(slugs.has(article.slug)).toBe(false);
    }
  });

  it('matches readingMinutes to actual English content length within 1 minute', () => {
    for (const article of GUIDE_ARTICLES) {
      const estimated = estimateReadingMinutes(article);
      expect(
        Math.abs(article.readingMinutes - estimated),
        `${article.slug}: readingMinutes=${article.readingMinutes}, estimated=${estimated}`
      ).toBeLessThanOrEqual(1);
    }
  });

  it('avoids traditional-Chinese typos in zh-CN and unhedged fixed VAT refund percentages', () => {
    for (const article of GUIDE_ARTICLES) {
      const zhCnText = [
        article.title['zh-CN'],
        article.summary['zh-CN'],
        ...article.sections['zh-CN'].flatMap((s) => [s.heading, s.body]),
      ].join(' ');
      expect(zhCnText, `${article.slug} zh-CN contains 貨`).not.toContain('貨');

      for (const locale of PUBLIC_LOCALES) {
        const bodyText = article.sections[locale].map((s) => s.body).join(' ');
        expect(
          bodyText,
          `${article.slug} (${locale}) contains fixed 7-9% claim`
        ).not.toMatch(/7%\s*[–~～〜-]\s*9%/);
      }
    }
  });

  it('provides deep structured content (keyTakeaways, comparisonTable, >=550 EN words) for core 6 guides and >=4 guides with official sources', () => {
    const withSources = GUIDE_ARTICLES.filter((a) => (a.sources?.length ?? 0) > 0);
    expect(withSources.length).toBeGreaterThanOrEqual(4);

    for (const slug of CORE_ENRICHED_SLUGS) {
      const article = getGuideBySlug(slug);
      expect(article, `Missing core guide ${slug}`).toBeDefined();
      if (!article) continue;

      expect(article.keyTakeaways, `${slug} missing keyTakeaways`).toBeDefined();
      expect(article.comparisonTable, `${slug} missing comparisonTable`).toBeDefined();

      for (const locale of PUBLIC_LOCALES) {
        const takeaways = article.keyTakeaways?.[locale] ?? [];
        expect(takeaways.length, `${slug} (${locale}) takeaways`).toBeGreaterThanOrEqual(3);
        for (const item of takeaways) {
          expect(item.trim().length).toBeGreaterThan(8);
        }

        const table = article.comparisonTable;
        expect(table?.heading[locale].trim().length).toBeGreaterThan(5);
        const cols = table?.columns[locale] ?? [];
        const rows = table?.rows[locale] ?? [];
        expect(cols.length, `${slug} (${locale}) columns`).toBeGreaterThanOrEqual(3);
        expect(rows.length, `${slug} (${locale}) rows`).toBeGreaterThanOrEqual(3);
        for (const row of rows) {
          expect(row.length, `${slug} (${locale}) row cell count`).toBe(cols.length);
          for (const cell of row) {
            expect(cell.trim().length).toBeGreaterThan(0);
          }
        }
      }

      const enWords = [
        ...article.sections.en.flatMap((s) => [s.heading, s.body]),
        ...(article.keyTakeaways?.en ?? []),
        ...(article.comparisonTable
          ? [
              article.comparisonTable.heading.en,
              ...article.comparisonTable.columns.en,
              ...article.comparisonTable.rows.en.flat(),
            ]
          : []),
      ]
        .join(' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;

      expect(enWords, `${slug} EN word count=${enWords}`).toBeGreaterThanOrEqual(550);
    }
  });

  it('routes at least 3 cluster incoming links via getRelatedGuides to each of the 5 priority hub guides', () => {
    const incomingCounts = new Map<string, number>(
      PRIORITY_HUB_SLUGS.map((slug) => [slug, 0])
    );

    for (const article of GUIDE_ARTICLES) {
      for (const related of getRelatedGuides(article.slug, 3)) {
        if (incomingCounts.has(related.slug)) {
          incomingCounts.set(related.slug, (incomingCounts.get(related.slug) ?? 0) + 1);
        }
      }
    }

    for (const hubSlug of PRIORITY_HUB_SLUGS) {
      expect(
        incomingCounts.get(hubSlug) ?? 0,
        `Incoming related links to ${hubSlug}`
      ).toBeGreaterThanOrEqual(3);
    }
  });

  it('expands all 5 priority hub guides to >=1200 EN words with comparisonTable, keyTakeaways, and official sources', () => {
    for (const slug of PRIORITY_HUB_SLUGS) {
      const article = getGuideBySlug(slug);
      expect(article, `Missing priority hub ${slug}`).toBeDefined();
      if (!article) continue;

      expect(article.sources?.length ?? 0, `${slug} sources`).toBeGreaterThanOrEqual(2);
      expect(article.keyTakeaways, `${slug} missing keyTakeaways`).toBeDefined();
      expect(article.comparisonTable, `${slug} missing comparisonTable`).toBeDefined();

      for (const locale of PUBLIC_LOCALES) {
        expect(
          article.keyTakeaways?.[locale]?.length ?? 0,
          `${slug} (${locale}) keyTakeaways`
        ).toBeGreaterThanOrEqual(3);
        const table = article.comparisonTable;
        const cols = table?.columns[locale] ?? [];
        const rows = table?.rows[locale] ?? [];
        expect(cols.length, `${slug} (${locale}) columns`).toBeGreaterThanOrEqual(3);
        expect(rows.length, `${slug} (${locale}) rows`).toBeGreaterThanOrEqual(3);
        if (slug === 'seoul-kbeauty-shopping-channels-compared') {
          expect(rows.length, `${slug} (${locale}) 4-channel rows`).toBeGreaterThanOrEqual(4);
          expect(rows.flat().join(' ')).toMatch(/Olive Young|オリーブヤング/);
          expect(rows.flat().join(' ')).toContain('55,000');
          expect(rows.flat().join(' ')).not.toContain('35,000');
        }
      }

      const enWords = [
        ...article.sections.en.flatMap((s) => [s.heading, s.body]),
        ...(article.keyTakeaways?.en ?? []),
        ...(article.comparisonTable
          ? [
              article.comparisonTable.heading.en,
              ...article.comparisonTable.columns.en,
              ...article.comparisonTable.rows.en.flat(),
            ]
          : []),
      ]
        .join(' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;

      expect(enWords, `${slug} EN word count=${enWords}`).toBeGreaterThanOrEqual(1200);
    }
  });

  it('ensures every published guide (18/18) has keyTakeaways, comparisonTable, official sources, and >=600 EN words', () => {
    expect(GUIDE_ARTICLES.length).toBeGreaterThanOrEqual(18);
    for (const article of GUIDE_ARTICLES) {
      expect(article.sources?.length ?? 0, `${article.slug} sources`).toBeGreaterThanOrEqual(1);
      expect(article.keyTakeaways, `${article.slug} missing keyTakeaways`).toBeDefined();
      expect(article.comparisonTable, `${article.slug} missing comparisonTable`).toBeDefined();

      for (const locale of PUBLIC_LOCALES) {
        const takeaways = article.keyTakeaways?.[locale] ?? [];
        expect(takeaways.length, `${article.slug} (${locale}) takeaways`).toBeGreaterThanOrEqual(3);
        for (const bullet of takeaways) {
          expect(bullet.trim().length, `${article.slug} (${locale}) takeaway empty`).toBeGreaterThan(8);
        }

        const table = article.comparisonTable;
        const cols = table?.columns[locale] ?? [];
        const rows = table?.rows[locale] ?? [];
        expect(cols.length, `${article.slug} (${locale}) columns`).toBeGreaterThanOrEqual(3);
        expect(rows.length, `${article.slug} (${locale}) rows`).toBeGreaterThanOrEqual(3);
        for (const row of rows) {
          expect(row.length, `${article.slug} (${locale}) cell count`).toBe(cols.length);
          for (const cell of row) {
            expect(cell.trim().length, `${article.slug} (${locale}) cell empty`).toBeGreaterThan(0);
          }
        }
      }

      const enWords = [
        ...article.sections.en.flatMap((s) => [s.heading, s.body]),
        ...(article.keyTakeaways?.en ?? []),
        ...(article.comparisonTable
          ? [
              article.comparisonTable.heading.en,
              ...article.comparisonTable.columns.en,
              ...article.comparisonTable.rows.en.flat(),
            ]
          : []),
      ]
        .join(' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;

      expect(enWords, `${article.slug} EN word count=${enWords}`).toBeGreaterThanOrEqual(600);
    }
  });

  it('includes the 3 Phase 3 spoke guides (21 total) with >=3 incoming cluster links to every guide', () => {
    expect(GUIDE_ARTICLES.length).toBeGreaterThanOrEqual(21);
    for (const slug of NEW_SPOKE_SLUGS) {
      const article = getGuideBySlug(slug);
      expect(article, `Missing new spoke guide ${slug}`).toBeDefined();
    }

    const incomingCounts = new Map<string, number>(
      GUIDE_ARTICLES.map((article) => [article.slug, 0])
    );
    for (const article of GUIDE_ARTICLES) {
      for (const related of getRelatedGuides(article.slug, 3)) {
        incomingCounts.set(related.slug, (incomingCounts.get(related.slug) ?? 0) + 1);
      }
    }

    for (const article of GUIDE_ARTICLES) {
      expect(
        incomingCounts.get(article.slug) ?? 0,
        `Incoming related links to ${article.slug}`
      ).toBeGreaterThanOrEqual(3);
    }
  });

  it('clarifies 2026 retail-only VAT refund eligibility vs ended medical clinic refunds across all 4 locales', () => {
    const taxGuide = getGuideBySlug('korea-duty-free-and-tax-refund-tips');
    expect(taxGuide).toBeDefined();
    expect(taxGuide?.updatedAt).toBe('2026-12-19');

    expect(taxGuide?.keyTakeaways?.en.join(' ')).toContain('December 31, 2025');
    expect(taxGuide?.keyTakeaways?.ja.join(' ')).toContain('2025年12月31日');
    expect(taxGuide?.keyTakeaways?.['zh-CN'].join(' ')).toContain('2025年12月31日');
    expect(taxGuide?.keyTakeaways?.['zh-TW'].join(' ')).toContain('2025年12月31日');
  });

  it('labels Korean-language official storefront sources with (Korean) in English', () => {
    expect(LOTTE_DFS_BEAUTY_SOURCE.label.en).toContain('(Korean)');
    expect(MISSHA_SKINCARE_SOURCE.label.en).toContain('(Korean)');
    expect(DAISO_BEAUTY_SOURCE.label.en).toContain('(Korean)');
  });
});
