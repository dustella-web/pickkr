import { describe, expect, it } from 'vitest';
import {
  buildCrossChannelPool,
  extractTopDeals,
  serializeCrossChannelItems,
  type ChannelSnapshotInput,
} from '../cross-channel-insights';
import type { RankingItem } from '@/types/ranking';

function makeItem(id: string, price: number, salePrice: number | null): RankingItem {
  return {
    rank: 1,
    rank_delta: null,
    source_product_id: id,
    product_url: `https://example.com/${id}`,
    image_url: 'https://example.com/img.jpg',
    currency: 'KRW',
    price,
    sale_price: salePrice,
    brand: { ko: '브랜드', en: 'Brand', ja: 'ブランド', 'zh-CN': '品牌', 'zh-TW': '品牌' },
    name: { ko: '상품', en: `Product ${id}`, ja: '商品', 'zh-CN': '商品', 'zh-TW': '商品' },
    category: 'beauty',
    editorial_summary: { ko: '', en: '', ja: '', 'zh-CN': '', 'zh-TW': '' },
  };
}

describe('cross-channel-insights', () => {
  it('extracts top discounted deals across all channels sorted by discount percentage', () => {
    const inputs: ChannelSnapshotInput[] = [
      {
        channel: 'missha',
        items: [makeItem('m1', 20000, 14000), makeItem('m2', 10000, null)], // 30%, 0%
      },
      {
        channel: 'lottedfs',
        items: [makeItem('l1', 100, 53), makeItem('l2', 50, 40)], // 47%, 20%
      },
      {
        channel: 'daisomall',
        items: [makeItem('d1', 3000, null)], // 0%
      },
    ];

    const deals = extractTopDeals(inputs, 3);
    expect(deals).toHaveLength(3);
    expect(deals[0].item.source_product_id).toBe('l1');
    expect(deals[0].discountPct).toBe(47);
    expect(deals[0].channel).toBe('lottedfs');
    expect(deals[1].item.source_product_id).toBe('m1');
    expect(deals[1].discountPct).toBe(30);
    expect(deals[2].item.source_product_id).toBe('l2');
    expect(deals[2].discountPct).toBe(20);
  });

  it('flattens all channel items with channel metadata via buildCrossChannelPool', () => {
    const inputs: ChannelSnapshotInput[] = [
      { channel: 'missha', items: [makeItem('m1', 10000, null)] },
      { channel: 'daisomall', items: [makeItem('d1', 3000, null)] },
    ];

    const pool = buildCrossChannelPool(inputs);
    expect(pool).toHaveLength(2);
    expect(pool[0].channel).toBe('missha');
    expect(pool[1].channel).toBe('daisomall');
  });

  it('serializes only active locale fields and strips editorial_summary and control characters', () => {
    const richItem: RankingItem = {
      rank: 2,
      rank_delta: 1,
      source_product_id: 'm-cn',
      product_url: 'https://www.mynunc.com/product/goods/view-goods?goodsId=\tBO00112475&amp;amp;dspCateId=',
      image_url: 'https://example.com/liner.jpg',
      currency: 'KRW',
      price: 12000,
      sale_price: 9600,
      brand: { ko: '미샤', en: 'MISSHA', ja: 'ミシャ', 'zh-CN': '谜尚', 'zh-TW': 'MISSHA' },
      name: {
        ko: '울트라 라이너 (CN)',
        en: 'MISSHA Ultra Thin Pen Liner (CN)',
        ja: 'ミシャ ライナー (CN)',
        'zh-CN': '谜尚 眼线液笔 (CN)',
        'zh-TW': 'MISSHA 眼線液筆 (CN)',
      },
      category: 'makeup',
      editorial_summary: {
        ko: '한국어 요약',
        en: 'Long English summary',
        ja: '日本語の長い要約テキスト',
        'zh-CN': '简体中文长摘要',
        'zh-TW': '繁體中文長摘要',
      },
    };

    const pool = buildCrossChannelPool([{ channel: 'missha', items: [richItem] }]);
    const serialized = serializeCrossChannelItems(pool, 'en');

    expect(serialized).toEqual([
      {
        channel: 'missha',
        discountPct: 20,
        multiBuyBadge: null,
        rank: 2,
        source_product_id: 'm-cn',
        image_url: 'https://example.com/liner.jpg',
        product_url: 'https://www.mynunc.com/product/goods/view-goods?goodsId=BO00112475&dspCateId=',
        price: 12000,
        sale_price: 9600,
        currency: 'KRW',
        displayBrand: 'MISSHA',
        displayName: 'MISSHA Ultra Thin Pen Liner',
        searchText: 'missha 미샤 missha ultra thin pen liner (cn) 울트라 라이너 (cn)',
      },
    ]);
    const json = JSON.stringify(serialized[0]);
    expect(json).not.toContain('editorial_summary');
    expect(json).not.toContain('日本語');
    expect(json).not.toContain('眼线液笔');
    expect(json).not.toContain('眼線液筆');
  });
});
