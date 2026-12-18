import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CrossChannelFinder } from '../cross-channel-finder';
import {
  serializeCrossChannelItems,
  type CrossChannelItem,
} from '@/lib/content/cross-channel-insights';

const SAMPLE_ITEMS: CrossChannelItem[] = [
  {
    channel: 'missha',
    discountPct: 20,
    item: {
      rank: 6,
      rank_delta: 0,
      source_product_id: 'BO00112475',
      brand: { ko: '미샤', en: 'MISSHA', ja: 'MISSHA', 'zh-CN': '谜尚', 'zh-TW': 'MISSHA' },
      name: { ko: '테스트', en: 'Test Product', ja: 'Test', 'zh-CN': 'Test', 'zh-TW': 'Test' },
      price: 42000,
      sale_price: 33600,
      currency: 'KRW',
      image_url: 'https://example.com/item.jpg',
      product_url: 'https://www.mynunc.com/product/goods/view-goods?goodsId=\tBO00112475&amp;amp;dspCateId=',
      category: 'skincare',
      editorial_summary: { ko: '요약', en: 'Summary', ja: '要約', 'zh-CN': '摘要', 'zh-TW': '摘要' },
    },
  },
];

describe('CrossChannelFinder accessibility & URL hygiene', () => {
  it('renders role="search", paired <label> + aria-label, aria-pressed chips, and sanitized outbound href', () => {
    const serialized = serializeCrossChannelItems(SAMPLE_ITEMS, 'en');
    const html = renderToStaticMarkup(
      createElement(CrossChannelFinder, {
        pool: serialized,
        topDeals: serialized,
        locale: 'en',
        exchangeRates: { KRW: 1, USD: 0.00075, JPY: 0.12, CNY: 0.005, TWD: 0.024 },
      })
    );

    expect(html).toContain('role="search"');
    expect(html).toContain('<label for="cross-channel-search" class="sr-only">Search products across all 3 channels</label>');
    expect(html).toContain('id="cross-channel-search"');
    expect(html).not.toContain('aria-label="Search e.g. Collagen, Cica, BB Cream, Lip, PDRN..."');
    expect(html).toContain('aria-pressed="false"');
    expect(html).toContain('href="https://www.mynunc.com/product/goods/view-goods?goodsId=BO00112475&amp;dspCateId="');
    expect(html).not.toContain('&amp;amp;');
    expect(html).not.toContain('\t');
    expect(html).not.toContain('min-w-[240px]');
    expect(html).toContain('min-w-0');
    expect(html).toContain('placeholder:text-[#5d6c7b]');
    expect(html).toContain('line-clamp-2 text-xs font-bold text-[#0a1317]');
    expect(html).toContain('py-2 text-xs font-bold');
  });

  it('renders localized multi-buy badge on topDeals cards when present', () => {
    const multiBuyPool: CrossChannelItem[] = [
      {
        channel: 'lottedfs',
        discountPct: 51,
        item: {
          ...SAMPLE_ITEMS[0].item,
          rank: 4,
          currency: 'USD',
          price: 26,
          sale_price: 12.74,
          name: {
            ko: '[2개 이상 51%] 듀이셀 마스크팩 1+1',
            en: '[51% Off 2+] DEWYCEL Private Care Mask Pack 1+1',
            ja: '[2点以上51%OFF] デューイセル マスクパック 1+1',
            'zh-CN': '[2件以上51折] DEWYCEL 面膜 1+1',
            'zh-TW': '[2件以上51折] DEWYCEL 面膜 1+1',
          },
        },
      },
    ];
    const serialized = serializeCrossChannelItems(multiBuyPool, 'en');
    const html = renderToStaticMarkup(
      createElement(CrossChannelFinder, {
        pool: serialized,
        topDeals: serialized,
        locale: 'en',
        exchangeRates: { KRW: 1, USD: 0.00075, JPY: 0.12, CNY: 0.005, TWD: 0.024 },
      })
    );

    expect(html).toContain('2+ Multi-buy');
    expect(html).toContain('focus-visible:ring-2');
    expect(html).not.toContain('border-[#ced0d4] bg-white px-4 py-2.5 text-sm text-[#0a1317] placeholder:text-[#5d6c7b] focus:border-[#0064e0] focus:outline-none');
  });
});
