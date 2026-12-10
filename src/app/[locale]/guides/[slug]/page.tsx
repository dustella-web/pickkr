import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PUBLIC_LOCALES, getUiMessages, isPublicLocale, type PublicLocale } from '@/lib/i18n/messages';
import {
  GUIDE_ARTICLES,
  formatReadingTime,
  getGuideBySlug,
  getGuideCoverImage,
  getLocalizedCategory,
  getRelatedGuides,
} from '@/lib/content/guides';
import { buildBreadcrumbJsonLd, buildGuideArticleJsonLd, buildPageMetadata, buildUnsplashSrcSet, formatSeoTitle, safeJsonLdStringify } from '@/lib/seo/metadata';
import { EDITORIAL_STANDARDS_SECTION, getEditorialProfile } from '@/lib/content/editorial-team';
import { GuideVisualChart } from '@/components/guide-visual-chart';
import { PublicShell } from '@/components/ranking-view';

export function generateStaticParams() {
  return PUBLIC_LOCALES.flatMap((locale) =>
    GUIDE_ARTICLES.map((article) => ({ locale, slug: article.slug }))
  );
}

const RELATED_HEADING: Record<PublicLocale, string> = {
  en: 'Recommended K-Beauty Guides',
  ja: 'あわせて読みたいショッピングガイド',
  'zh-CN': '相关韩国美妆购物指南推荐',
  'zh-TW': '相關韓國美妝購物攻略推薦',
};

const EDITORIAL_BYLINE: Record<PublicLocale, { authorLabel: string; takeaways: string; sources: string; updated: string }> = {
  en: {
    authorLabel: 'By PickKR Editorial Team',
    takeaways: 'Quick Checklist & Key Takeaways',
    sources: 'Official sources',
    updated: 'Updated',
  },
  ja: {
    authorLabel: '執筆・監修: PickKR Editorial Team',
    takeaways: 'この記事の要点チェックリスト',
    sources: '公式情報',
    updated: '更新日',
  },
  'zh-CN': {
    authorLabel: '撰稿与核验：PickKR Editorial Team',
    takeaways: '核心要点清单',
    sources: '官方资料',
    updated: '更新于',
  },
  'zh-TW': {
    authorLabel: '撰稿與校對：PickKR Editorial Team',
    takeaways: '重點整理與出發檢查清單',
    sources: '官方資料',
    updated: '更新於',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isPublicLocale(locale)) return {};
  const article = getGuideBySlug(slug);
  if (!article) return {};
  const t = getUiMessages(locale);

  return buildPageMetadata({
    locale,
    subPath: `/guides/${slug}`,
    title: formatSeoTitle(article.title[locale], t.siteTitle, 60),
    description: article.summary[locale],
    type: 'article',
    image: getGuideCoverImage(slug),
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isPublicLocale(locale)) {
    notFound();
  }

  const article = getGuideBySlug(slug);
  if (!article) {
    notFound();
  }

  const t = getUiMessages(locale);
  const profile = getEditorialProfile(locale);
  const coverImage = getGuideCoverImage(slug);
  const relatedGuides = getRelatedGuides(slug, 3);
  const jsonLd = buildGuideArticleJsonLd({
    locale,
    slug,
    headline: article.title[locale],
    description: article.summary[locale],
    image: coverImage,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    siteTitle: t.siteTitle,
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.siteTitle, path: `/${locale}` },
    { name: t.guidesTitle, path: `/${locale}/guides` },
    { name: article.title[locale], path: `/${locale}/guides/${slug}` },
  ]);

  return (
    <PublicShell locale={locale} activeSection="guides" subPath={`/guides/${slug}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(breadcrumbJsonLd) }}
      />
      <article className="mx-auto max-w-4xl overflow-hidden rounded-[32px] border border-[#dee3e9] bg-white">
        <div className="relative aspect-[21/9] w-full overflow-hidden bg-[#f1f4f7]">
          <img
            src={coverImage}
            srcSet={buildUnsplashSrcSet(coverImage)}
            sizes="(max-width: 896px) 100vw, 896px"
            alt={article.title[locale]}
            width={1200}
            height={630}
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="p-6 md:p-10">
          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs tabular-nums text-[#5d6c7b]">
            <Link
              href={`/${locale}/guides`}
              className="rounded-full bg-[#f1f4f7] px-3 py-1 font-bold text-[#0a1317] transition-colors hover:bg-[#dee3e9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a1317]"
            >
              {t.guidesTitle}
            </Link>
            <span className="text-[#5d6c7b]">/</span>
            <span className="font-bold text-[#4b4c4f]">
              {getLocalizedCategory(article.category, locale)}
            </span>
            <span className="text-(--color-steel)">· <time dateTime={article.publishedAt}>{article.publishedAt}</time></span>
            {article.updatedAt && (
              <span className="text-(--color-steel)">
                · {EDITORIAL_BYLINE[locale].updated} <time dateTime={article.updatedAt}>{article.updatedAt}</time>
              </span>
            )}
            <span className="text-[#5d6c7b]">
              · {formatReadingTime(article.readingMinutes, locale)}
            </span>
          </div>

          <h1 className="text-2xl font-medium leading-[1.2] tracking-tight text-[#0a1317] md:text-4xl">
            {article.title[locale]}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4b4c4f] md:text-lg">
            {article.summary[locale]}
          </p>

          <div className="mt-6 rounded-[20px] border border-[#dee3e9] bg-[#f1f4f7] px-5 py-4 text-xs leading-5 text-[#4b4c4f]">
            <p className="font-bold text-[#0a1317]">
              {EDITORIAL_BYLINE[locale].authorLabel} · {profile.reviewerName}
            </p>
            <p className="mt-1 text-[#4b4c4f]">{profile.reviewerRole} — {profile.fieldCoverage}</p>
            <p className="mt-1 text-[#5d6c7b]">{profile.standardsSummary}</p>
            <div className="mt-2.5 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/legal/about#${EDITORIAL_STANDARDS_SECTION}`}
                className="font-bold text-[#0064e0] underline underline-offset-4 hover:text-[#0457cb]"
              >
                {profile.standardsLinkLabel} →
              </Link>
              <Link
                href={`/${locale}/tools/tax-refund-calculator`}
                className="font-bold text-[#0a1317] underline underline-offset-4 hover:text-[#0064e0]"
              >
                {profile.calculatorCtaLabel} →
              </Link>
            </div>
          </div>

          <GuideVisualChart slug={article.slug} category={article.category} locale={locale} />

          {article.keyTakeaways && article.keyTakeaways[locale].length > 0 && (
            <section className="mt-6 rounded-[24px] border border-[#dee3e9] bg-[#f1f4f7] p-5 md:p-6">
              <h2 className="text-sm font-bold text-[#0a1317] md:text-base">
                {EDITORIAL_BYLINE[locale].takeaways}
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-[#1c1e21]">
                {article.keyTakeaways[locale].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0a1317]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-8 space-y-8 border-t border-[#dee3e9] pt-8">
            {article.sections[locale].map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-xl font-bold text-[#0a1317]">{sec.heading}</h2>
                <p className="mt-3 text-base leading-relaxed text-[#1c1e21]">{sec.body}</p>
              </section>
            ))}
          </div>

          {article.comparisonTable && article.comparisonTable.rows[locale].length > 0 && (
            <section className="mt-8 rounded-[24px] border border-[#dee3e9] bg-white p-5 md:p-6">
              <h2 className="text-lg font-bold text-[#0a1317]">
                {article.comparisonTable.heading[locale]}
              </h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#dee3e9] text-xs font-bold uppercase tracking-wide text-[#5d6c7b]">
                      {article.comparisonTable.columns[locale].map((col) => (
                        <th key={col} className="py-2.5 pr-4 last:pr-0">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef1f5]">
                    {article.comparisonTable.rows[locale].map((row, rowIdx) => (
                      <tr key={rowIdx} className="align-top">
                        {row.map((cell, cellIdx) => (
                          <td
                            key={cellIdx}
                            className={`py-3 pr-4 last:pr-0 ${
                              cellIdx === 0
                                ? 'font-bold text-[#0a1317]'
                                : 'text-[#4b4c4f]'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {article.sources && (
            <section className="mt-8 space-y-3 rounded-2xl bg-(--color-surface-soft) p-4 md:p-6">
              <h2 className="text-lg font-bold text-(--color-ink-deep)">{EDITORIAL_BYLINE[locale].sources}</h2>
              <ul className="space-y-2 text-sm">
                {article.sources.map((source) => (
                  <li key={source.href}>
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-4 hover:text-(--color-charcoal)"
                    >
                      {source.label[locale]}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[#dee3e9] pt-8">
            <Link
              href={`/${locale}/guides`}
              className="rounded-full bg-black px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#444950] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a1317]"
            >
              {t.guidesTitle}
            </Link>
            <Link
              href={`/${locale}`}
              className="rounded-full border-2 border-[#0a1317] px-6 py-2.5 text-sm font-bold text-[#0a1317] transition-colors hover:bg-[#f1f4f7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a1317]"
            >
              {t.allSummary}
            </Link>
            {(['lottedfs', 'missha', 'daisomall'] as const).map((ch) => (
              <Link
                key={ch}
                href={`/${locale}/channel/${ch}`}
                className="rounded-full border border-[#ced0d4] bg-[#f1f4f7] px-4 py-2 text-xs font-bold text-[#1c1e21] transition-colors hover:border-[#0a1317] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a1317]"
              >
                {t.channels[ch]} Top 20
              </Link>
            ))}
          </div>
        </div>
      </article>

      {relatedGuides.length > 0 && (
        <section className="mx-auto mt-12 max-w-4xl rounded-[32px] border border-[#dee3e9] bg-[#f1f4f7] p-6 md:p-8">
          <h2 className="text-lg font-bold tracking-tight text-[#0a1317] md:text-xl">
            {RELATED_HEADING[locale]}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {relatedGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/${locale}/guides/${guide.slug}`}
                className="flex flex-col overflow-hidden rounded-[24px] border border-[#dee3e9] bg-white transition-colors hover:border-[#ced0d4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a1317]"
              >
                <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#f1f4f7]">
                  <img
                    src={getGuideCoverImage(guide.slug)}
                    srcSet={buildUnsplashSrcSet(getGuideCoverImage(guide.slug))}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    alt={guide.title[locale]}
                    width={1200}
                    height={630}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-xs font-bold text-[#5d6c7b]">
                    {getLocalizedCategory(guide.category, locale)}
                  </span>
                  <p className="mt-1.5 line-clamp-2 text-sm font-bold leading-5 text-[#0a1317]">
                    {guide.title[locale]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </PublicShell>
  );
}
