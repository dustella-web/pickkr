import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PUBLIC_LOCALES, getUiMessages, isPublicLocale, type PublicLocale } from '@/lib/i18n/messages';
import { getExchangeRates } from '@/lib/i18n/exchange-rates';
import { formatByCurrency } from '@/lib/i18n/format-price';
import { KOREA_VAT_REFUND_BRACKETS, TAX_REFUND_IMMEDIATE_MAX_KRW } from '@/lib/content/tax-refund-calculator';
import {
  INCHEON_DUTY_FREE_SOURCE,
  INCHEON_TAX_REFUND_SOURCE,
  KOREA_TAX_REFUND_SOURCE,
} from '@/lib/content/guide-sources';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  getSiteBaseUrl,
  safeJsonLdStringify,
} from '@/lib/seo/metadata';
import { PublicShell } from '@/components/ranking-view';
import { TaxRefundCalculator } from '@/components/tax-refund-calculator';

export const revalidate = 43200;

interface ToolPageCopy {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  h1: string;
  intro: string;
  noticeTitle: string;
  noticeBody: string;
  channelsHeading: string;
  tableHeading: string;
  tableColumns: [string, string, string];
  scenariosHeading: string;
  scenarios: Array<{ title: string; detail: string }>;
  sourcesHeading: string;
  relatedHeading: string;
  relatedLinks: Array<{ slug: string; label: string }>;
}

const PAGE_COPY: Record<PublicLocale, ToolPageCopy> = {
  en: {
    metaTitle: 'Korea Tax Refund & Duty-Free Calculator (2026) | PickKR',
    metaDescription:
      'Estimate Korea instant VAT tax refunds (15,000–999,999 KRW), check your 5M KRW trip cap, and compare road-shop net prices vs. Lotte Duty Free.',
    badge: 'Interactive Travel Utility',
    h1: 'Korea Beauty Tax Refund & Duty-Free Break-Even Calculator',
    intro:
      'Planning a skincare haul across Myeongdong, Seongsu, or Incheon Airport? Use this real-time calculator to check whether in-store instant VAT refund (~6%–7% stepped brackets) or online duty-free member discounts yield the lower checkout total.',
    noticeTitle: '2026 Retail Tax Refund Scope Notice',
    noticeBody:
      'This calculator covers retail cosmetics and skincare purchases only (15,000–999,999 KRW instant deduction, up to 5,000,000 KRW per stay; typical net refund after agency fees is ~4–7%, not the full 10% VAT). Note that VAT tax refunds for medical and aesthetic clinic procedures ended on December 31, 2025.',
    channelsHeading: 'Compare Weekly Top 20 Channel Rankings',
    tableHeading: 'Korea Tourist VAT Refund Bracket Reference Table (KRW)',
    tableColumns: ['Single Receipt Total', 'Estimated VAT Refund', 'Checkout Method'],
    scenariosHeading: 'Real Seoul Shopping Scenarios Explained',
    scenarios: [
      {
        title: '1. Budget Under-$20 Haul at DAISO Korea (20,000 KRW)',
        detail:
          'At 20,000 KRW you clear the 15,000 KRW minimum threshold for an estimated 1,000 KRW refund at global-tax-free branches. Bring your physical passport to flagship Myeongdong or Hongdae stores instead of splitting purchases into separate 8,000 KRW receipts.',
      },
      {
        title: '2. Flagship Skincare Run at Olive Young or MISSHA (85,000 KRW)',
        detail:
          'An 85,000 KRW receipt falls inside the 75,000–99,999 KRW bracket (est. 5,000 KRW refund, ~5.9% net). Only switch to Lotte Duty Free if your member/pre-order USD discount exceeds ~8% or you want heavy bottles waiting inside Incheon airside pickup.',
      },
      {
        title: '3. High-Ticket Luxury Ampoule Duo Sets (1,200,000 KRW+)',
        detail:
          'Single receipts of 1,000,000 KRW or more exceed the in-store instant refund limit (~6%–7% processed via airport kiosks). Meanwhile, 20%–35% online duty-free discounts frequently save over 240,000 KRW upfront without waiting in airport refund lines.',
      },
    ],
    sourcesHeading: 'Official Korea Customs & Airport References',
    relatedHeading: 'Recommended Deep Shopping Guides',
    relatedLinks: [
      { slug: 'korea-duty-free-and-tax-refund-tips', label: 'Korea Duty-Free & Instant Tax-Refund Complete Rules' },
      { slug: 'seoul-kbeauty-shopping-channels-compared', label: 'Lotte Duty Free vs. Olive Young vs. MISSHA vs. DAISO' },
      { slug: 'airport-liquid-rules-and-packing-kbeauty', label: 'Incheon 100ml Carry-On Liquid & STEB Rules' },
    ],
  },
  ja: {
    metaTitle: '韓国 免税・即時還付＆免税店 比較計算ツール (2026) | PickKR',
    metaDescription:
      '韓国旅行の即時免税（1会計15,000〜999,999ウォン・滞在累計500万ウォン上限）の還付額とロッテ免税店の割引後価格をリアルタイムで比較計算できます。',
    badge: '旅行者向け計算ツール',
    h1: '韓国コスメ 即時還付（タックスリファンド）＆免税店 損益分岐シミュレーター',
    intro:
      '明洞・聖水での店舗ショッピングとロッテ免税店の事前予約、どちらが実質安くなるかを金額別に即時試算できます。韓国の段階別還付テーブルと滞在累計上限（500万ウォン）も一目で確認できます。',
    noticeTitle: '2026年 税還付の対象範囲に関するご案内',
    noticeBody:
      '本計算機は化粧品・スキンケアなどの小売購入のみを対象としています（1会計15,000〜999,999ウォン即時還付、滞在累計500万ウォン上限。手数料差し引き後の実質還付率は目安約4〜7%）。美容医療・皮膚科施術に対するVAT還付制度は2025年12月31日をもって終了しました。',
    channelsHeading: '週間Top 20 チャネル別ランキングを比較',
    tableHeading: '韓国 外国人観光客 付加価値税(VAT)還付テーブル目安',
    tableColumns: ['1会計の購入金額', '想定還付額', '手続き方法'],
    scenariosHeading: '旅行シーン別の買い分けシミュレーション',
    scenarios: [
      {
        title: '1. 韓国ダイソーでのまとめ買い（20,000ウォン）',
        detail:
          '15,000ウォン以上の会計で還付対象（目安1,000ウォン）になります。8,000ウォンずつ分けて会計せず、免税対応大型店舗で1回にまとめてパスポート原本を提示するのがポイントです。',
      },
      {
        title: '2. オリーブヤング・MISSHAでの定番スキンケア（85,000ウォン）',
        detail:
          '75,000〜99,999ウォンの区分（還付目安5,000ウォン・実質約5.9%減）に入ります。オンライン免税店で10%以上のクーポンが出る商品は免税予約、1+1企画品は路面店即時免税が有利です。',
      },
      {
        title: '3. デパコス2個セット等の高額購入（1,200,000ウォン以上）',
        detail:
          '1会計100万ウォン以上は店頭の即時差し引き上限を超えるため空港手続きが必要になります。オンライン免税店の20〜35%割引なら最初から24万ウォン以上安くなるケースが多く、帰国時の荷物も減らせます。',
      },
    ],
    sourcesHeading: '公式観光公社・仁川空港リファレンス',
    relatedHeading: 'あわせて読みたい詳細ガイド',
    relatedLinks: [
      { slug: 'korea-duty-free-and-tax-refund-tips', label: '韓国の即時免税・空港受取ルール完全解説' },
      { slug: 'seoul-kbeauty-shopping-channels-compared', label: 'ロッテ免税店・オリヤン・MISSHA・ダイソー徹底比較' },
      { slug: 'airport-liquid-rules-and-packing-kbeauty', label: '仁川空港 液体物100ml制限＆STEB袋の注意点' },
    ],
  },
  'zh-CN': {
    metaTitle: '韩国美妆即时退税与免税店比价计算器 (2026) | PickKR',
    metaDescription:
      '输入韩元购物金额，即时测算韩国 15,000–999,999 韩元门店即时退税参考返还额、500万韩元累计限额以及乐天免税店折后价差。',
    badge: '赴韩购物实用工具',
    h1: '韩国美妆退税门槛测算与免税店比价计算器',
    intro:
      '准备在明洞、圣水洞扫货，却不确定门店退税后便宜还是线上免税店直降更省？输入预算即可对比阶梯退税后实付净价，并实时检查行程内 5,000,000 韩元累计退税额度。',
    noticeTitle: '2026 年退税适用范围提示',
    noticeBody:
      '本计算器仅适用于化妆品、护肤品等零售商品消费（单笔 15,000–999,999 韩元即时退税，同次停留累计上限 5,000,000 韩元；扣除退税代理手续费后实际净返还约 4%–7%，并非全额 10%）。请注意：医美与皮肤科诊疗项目的 VAT 退税已于 2025年12月31日 结束。',
    channelsHeading: '对比每周三大渠道 Top 20 榜单',
    tableHeading: '韩国外籍旅客增值税（VAT）阶梯退税参考表',
    tableColumns: ['单笔含税消费金额', '参考退税额', '适用退税方式'],
    scenariosHeading: '三大真实首尔购物预算对照案例',
    scenarios: [
      {
        title: '1. 韩国大创平价伴手礼扫货（20,000 韩元）',
        detail:
          '凑满 15,000 韩元起即可在部分大型旗舰店办理约 1,000 韩元退税。建议集中在同一笔结账并带齐实体护照，避免分成两笔 8,000 韩元导致无法退税。',
      },
      {
        title: '2. Olive Young 或 MISSHA 护肤采购（85,000 韩元）',
        detail:
          '落入 75,000–99,999 韩元档位（参考退税约 5,000 韩元，净省约 5.9%）。若乐天免税店同期会员价低于 9 折则选免税店，否则街头 1+1 企划搭配即时退税同样划算。',
      },
      {
        title: '3. 高单价奢护礼盒组（1,200,000 韩元及以上）',
        detail:
          '单笔达到或超过 1,000,000 韩元已超过门店收银台即时退税上限，需在离境机场海关柜台集中办理退税；对比线上免税店 20%–35% 会员折扣往往直接省下超过 24 万韩元且隔离区轻松提货。',
      },
    ],
    sourcesHeading: '韩国官方旅游局与仁川机场参考资料',
    relatedHeading: '推荐延伸阅读攻略',
    relatedLinks: [
      { slug: 'korea-duty-free-and-tax-refund-tips', label: '韩国免税提货与护照即时退税完全规则' },
      { slug: 'seoul-kbeauty-shopping-channels-compared', label: '乐天免税店 / Olive Young / MISSHA / 大创四通路比价' },
      { slug: 'airport-liquid-rules-and-packing-kbeauty', label: '仁川机场 100ml 随身液体与免税密封袋规则' },
    ],
  },
  'zh-TW': {
    metaTitle: '韓國美妝即時退稅與免稅店比價試算機 (2026) | PickKR',
    metaDescription:
      '即時試算韓國 15,000–999,999 韓元門市退稅參考級距、單次訪韓 500 萬韓元累計限額，並一鍵比較路面店退稅淨價與樂天免稅店折後價。',
    badge: '訪韓購物實用工具',
    h1: '韓國美妝現場退稅與免稅店比價試算器',
    intro:
      '不確定在明洞藥妝店現場退稅划算，還是先上樂天免稅店預購省更多？輸入預計消費韓元金額與會員折扣，即可對照韓國階梯退稅實付淨價並追蹤 5,000,000 韓元行程累計額度。',
    noticeTitle: '2026 年退稅適用範圍提醒',
    noticeBody:
      '本試算器僅適用於美妝與保養品等實體零售消費（單筆 15,000–999,999 韓元現場退稅，單次訪韓累計上限 5,000,000 韓元；扣除手續費後實際淨退約 4%–7%，非全額 10%）。請注意：醫美與皮膚科療程的 VAT 退稅已於 2025年12月31日 結束。',
    channelsHeading: '比較每週三大通路 Top 20 榜單',
    tableHeading: '韓國外籍旅客加值稅（VAT）退稅參考級距表',
    tableColumns: ['單筆消費含稅金額', '參考退稅金額', '核退辦理方式'],
    scenariosHeading: '首爾自由行三大採購金額實戰解析',
    scenarios: [
      {
        title: '1. 韓國大創平價美妝小物採購（20,000 韓元）',
        detail:
          '單筆達 15,000 韓元以上即可於支援退稅的旗艦分店享約 1,000 韓元稅額減免。務必合併一筆結帳並攜帶實體護照正本，切勿拆單結帳。',
      },
      {
        title: '2. Olive Young 或 MISSHA 日常精華囤貨（85,000 韓元）',
        detail:
          '適用 75,000–99,999 韓元級距（約可退 5,000 韓元，實質約省 5.9%）。若樂天免稅店折扣未達一成以上，藥妝店 1+1 企劃搭現場退稅往往更具彈性。',
      },
      {
        title: '3. 高價專櫃抗老精華雙入禮盒（1,200,000 韓元以上）',
        detail:
          '單筆滿 1,000,000 韓元已超出門市現場退稅上限，需保留退稅單至離境機場海關櫃檯核銷；反觀免稅店線上 20%–35% 折扣常能現省逾 24 萬韓元且免佔行李重量。',
      },
    ],
    sourcesHeading: '韓國官方觀光公社與仁川機場官方連結',
    relatedHeading: '推薦搭配閱讀完整指南',
    relatedLinks: [
      { slug: 'korea-duty-free-and-tax-refund-tips', label: '韓國門市即時退稅門檻與免稅提貨規則全解' },
      { slug: 'seoul-kbeauty-shopping-channels-compared', label: '樂天免稅店・Olive Young・MISSHA・大創通路對比' },
      { slug: 'airport-liquid-rules-and-packing-kbeauty', label: '仁川機場 100ml 隨身液體與免稅 STEB 防拆袋指南' },
    ],
  },
};

const METHOD_LABELS: Record<PublicLocale, { instant: string; airport: string }> = {
  en: { instant: 'In-store Instant Refund or Airport Kiosk', airport: 'Airport Customs Kiosk Only (>= 1M KRW)' },
  ja: { instant: '店舗即時還付 または 空港キオスク', airport: '空港税関手続きのみ（100万ウォン以上）' },
  'zh-CN': { instant: '门店收银即时退税 或 机场退税机', airport: '仅限机场海关退税（单笔满100万韩元）' },
  'zh-TW': { instant: '合作門市現場退稅 或 機場退稅機', airport: '僅限機場海關核退（單筆滿100萬韓元）' },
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
  const copy = PAGE_COPY[locale];
  return buildPageMetadata({
    locale,
    subPath: '/tools/tax-refund-calculator',
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

export default async function TaxRefundCalculatorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isPublicLocale(locale)) {
    notFound();
  }

  const copy = PAGE_COPY[locale];
  const t = getUiMessages(locale);
  const methodLabels = METHOD_LABELS[locale];
  const exchangeSnapshot = await getExchangeRates();
  const baseUrl = getSiteBaseUrl();

  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: copy.h1,
    description: copy.metaDescription,
    url: `${baseUrl}/${locale}/tools/tax-refund-calculator`,
    inLanguage: locale,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    publisher: { '@id': `${baseUrl}/#organization` },
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.siteTitle, path: `/${locale}` },
    { name: t.toolsNavLabel, path: `/${locale}/tools/tax-refund-calculator` },
  ]);

  const sources = [KOREA_TAX_REFUND_SOURCE, INCHEON_TAX_REFUND_SOURCE, INCHEON_DUTY_FREE_SOURCE];

  return (
    <PublicShell locale={locale} activeSection="tools" subPath="/tools/tax-refund-calculator">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(breadcrumbJsonLd) }}
      />

      <div className="space-y-10">
        <div className="border-b border-[#dee3e9] pb-6">
          <span className="inline-block rounded-full bg-[#f1f4f7] px-3 py-1 text-xs font-bold text-[#4b4c4f]">
            {copy.badge}
          </span>
          <h1 className="mt-3 text-3xl font-medium tracking-tight text-[#0a1317] md:text-4xl">
            {copy.h1}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-[#4b4c4f]">{copy.intro}</p>
        </div>

        <div
          role="note"
          className="rounded-[20px] border border-[#f59e0b]/40 bg-[#fffbeb] p-5 text-sm leading-6 text-[#78350f]"
        >
          <p className="font-bold text-[#92400e]">{copy.noticeTitle}</p>
          <p className="mt-1">{copy.noticeBody}</p>
        </div>

        <TaxRefundCalculator locale={locale} exchangeRates={exchangeSnapshot.rates} />

        <section className="rounded-[24px] border border-[#dee3e9] bg-[#f8fafc] p-5 md:p-6">
          <h2 className="text-base font-bold text-[#0a1317]">{copy.channelsHeading}</h2>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {(['lottedfs', 'missha', 'daisomall'] as const).map((ch) => (
              <Link
                key={ch}
                href={`/${locale}/channel/${ch}`}
                className="rounded-full border border-[#768492] bg-white px-4 py-2 text-xs font-bold text-[#0a1317] transition-colors hover:border-[#0a1317] hover:bg-[#f1f4f7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a1317]"
              >
                {t.channels[ch]} Top 20 →
              </Link>
            ))}
          </div>
        </section>

        {/* Bracket Reference Table */}
        <section className="rounded-[28px] border border-[#dee3e9] bg-white p-6 md:p-8">
          <h2 className="text-xl font-bold tracking-tight text-[#0a1317]">{copy.tableHeading}</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#dee3e9] text-xs font-bold uppercase tracking-wide text-[#5d6c7b]">
                  <th className="py-2.5 pr-4">{copy.tableColumns[0]}</th>
                  <th className="py-2.5 pr-4">{copy.tableColumns[1]}</th>
                  <th className="py-2.5">{copy.tableColumns[2]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef1f5]">
                {KOREA_VAT_REFUND_BRACKETS.map((row) => (
                  <tr key={row.minKrw}>
                    <td className="py-2.5 pr-4 font-bold tabular-nums text-[#0a1317]">
                      {formatByCurrency(row.minKrw, 'KRW')}
                      {row.maxKrw ? ` – ${formatByCurrency(row.maxKrw, 'KRW')}` : '+'}
                    </td>
                    <td className="py-2.5 pr-4 font-bold tabular-nums text-[#0064e0]">
                      ~{formatByCurrency(row.refundKrw, 'KRW')}
                    </td>
                    <td className="py-2.5 text-[#4b4c4f]">{methodLabels.instant}</td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2.5 pr-4 font-bold tabular-nums text-[#0a1317]">
                    {formatByCurrency(TAX_REFUND_IMMEDIATE_MAX_KRW, 'KRW')}+
                  </td>
                  <td className="py-2.5 pr-4 font-bold tabular-nums text-[#0064e0]">~7% net</td>
                  <td className="py-2.5 text-[#4b4c4f]">{methodLabels.airport}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Practical Scenario Analysis */}
        <section className="rounded-[28px] border border-[#dee3e9] bg-[#f1f4f7] p-6 md:p-8">
          <h2 className="text-xl font-bold tracking-tight text-[#0a1317]">{copy.scenariosHeading}</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {copy.scenarios.map((scenario) => (
              <div
                key={scenario.title}
                className="rounded-[20px] border border-[#dee3e9] bg-white p-5"
              >
                <h3 className="text-sm font-bold text-[#0a1317]">{scenario.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#4b4c4f]">{scenario.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Official Sources & Related Guides */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-[24px] border border-[#dee3e9] bg-white p-6">
            <h2 className="text-base font-bold text-[#0a1317]">{copy.sourcesHeading}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {sources.map((src) => (
                <li key={src.href}>
                  <a
                    href={src.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0064e0] underline underline-offset-4 hover:text-[#0457cb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a1317]"
                  >
                    {src.label[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[24px] border border-[#dee3e9] bg-white p-6">
            <h2 className="text-base font-bold text-[#0a1317]">{copy.relatedHeading}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {copy.relatedLinks.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/${locale}/guides/${item.slug}`}
                    className="font-semibold text-[#0a1317] underline underline-offset-4 hover:text-[#0064e0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a1317]"
                  >
                    {item.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </PublicShell>
  );
}
