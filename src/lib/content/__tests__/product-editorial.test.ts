import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { PUBLIC_LOCALES } from '@/lib/i18n/messages';
import {
  cleanDisplayProductName,
  extractMultiBuyBadge,
  getProductEditorialNote,
} from '../product-editorial';
import type { ChannelSnapshot, RankingItem } from '@/types/ranking';

const baseItem: RankingItem = {
  rank: 1,
  rank_delta: null,
  source_product_id: 'sample-1',
  product_url: 'https://example.com/product',
  image_url: 'https://example.com/image.jpg',
  currency: 'USD',
  price: 120,
  sale_price: 96,
  brand: {
    ko: '에스트라',
    en: 'AESTURA',
    ja: 'エストラ',
    'zh-CN': 'AESTURA',
    'zh-TW': 'AESTURA',
  },
  name: {
    ko: '아토베리어365 크림 80ml 듀오 세트',
    en: 'AESTURA Atobarrier 365 Cream 80ml Duo Set',
    ja: 'エストラ アトバリア365 クリーム デュオセット',
    'zh-CN': 'AESTURA 屏障修护面霜 80ml 双支套装',
    'zh-TW': 'AESTURA 屏障修護乳霜 80ml 雙入組',
  },
  category: 'beauty',
  editorial_summary: {
    ko: '',
    en: '',
    ja: '',
    'zh-CN': '',
    'zh-TW': '',
  },
};

describe('product editorial notes', () => {
  it('returns custom editorial_summary when populated', () => {
    const itemWithCustom: RankingItem = {
      ...baseItem,
      editorial_summary: {
        ko: '커스텀 한국어 요약',
        en: 'Custom barrier cream highlight for dry skin.',
        ja: '乾燥肌向けの特選保湿クリーム。',
        'zh-CN': '适合干皮修护的热销面霜套装。',
        'zh-TW': '適合乾肌修護的熱銷乳霜禮盒。',
      },
    };

    for (const locale of PUBLIC_LOCALES) {
      expect(getProductEditorialNote(itemWithCustom, locale)).toBe(
        itemWithCustom.editorial_summary[locale]
      );
      expect(getProductEditorialNote(itemWithCustom, locale, 'compact')).toBe(
        itemWithCustom.editorial_summary[locale]
      );
    }
  });

  it('generates localized fallback notes when editorial_summary is empty', () => {
    for (const locale of PUBLIC_LOCALES) {
      const note = getProductEditorialNote(baseItem, locale);
      const minLength = locale === 'en' ? 25 : 15;
      expect(note.trim().length).toBeGreaterThanOrEqual(minLength);
    }
  });

  it('produces 20 unique curation notes across every channel Top 20 list', () => {
    for (const channel of ['lottedfs', 'missha', 'daisomall'] as const) {
      const snapshotPath = path.join(process.cwd(), 'data', 'published', `${channel}.json`);
      const snapshot = JSON.parse(fs.readFileSync(snapshotPath, 'utf8')) as ChannelSnapshot;
      expect(snapshot.items.length).toBeGreaterThanOrEqual(20);

      for (const locale of PUBLIC_LOCALES) {
        const notes = new Set(
          snapshot.items.slice(0, 20).map((item) => {
            const note = getProductEditorialNote(item, locale);
            const minLength = locale === 'en' ? 25 : 15;
            expect(note.trim().length).toBeGreaterThanOrEqual(minLength);
            return note;
          })
        );
        expect(notes.size).toBe(20);
      }
    }
  });

  it('produces compact variant notes distinct from full notes for homepage cards', () => {
    for (const locale of PUBLIC_LOCALES) {
      const fullNote = getProductEditorialNote(baseItem, locale, 'full');
      const compactNote = getProductEditorialNote(baseItem, locale, 'compact');
      expect(compactNote.trim().length).toBeGreaterThan(10);
      expect(compactNote).not.toBe(fullNote);
    }
  });

  it('incorporates product-specific size and active ingredient context into fallback notes', () => {
    const collagenCream: RankingItem = {
      ...baseItem,
      rank: 2,
      name: {
        ko: '콜라겐 탄력 크림 50ml',
        en: 'Collagen Firming Cream 50ml',
        ja: 'コラーゲン 弾力クリーム 50ml',
        'zh-CN': '胶原蛋白紧致面霜 50ml',
        'zh-TW': '膠原蛋白緊緻乳霜 50ml',
      },
    };
    const cicaCream: RankingItem = {
      ...baseItem,
      rank: 2,
      name: {
        ko: '시카 진정 크림 100ml',
        en: 'Cica Soothing Cream 100ml',
        ja: 'シカ 鎮静クリーム 100ml',
        'zh-CN': '积雪草舒缓面霜 100ml',
        'zh-TW': '積雪草舒緩乳霜 100ml',
      },
    };

    for (const locale of PUBLIC_LOCALES) {
      const collagenNote = getProductEditorialNote(collagenCream, locale, 'full');
      const cicaNote = getProductEditorialNote(cicaCream, locale, 'full');
      expect(collagenNote).not.toBe(cicaNote);
      expect(collagenNote).toContain('50ml');
      expect(cicaNote).toContain('100ml');
    }
  });

  it('qualifies road-shop tax refund cues as subject to participating store availability', () => {
    const roadshopItem: RankingItem = {
      ...baseItem,
      currency: 'KRW',
      price: 18000,
      sale_price: null,
    };

    for (const locale of PUBLIC_LOCALES) {
      const note = getProductEditorialNote(roadshopItem, locale, 'full');
      expect(note).toMatch(/participating|ask|対象店舗|確認|参与门店|确认|合作門市|確認/i);
    }
  });

  it('strips store promo brackets and internal (CN) tags while preserving product attribute brackets', () => {
    expect(cleanDisplayProductName('[47% Off 2+] PRRETI Honey & Berry Lip Sleeping Mask 15g')).toBe(
      'PRRETI Honey & Berry Lip Sleeping Mask 15g'
    );
    expect(cleanDisplayProductName('[2개 이상 47%] 프레티 입술 허니앤베리 립 슬리핑 마스크 15g')).toBe(
      '프레티 입술 허니앤베리 립 슬리핑 마스크 15g'
    );
    expect(cleanDisplayProductName('[2点以上47%OFF] プレティ ハニー＆ベリー リップスリーピングマスク 15g')).toBe(
      'プレティ ハニー＆ベリー リップスリーピングマスク 15g'
    );
    expect(cleanDisplayProductName('[2件以上47折] PRRETI 蜂蜜浆果睡眠唇膜 15g')).toBe(
      'PRRETI 蜂蜜浆果睡眠唇膜 15g'
    );
    expect(cleanDisplayProductName('MISSHA Ultra Powerproof Thin Pen Liner (CN)')).toBe(
      'MISSHA Ultra Powerproof Thin Pen Liner'
    );
    expect(cleanDisplayProductName('[Exfoliating] Teardrop Cleansing Sponge')).toBe(
      '[Exfoliating] Teardrop Cleansing Sponge'
    );
    expect(cleanDisplayProductName('[Quick Hydration] VT PDRN Glow Toner 200ml')).toBe(
      '[Quick Hydration] VT PDRN Glow Toner 200ml'
    );
    expect(cleanDisplayProductName('  [47% Off 2+]  ')).toBe('[47% Off 2+]');
  });

  it('classifies eyeliner, mascara, and glossy eyes as makeup editorial notes', () => {
    const penLiner: RankingItem = {
      ...baseItem,
      rank: 2,
      currency: 'KRW',
      price: 12000,
      sale_price: null,
      brand: { ko: '미샤', en: 'MISSHA', ja: 'ミシャ', 'zh-CN': '谜尚', 'zh-TW': 'MISSHA' },
      name: {
        ko: '울트라 파워프루프 씬 펜 라이너',
        en: 'MISSHA Ultra Powerproof Thin Pen Liner',
        ja: 'ミシャ ウルトラパワープルーフ シン ペンライナー',
        'zh-CN': '谜尚 超强防水极细眼线液笔',
        'zh-TW': 'MISSHA 超強防水極細眼線液筆',
      },
    };

    expect(getProductEditorialNote(penLiner, 'en', 'compact')).toContain('Seoul counter');
    expect(getProductEditorialNote(penLiner, 'en', 'full')).toContain('Natural tone coverage');
  });

  it('extracts localized multi-buy minimum quantity badges and ignores regular or 1+1 items', () => {
    const twoPlusItem: RankingItem = {
      ...baseItem,
      name: {
        ko: '[2개 이상 47%] 프레티 입술 허니앤베리 립 슬리핑 마스크 15g',
        en: '[47% Off 2+] PRRETI Honey & Berry Lip Sleeping Mask 15g',
        ja: '[2点以上47%OFF] プレティ ハニー＆ベリー リップスリーピングマスク 15g',
        'zh-CN': '[2件以上47折] PRRETI 蜂蜜浆果睡眠唇膜 15g',
        'zh-TW': '[2件以上47折] PRRETI 蜂蜜漿果睡眠唇膜 15g',
      },
    };
    expect(extractMultiBuyBadge(twoPlusItem, 'en')).toBe('2+ Multi-buy');
    expect(extractMultiBuyBadge(twoPlusItem, 'ja')).toBe('2点〜割引');
    expect(extractMultiBuyBadge(twoPlusItem, 'zh-CN')).toBe('2件起享折');
    expect(extractMultiBuyBadge(twoPlusItem, 'zh-TW')).toBe('2件起享折');

    const threePlusItem: RankingItem = {
      ...baseItem,
      name: {
        ko: '[3개 이상 30%] 샘플',
        en: '[3+ 30% Off] Sample',
        ja: '[3点以上30%OFF] サンプル',
        'zh-CN': '[3件以上7折] 样品',
        'zh-TW': '[3件以上7折] 樣品',
      },
    };
    expect(extractMultiBuyBadge(threePlusItem, 'en')).toBe('3+ Multi-buy');

    const onePlusOneItem: RankingItem = {
      ...baseItem,
      name: {
        ko: '듀이셀 마스크 1+1',
        en: 'DEWYCEL Mask Pack 1+1',
        ja: 'デューイセル 1+1',
        'zh-CN': '1+1 买一送一面膜',
        'zh-TW': '1+1 買一送一面膜',
      },
    };
    expect(extractMultiBuyBadge(onePlusOneItem, 'en')).toBeNull();
    expect(extractMultiBuyBadge(baseItem, 'en')).toBeNull();
  });

  it('classifies silicone cleansing brushes as cleansing rather than sheet masks', () => {
    const brushItem: RankingItem = {
      ...baseItem,
      rank: 5,
      currency: 'KRW',
      price: 3000,
      sale_price: null,
      brand: { ko: '다이소', en: 'DAISO Korea', ja: 'ダイソー', 'zh-CN': '大创', 'zh-TW': '大創' },
      name: {
        ko: '실리콘 듀얼 팩 & 모공 클렌징 브러시',
        en: 'Silicone Dual Pack & Pore Cleansing Brush',
        ja: 'シリコン デュアルパック＆毛穴クレンジングブラシ',
        'zh-CN': '硅胶双头敷膜与毛孔洁面刷',
        'zh-TW': '矽膠雙頭敷膜與毛孔潔顏刷',
      },
    };

    const compact = getProductEditorialNote(brushItem, 'en', 'compact');
    expect(compact).toContain('cleansing');
    expect(compact).not.toContain('flat pack');
  });

  it('includes product-specific ingredient or size context in compact notes to reduce repetition', () => {
    const collagenSerum: RankingItem = {
      ...baseItem,
      rank: 4,
      name: {
        ko: '콜라겐 앰플 50ml',
        en: 'Collagen Firming Ampoule 50ml',
        ja: 'コラーゲン アンプル 50ml',
        'zh-CN': '胶原蛋白安瓶 50ml',
        'zh-TW': '膠原蛋白安瓶 50ml',
      },
    };
    const cicaSerum: RankingItem = {
      ...baseItem,
      rank: 4,
      name: {
        ko: '시카 진정 앰플 30ml',
        en: 'Cica Calming Ampoule 30ml',
        ja: 'シカ 鎮静アンプル 30ml',
        'zh-CN': '积雪草舒缓安瓶 30ml',
        'zh-TW': '積雪草舒緩安瓶 30ml',
      },
    };

    expect(getProductEditorialNote(collagenSerum, 'en', 'compact')).not.toBe(
      getProductEditorialNote(cicaSerum, 'en', 'compact')
    );
  });

  it('classifies cleansers cleanly and ignores non-promo mid-title bracket quantities in extractMultiBuyBadge', () => {
    const cleanserItem: RankingItem = {
      ...baseItem,
      rank: 3,
      name: {
        ko: '아미노 젠틀 클렌저 150ml',
        en: 'Amino Gentle Cleanser 150ml',
        ja: 'アミノ ジェントル クレンザー 150ml',
        'zh-CN': '氨基酸温和洁面乳 150ml',
        'zh-TW': '胺基酸溫和潔顏乳 150ml',
      },
    };
    expect(getProductEditorialNote(cleanserItem, 'en', 'compact')).toContain('cleansing');
    expect(getProductEditorialNote(cleanserItem, 'en', 'full')).toContain('daily wash');

    const sheetItem: RankingItem = {
      ...baseItem,
      rank: 4,
      name: {
        ko: '콜라겐 마스크 [20+매]',
        en: 'Collagen Mask [20+ Sheets]',
        ja: 'コラーゲン マスク [20+枚]',
        'zh-CN': '胶原蛋白面膜 [20+片]',
        'zh-TW': '膠原蛋白面膜 [20+片]',
      },
    };
    expect(extractMultiBuyBadge(sheetItem, 'en')).toBeNull();

    const leadingPromoItem: RankingItem = {
      ...baseItem,
      rank: 5,
      name: {
        ko: '[올영픽][2개 이상] 히알루론 세럼',
        en: '[Pick][2+ Multi-buy] Hyaluronic Serum',
        ja: '[限定][2点以上] ヒアルロン酸セラム',
        'zh-CN': '[精选][2件以上] 玻尿酸精华',
        'zh-TW': '[精選][2件以上] 玻尿酸精華',
      },
    };
    expect(extractMultiBuyBadge(leadingPromoItem, 'en')).toBe('2+ Multi-buy');
  });

  it('requires unique non-empty 4-locale custom editorial_summary on all 60 published items', () => {
    for (const channel of ['lottedfs', 'missha', 'daisomall'] as const) {
      const snapshotPath = path.join(process.cwd(), 'data', 'published', `${channel}.json`);
      const snapshot = JSON.parse(fs.readFileSync(snapshotPath, 'utf8')) as ChannelSnapshot;
      expect(snapshot.items.length).toBeGreaterThanOrEqual(20);

      for (const locale of PUBLIC_LOCALES) {
        const seen = new Set<string>();
        for (const item of snapshot.items.slice(0, 20)) {
          const text = item.editorial_summary?.[locale]?.trim() ?? '';
          const minLen = locale === 'en' ? 35 : 18;
          expect(text.length, `${channel} rank ${item.rank} (${locale})`).toBeGreaterThanOrEqual(
            minLen
          );
          if (locale === 'zh-CN') {
            expect(text).not.toContain('貨');
          }
          expect(seen.has(text), `Duplicate ${channel} ${locale} summary: ${text}`).toBe(false);
          seen.add(text);
        }
      }
    }
  });
});
