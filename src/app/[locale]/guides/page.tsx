import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PUBLIC_LOCALES, getUiMessages, isPublicLocale, type PublicLocale } from '@/lib/i18n/messages';
import {
  GUIDE_ARTICLES,
  formatReadingTime,
  getGuideCoverImage,
  getLocalizedCategory,
} from '@/lib/content/guides';
import { getGuidesIndexEditorial } from '@/lib/content/channel-editorial';
import {
  buildBreadcrumbJsonLd,
  buildGuidesCollectionJsonLd,
  buildPageMetadata,
  buildUnsplashSrcSet,
  safeJsonLdStringify,
} from '@/lib/seo/metadata';
import { PublicShell } from '@/components/ranking-view';

const CLUSTER_HUB_CARDS: Record<
  PublicLocale,
  { heading: string; hubs: Array<{ slug: string; badge: string; title: string }> }
> = {
  en: {
    heading: 'Start with a Core Topic Hub',
    hubs: [
      { slug: 'seoul-kbeauty-shopping-channels-compared', badge: 'Channels', title: 'Duty-Free vs. Olive Young vs. DAISO' },
      { slug: 'korea-duty-free-and-tax-refund-tips', badge: 'Tax & Airport', title: 'Instant VAT Refund & Pickup Tips' },
      { slug: 'daiso-korea-beauty-under-5-dollars', badge: 'Under $5', title: 'DAISO Korea Beauty Must-Buys' },
      { slug: 'kbeauty-skincare-ingredients-guide', badge: 'Ingredients', title: 'Cica, PDRN, SPF & Barrier Care' },
    ],
  },
  ja: {
    heading: '目的別の主要ガイドハブ',
    hubs: [
      { slug: 'seoul-kbeauty-shopping-channels-compared', badge: '購入先比較', title: '免税店 vs オリヤン vs ダイソー' },
      { slug: 'korea-duty-free-and-tax-refund-tips', badge: '免税・空港', title: '即時還付ルールと空港受取のコツ' },
      { slug: 'daiso-korea-beauty-under-5-dollars', badge: '5ドル以下', title: '韓国ダイソー必買コスメ500円以下' },
      { slug: 'kbeauty-skincare-ingredients-guide', badge: '成分解説', title: 'シカ・PDRN・日焼け止め成分ガイド' },
    ],
  },
  'zh-CN': {
    heading: '按购物主题快速直达核心指南',
    hubs: [
      { slug: 'seoul-kbeauty-shopping-channels-compared', badge: '渠道比价', title: '免税店 vs Olive Young vs 大创' },
      { slug: 'korea-duty-free-and-tax-refund-tips', badge: '退税登机', title: '门店即时退税与机场提货规则' },
      { slug: 'daiso-korea-beauty-under-5-dollars', badge: '平价精选', title: '韩国大创 5000 韩元以内好物' },
      { slug: 'kbeauty-skincare-ingredients-guide', badge: '核心成分', title: '积雪草·PDRN·韩系防晒全解析' },
    ],
  },
  'zh-TW': {
    heading: '依主題快速瀏覽核心攻略',
    hubs: [
      { slug: 'seoul-kbeauty-shopping-channels-compared', badge: '通路比價', title: '免稅店 vs Olive Young vs 大創' },
      { slug: 'korea-duty-free-and-tax-refund-tips', badge: '退稅機場', title: '即時退稅門檻與離境取貨攻略' },
      { slug: 'daiso-korea-beauty-under-5-dollars', badge: '平價必買', title: '韓國大創 5000 韓元以下必收清單' },
      { slug: 'kbeauty-skincare-ingredients-guide', badge: '熱門成分', title: '積雪草・PDRN・防曬成分圖鑑' },
    ],
  },
};

export function generateStaticParams() {
  return PUBLIC_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isPublicLocale(locale)) return {};
  const t = getUiMessages(locale);
  return buildPageMetadata({
    locale,
    subPath: '/guides',
    title: `${t.guidesMetaTitle} | ${t.siteTitle}`,
    description: t.guidesMetaDescription,
  });
}

export default async function GuidesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isPublicLocale(locale)) {
    notFound();
  }

  const t = getUiMessages(locale);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.siteTitle, path: `/${locale}` },
    { name: t.guidesTitle, path: `/${locale}/guides` },
  ]);
  const collectionJsonLd = buildGuidesCollectionJsonLd(
    locale,
    t.guidesMetaTitle,
    t.guidesMetaDescription,
    GUIDE_ARTICLES.map((article) => ({
      name: article.title[locale],
      slug: article.slug,
    }))
  );

  return (
    <PublicShell locale={locale} activeSection="guides" subPath="/guides">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(breadcrumbJsonLd) }}
      />
      <div className="mb-8 border-b border-[#dee3e9] pb-6">
        <span className="inline-block rounded-full bg-[#f1f4f7] px-3 py-1 text-xs font-bold text-[#4b4c4f]">
          {t.editorialGuidesBadge}
        </span>
        <h1 className="mt-3 text-3xl font-medium tracking-tight text-[#0a1317] md:text-4xl">
          {t.guidesTitle}
        </h1>
        <p className="mt-2 text-base text-[#4b4c4f]">{t.guidesSubtitle}</p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[#5d6c7b]">
          {getGuidesIndexEditorial(locale)}
        </p>
      </div>

      <section aria-labelledby="guide-cluster-hubs" className="mb-8 rounded-[24px] border border-[#dee3e9] bg-[#f1f4f7] p-5">
        <h2 id="guide-cluster-hubs" className="text-sm font-bold text-[#0a1317]">
          {CLUSTER_HUB_CARDS[locale].heading}
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTER_HUB_CARDS[locale].hubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/${locale}/guides/${hub.slug}`}
              className="flex flex-col rounded-[16px] border border-[#dee3e9] bg-white px-4 py-3 transition-colors hover:border-[#0064e0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a1317]"
            >
              <span className="text-[11px] font-bold uppercase tracking-wide text-[#0064e0]">
                {hub.badge}
              </span>
              <span className="mt-1 text-sm font-bold leading-5 text-[#0a1317]">
                {hub.title}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {GUIDE_ARTICLES.map((article, idx) => (
          <article
            key={article.slug}
            className="flex flex-col justify-between overflow-hidden rounded-[32px] border border-[#dee3e9] bg-white transition-colors hover:border-[#ced0d4]"
          >
            <div>
              <Link
                href={`/${locale}/guides/${article.slug}`}
                className="relative block aspect-[16/9] w-full overflow-hidden bg-[#f1f4f7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a1317]"
              >
                <img
                  src={getGuideCoverImage(article.slug)}
                  srcSet={buildUnsplashSrcSet(getGuideCoverImage(article.slug))}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  alt={article.title[locale]}
                  width={1200}
                  height={630}
                  loading={idx < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </Link>
              <div className="p-6 pb-0">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs tabular-nums text-[#5d6c7b]">
                  <span className="rounded-full bg-[#f1f4f7] px-3 py-1 font-bold text-[#4b4c4f]">
                    {getLocalizedCategory(article.category, locale)}
                  </span>
                  <span>{article.publishedAt}</span>
                  <span>· {formatReadingTime(article.readingMinutes, locale)}</span>
                </div>
                <h2 className="line-clamp-2 min-h-[3.5rem] text-xl font-bold leading-7 text-[#0a1317]">
                  <Link
                    href={`/${locale}/guides/${article.slug}`}
                    className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a1317]"
                  >
                    {article.title[locale]}
                  </Link>
                </h2>
                <p className="mt-2.5 line-clamp-3 min-h-[3.75rem] text-sm leading-5 text-[#4b4c4f]">
                  {article.summary[locale]}
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#dee3e9] px-6 py-4">
              <Link
                href={`/${locale}/guides/${article.slug}`}
                className="rounded-full bg-black px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#444950] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a1317]"
              >
                {t.readGuide}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </PublicShell>
  );
}
