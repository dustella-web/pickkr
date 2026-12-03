import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import type { ChannelSnapshot } from '@/types/ranking';
import { parseMisshaProductList } from '../missha';

const SAMPLE_MISSHA_JSON = {
  list: [
    {
      prdmCd: 'BO00112433',
      prdmNm: '개똥쑥 진정 스팟 팩',
      prdmRepImgFileNm: '20211101134237.jpg',
      prdmLinkUrl: 'https://www.mynunc.com/product/goods/view-goods?goodsId=BO00112433',
      prdmPrc: '18000',
    },
    {
      prdmCd: 'BO00110001',
      prdmNm: '타임레볼루션 더퍼스트에센스 5X',
      prdmRepImgFileNm: '20210101.jpg',
      prdmLinkUrl: '',
      prdmPrc: '42,000',
    },
  ],
};

describe('parseMisshaProductList', () => {
  it('should normalize Missha API product list into RankingItem array', () => {
    const items = parseMisshaProductList(SAMPLE_MISSHA_JSON, 20);

    expect(items).toHaveLength(2);
    expect(items[0]).toMatchObject({
      rank: 1,
      source_product_id: 'BO00112433',
      product_url: 'https://www.mynunc.com/product/goods/view-goods?goodsId=BO00112433',
      image_url: 'https://missha.com/upload/product/productmanage/20211101134237.jpg',
      currency: 'KRW',
      price: 18000,
      brand: {
        ko: '미샤',
        en: 'MISSHA',
      },
      name: {
        ko: '개똥쑥 진정 스팟 팩',
      },
    });
    expect(items[1].price).toBe(42000);
    expect(items[1].product_url).toBe(
      'https://missha.com/kr/skincare/product_detail?prdmCd=BO00110001'
    );
  });

  it('sanitizes URLs, strips (CN), and infers makeup or cleansing categories', () => {
    const dirtyPayload = {
      list: [
        {
          prdmCd: 'M1',
          prdmNm: '울트라 파워프루프 씬 펜 라이너 (CN)',
          prdmRepImgFileNm: 'liner.jpg',
          prdmLinkUrl: 'https://www.mynunc.com/product/goods/view-goods?goodsId=\tM1&amp;amp;dspCateId=',
          prdmPrc: '12000',
        },
        {
          prdmCd: 'M2',
          prdmNm: '개똥쑥 팩 폼 클렌저',
          prdmRepImgFileNm: 'foam.jpg',
          prdmLinkUrl: 'https://www.mynunc.com/product/goods/view-goods?goodsId=M2',
          prdmPrc: '14000',
        },
      ],
    };

    const items = parseMisshaProductList(dirtyPayload, 20);
    expect(items[0].name.ko).toBe('울트라 파워프루프 씬 펜 라이너');
    expect(items[0].product_url).toBe(
      'https://www.mynunc.com/product/goods/view-goods?goodsId=M1&dspCateId='
    );
    expect(items[0].category).toBe('makeup');
    expect(items[1].category).toBe('cleansing');
  });

  it('keeps data/published/missha.json free of malformed URLs, (CN) suffixes, and misclassified makeup', () => {
    const misshaPath = path.join(process.cwd(), 'data', 'published', 'missha.json');
    const snapshot = JSON.parse(fs.readFileSync(misshaPath, 'utf8')) as ChannelSnapshot;

    for (const item of snapshot.items) {
      expect(item.product_url).not.toMatch(/&amp;|[\t\r\n]/);
      for (const value of Object.values(item.name)) {
        expect(value).not.toMatch(/\(CN\)/);
      }
    }

    for (const rank of [1, 2, 3, 4, 16, 17, 18, 19]) {
      const target = snapshot.items.find((item) => item.rank === rank);
      expect(target?.category, `missha rank ${rank} category`).toBe('makeup');
    }
  });
});
