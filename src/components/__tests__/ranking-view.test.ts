import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { PublicShell, RankingGrid } from '../ranking-view';
import { InteractiveRankingExplorer } from '../interactive-ranking';
import LocaleHomePage from '@/app/[locale]/page';
import type { RankingItem } from '@/types/ranking';

const SAMPLE_RANKING_ITEM: RankingItem = {
  rank: 1,
  rank_delta: 0,
  source_product_id: 'BO00112475',
  brand: { ko: '미샤', en: 'MISSHA', ja: 'MISSHA', 'zh-CN': '谜尚', 'zh-TW': 'MISSHA' },
  name: { ko: '테스트', en: 'Test BB Cream', ja: 'Test', 'zh-CN': 'Test', 'zh-TW': 'Test' },
  price: 18000,
  sale_price: null,
  currency: 'KRW',
  image_url: 'https://example.com/bb.jpg',
  product_url: 'https://www.mynunc.com/product/goods/view-goods?goodsId=\tBO00112475&amp;amp;dspCateId=',
  category: 'makeup',
  editorial_summary: { ko: '요약', en: 'Summary', ja: '要約', 'zh-CN': '摘要', 'zh-TW': '摘要' },
};

describe('RankingGrid DOM IDs & URL hygiene', () => {
  it('scopes article id by channelId and sanitizes outbound product href', () => {
    const html = renderToStaticMarkup(
      createElement(RankingGrid, {
        items: [SAMPLE_RANKING_ITEM],
        locale: 'en',
        channelId: 'missha',
      })
    );

    expect(html).toContain('id="missha-rank-1"');
    expect(html).toContain('href="https://www.mynunc.com/product/goods/view-goods?goodsId=BO00112475&amp;dspCateId="');
    expect(html).not.toContain('&amp;amp;');
    expect(html).not.toContain('\t');
  });

  it('emits unique DOM id attributes on LocaleHomePage across all 3 channel sections', async () => {
    const tree = await LocaleHomePage({ params: Promise.resolve({ locale: 'en' }) });
    const html = renderToStaticMarkup(tree);
    const idMatches = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    const uniqueIds = new Set(idMatches);
    expect(idMatches.length).toBeGreaterThan(0);
    expect(uniqueIds.size).toBe(idMatches.length);
    expect(html).toContain('text-2xl font-bold tracking-tight text-[#0a1317] md:text-3xl');
    expect(html).toContain('mt-0.5 block line-clamp-2 text-sm font-bold text-[#0a1317]');
  });

  it('sanitizes outbound product href and scopes article id in InteractiveRankingExplorer', () => {
    const html = renderToStaticMarkup(
      createElement(InteractiveRankingExplorer, {
        channel: 'missha',
        items: [SAMPLE_RANKING_ITEM],
        locale: 'en',
        exchangeRates: { KRW: 1, USD: 0.00072, JPY: 0.11, CNY: 0.0052, TWD: 0.023 },
      })
    );

    expect(html).toContain('id="missha-rank-1"');
    expect(html).toContain('href="https://www.mynunc.com/product/goods/view-goods?goodsId=BO00112475&amp;dspCateId="');
    expect(html).not.toContain('&amp;amp;');
    expect(html).not.toContain('\t');
  });

  it('renders multi-buy badge and independent editorial disclosure in RankingGrid', () => {
    const multiBuyItem: RankingItem = {
      ...SAMPLE_RANKING_ITEM,
      name: {
        ko: '[2개 이상 47%] 프레티 립 슬리핑 마스크 15g',
        en: '[47% Off 2+] PRRETI Lip Sleeping Mask 15g',
        ja: '[2点以上47%OFF] プレティ リップマスク',
        'zh-CN': '[2件以上47折] 睡眠唇膜',
        'zh-TW': '[2件以上47折] 睡眠唇膜',
      },
    };

    const html = renderToStaticMarkup(
      createElement(RankingGrid, {
        items: [multiBuyItem],
        locale: 'en',
        channelId: 'lottedfs',
      })
    );

    expect(html).toContain('2+ Multi-buy');
    expect(html).toContain('Independent editorial curation');
    expect(html).toContain('Korean domestic storefront');
    expect(html).toContain('title="Opens Korean domestic storefront (price reference)"');
    expect(html).toContain('py-2 text-xs font-bold text-white');
  });

  it('renders multi-buy badge, cleaned Korean in-store SKU cue, and editorial disclosure in InteractiveRankingExplorer', () => {
    const multiBuyItem: RankingItem = {
      ...SAMPLE_RANKING_ITEM,
      name: {
        ko: '[2개 이상 47%] 프레티 립 슬리핑 마스크 15g',
        en: '[47% Off 2+] PRRETI Lip Sleeping Mask 15g',
        ja: '[2点以上47%OFF] プレティ リップマスク',
        'zh-CN': '[2件以上47折] 睡眠唇膜',
        'zh-TW': '[2件以上47折] 睡眠唇膜',
      },
    };

    const html = renderToStaticMarkup(
      createElement(InteractiveRankingExplorer, {
        channel: 'lottedfs',
        items: [multiBuyItem],
        locale: 'en',
        exchangeRates: { KRW: 1, USD: 0.00072, JPY: 0.11, CNY: 0.0052, TWD: 0.023 },
      })
    );

    expect(html).toContain('2+ Multi-buy');
    expect(html).toContain('Show in-store (KR)');
    expect(html).toContain('lang="ko"');
    expect(html).toContain('프레티 립 슬리핑 마스크 15g');
    expect(html).not.toContain('>[2개 이상 47%]');
    expect(html).toContain('Independent editorial curation');
    expect(html).toContain('Copy KR');
  });

  it('renders discount percentage once per discounted card without duplicate image pill', () => {
    const discountedItem: RankingItem = {
      ...SAMPLE_RANKING_ITEM,
      currency: 'USD',
      price: 2,
      sale_price: 1.11,
    };

    const gridHtml = renderToStaticMarkup(
      createElement(RankingGrid, {
        items: [discountedItem],
        locale: 'en',
        channelId: 'lottedfs',
      })
    );
    expect(gridHtml.match(/-45%/g)?.length).toBe(1);

    const explorerHtml = renderToStaticMarkup(
      createElement(InteractiveRankingExplorer, {
        channel: 'lottedfs',
        items: [discountedItem],
        locale: 'en',
        exchangeRates: { KRW: 1, USD: 0.00072, JPY: 0.11, CNY: 0.0052, TWD: 0.023 },
      })
    );
    expect(explorerHtml.match(/-45%/g)?.length).toBe(1);
  });

  it('uses WCAG AA contrast on light-background footer text and includes mobile nav scroll cue', () => {
    const shellHtml = renderToStaticMarkup(
      createElement(PublicShell, {
        locale: 'en',
        children: createElement('div', null, 'Body'),
      })
    );
    expect(shellHtml).toContain('codenum404@gmail.com');
    expect(shellHtml).not.toContain('text-xs text-[#8595a4]">codenum404@gmail.com');
    expect(shellHtml).toContain('py-1 underline');
    expect(shellHtml).toContain('"@type":"Organization"');
    expect(shellHtml).toContain('#organization');
    expect(shellHtml).not.toContain('#8595a4');

    const jaShellHtml = renderToStaticMarkup(
      createElement(PublicShell, {
        locale: 'ja',
        activeSection: 'guides',
        children: createElement('div', null, 'Body'),
      })
    );
    expect(jaShellHtml).toContain('aria-label="メインナビゲーション"');
    expect(jaShellHtml).toContain('aria-current="page"');
    expect(jaShellHtml).not.toContain('border-[#ced0d4] bg-white text-[#1c1e21]');

    const explorerHtml = renderToStaticMarkup(
      createElement(InteractiveRankingExplorer, {
        channel: 'missha',
        items: [
          {
            rank: 1,
            rank_delta: null,
            source_product_id: 'm-1',
            product_url: 'https://www.mynunc.com/product/goods/view-goods?goodsId=BO1',
            image_url: 'https://example.com/1.jpg',
            currency: 'KRW',
            price: 20000,
            sale_price: 11000,
            brand: { ko: '미샤', en: 'MISSHA', ja: 'ミシャ', 'zh-CN': '谜尚', 'zh-TW': 'MISSHA' },
            name: {
              ko: '비비 크림',
              en: 'BB Cream',
              ja: 'BBクリーム',
              'zh-CN': 'BB霜',
              'zh-TW': 'BB霜',
            },
            category: 'makeup',
            editorial_summary: { ko: '', en: '', ja: '', 'zh-CN': '', 'zh-TW': '' },
          },
        ],
        locale: 'ja',
        exchangeRates: { KRW: 1, USD: 0.00072, JPY: 0.11, CNY: 0.0052, TWD: 0.023 },
      })
    );
    expect(explorerHtml).toContain('min-h-[24px]');
    expect(explorerHtml).toContain('aria-label="商品を並び替え"');
  });
});
