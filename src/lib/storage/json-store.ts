import fs from 'node:fs/promises';
import path from 'node:path';
import type { ChannelId, ChannelSnapshot, LocalizedText, RankingItem } from '@/types/ranking';

export type SnapshotStage = 'staging' | 'published';

const DEFAULT_DATA_DIR = path.join(process.cwd(), 'data');

function getSnapshotPath(
  stage: SnapshotStage,
  channel: ChannelId,
  baseDir: string = DEFAULT_DATA_DIR
): string {
  return path.join(baseDir, stage, `${channel}.json`);
}

/**
 * Computes rank_delta against the previous snapshot by source_product_id.
 * Positive delta means rank improved (e.g. 5 -> 2 yields +3).
 */
export function applyRankDeltas(
  currentItems: RankingItem[],
  previousItems: RankingItem[]
): RankingItem[] {
  const previousRankById = new Map<string, number>();
  for (const item of previousItems) {
    previousRankById.set(item.source_product_id, item.rank);
  }

  return currentItems.map((item) => {
    const prevRank = previousRankById.get(item.source_product_id);
    const rankDelta = prevRank !== undefined ? prevRank - item.rank : null;
    return {
      ...item,
      rank_delta: rankDelta,
    };
  });
}

function mergeLocalizedText(current: LocalizedText, previous: LocalizedText): LocalizedText {
  return {
    ko: current.ko.trim() ? current.ko : previous.ko,
    en: current.en.trim() ? current.en : previous.en,
    ja: current.ja.trim() ? current.ja : previous.ja,
    'zh-CN': current['zh-CN'].trim() ? current['zh-CN'] : previous['zh-CN'],
    'zh-TW': current['zh-TW'].trim() ? current['zh-TW'] : previous['zh-TW'],
  };
}

/**
 * Carries over non-empty localized brand, name, and editorial_summary values from previousItems
 * for matching source_product_id entries without overwriting fresh crawl fields.
 */
export function carryOverLocalizedFields(
  currentItems: RankingItem[],
  previousItems: RankingItem[]
): RankingItem[] {
  const previousById = new Map<string, RankingItem>();
  for (const item of previousItems) {
    previousById.set(item.source_product_id, item);
  }

  return currentItems.map((item) => {
    const prev = previousById.get(item.source_product_id);
    if (!prev) {
      return item;
    }
    return {
      ...item,
      brand: mergeLocalizedText(item.brand, prev.brand),
      name: mergeLocalizedText(item.name, prev.name),
      editorial_summary: mergeLocalizedText(item.editorial_summary, prev.editorial_summary),
    };
  });
}

/**
 * Reads a channel snapshot JSON file from staging or published directory.
 */
export async function readChannelSnapshot(
  stage: SnapshotStage,
  channel: ChannelId,
  baseDir: string = DEFAULT_DATA_DIR
): Promise<ChannelSnapshot | null> {
  const filePath = getSnapshotPath(stage, channel, baseDir);
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw) as ChannelSnapshot;
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      return null;
    }
    throw err;
  }
}

/**
 * Writes a channel snapshot JSON file into staging or published directory.
 */
export async function writeChannelSnapshot(
  stage: SnapshotStage,
  snapshot: ChannelSnapshot,
  baseDir: string = DEFAULT_DATA_DIR
): Promise<string> {
  const filePath = getSnapshotPath(stage, snapshot.channel, baseDir);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf-8');
  return filePath;
}
