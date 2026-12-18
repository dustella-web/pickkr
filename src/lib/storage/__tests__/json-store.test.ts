import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { SUPPORTED_LOCALES, type ChannelSnapshot, type RankingItem } from '@/types/ranking';
import { PUBLIC_LOCALES } from '@/lib/i18n/messages';
import {
  applyRankDeltas,
  carryOverLocalizedFields,
  readChannelSnapshot,
  writeChannelSnapshot,
} from '../json-store';

function makeItem(rank: number, id: string): RankingItem {
  return {
    rank,
    rank_delta: null,
    source_product_id: id,
    product_url: `https://example.com/${id}`,
    image_url: `https://example.com/${id}.jpg`,
    currency: 'USD',
    price: 20,
    sale_price: null,
    brand: { ko: '브랜드', en: '', ja: '', 'zh-CN': '', 'zh-TW': '' },
    name: { ko: `상품 ${id}`, en: '', ja: '', 'zh-CN': '', 'zh-TW': '' },
    category: 'beauty',
    editorial_summary: { ko: '', en: '', ja: '', 'zh-CN': '', 'zh-TW': '' },
  };
}

describe('json-store', () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'kbeauty-store-'));
  });

  afterEach(async () => {
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  it('should compute rank_delta compared to previous snapshot items', () => {
    const previous = [makeItem(1, 'A'), makeItem(5, 'B')];
    const current = [makeItem(2, 'B'), makeItem(3, 'A'), makeItem(1, 'C')];

    const updated = applyRankDeltas(current, previous);

    expect(updated.find((i) => i.source_product_id === 'B')?.rank_delta).toBe(3);
    expect(updated.find((i) => i.source_product_id === 'A')?.rank_delta).toBe(-2);
    expect(updated.find((i) => i.source_product_id === 'C')?.rank_delta).toBeNull();
  });

  it('should carry over missing localized brand, name, and editorial_summary from previous items while preserving fresh fields', () => {
    const previous: RankingItem[] = [
      {
        ...makeItem(5, 'A'),
        price: 15,
        brand: { ko: '구 브랜드', en: 'Old Brand', ja: '旧ブランド', 'zh-CN': '旧品牌', 'zh-TW': '舊品牌' },
        name: { ko: '구 상품명', en: 'Product A', ja: '商品A', 'zh-CN': '商品A', 'zh-TW': '商品A' },
        editorial_summary: { ko: '요약A', en: 'Summary A', ja: '要約A', 'zh-CN': '摘要A', 'zh-TW': '摘要A' },
      },
    ];
    const current: RankingItem[] = [
      {
        ...makeItem(2, 'A'),
        price: 25,
        rank_delta: 3,
        brand: { ko: '신 브랜드', en: 'New Brand', ja: '', 'zh-CN': '', 'zh-TW': '' },
        name: { ko: '신 상품명', en: '', ja: '', 'zh-CN': '', 'zh-TW': '' },
        editorial_summary: { ko: '', en: '', ja: '', 'zh-CN': '', 'zh-TW': '' },
      },
      makeItem(1, 'NEW'),
    ];

    const merged = carryOverLocalizedFields(current, previous);
    const itemA = merged.find((i) => i.source_product_id === 'A');
    const itemNew = merged.find((i) => i.source_product_id === 'NEW');

    expect(itemA?.rank).toBe(2);
    expect(itemA?.price).toBe(25);
    expect(itemA?.rank_delta).toBe(3);
    expect(itemA?.brand).toEqual({
      ko: '신 브랜드',
      en: 'New Brand',
      ja: '旧ブランド',
      'zh-CN': '旧品牌',
      'zh-TW': '舊品牌',
    });
    expect(itemA?.name).toEqual({
      ko: '신 상품명',
      en: 'Product A',
      ja: '商品A',
      'zh-CN': '商品A',
      'zh-TW': '商品A',
    });
    expect(itemA?.editorial_summary).toEqual({
      ko: '요약A',
      en: 'Summary A',
      ja: '要約A',
      'zh-CN': '摘要A',
      'zh-TW': '摘要A',
    });
    expect(itemNew).toEqual(current[1]);
  });

  it('should write and read a ChannelSnapshot JSON file by stage and channel', async () => {
    const snapshot: ChannelSnapshot = {
      snapshot_id: '2026-W46',
      channel: 'lottedfs',
      status: 'PENDING_REVIEW',
      collected_at: '2026-11-14T00:00:00.000Z',
      published_at: null,
      items: [makeItem(1, '20000959645')],
    };

    await writeChannelSnapshot('staging', snapshot, tempDir);
    const loaded = await readChannelSnapshot('staging', 'lottedfs', tempDir);

    expect(loaded).toEqual(snapshot);
  });

  it('should return null when snapshot file does not exist', async () => {
    const loaded = await readChannelSnapshot('published', 'missha', tempDir);
    expect(loaded).toBeNull();
  });

  it('keeps data/published snapshots complete, localized, and synced with latest staging snapshots', async () => {
    for (const channel of ['lottedfs', 'missha', 'daisomall'] as const) {
      const published = await readChannelSnapshot('published', channel);
      const staging = await readChannelSnapshot('staging', channel);
      expect(published, `Missing published snapshot for ${channel}`).not.toBeNull();
      if (!published) continue;

      expect(published.status).toBe('PUBLISHED');
      expect(published.published_at).toBeTruthy();
      expect(Number.isNaN(Date.parse(published.published_at ?? ''))).toBe(false);
      expect(published.items.length).toBe(20);

      for (const item of published.items) {
        for (const loc of SUPPORTED_LOCALES) {
          expect(item.brand[loc].trim(), `${channel} #${item.rank} brand.${loc}`).toBeTruthy();
          expect(item.name[loc].trim(), `${channel} #${item.rank} name.${loc}`).toBeTruthy();
        }
        for (const loc of PUBLIC_LOCALES) {
          expect(item.brand[loc], `${channel} #${item.rank} brand.${loc} has Hangul`).not.toMatch(/[가-힣]/);
          expect(item.name[loc], `${channel} #${item.rank} name.${loc} has Hangul`).not.toMatch(/[가-힣]/);
        }
      }

      if (staging) {
        expect(published.snapshot_id).toBe(staging.snapshot_id);
      }

      const historyPath = path.join(
        process.cwd(),
        'data',
        'history',
        published.snapshot_id,
        `${channel}.json`
      );
      await expect(fs.access(historyPath)).resolves.toBeUndefined();
    }
  });
});
