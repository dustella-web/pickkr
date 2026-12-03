import type { ChannelId, Currency, RankingItem } from '@/types/ranking';
import type { PublicLocale } from '@/lib/i18n/messages';
import { cleanDisplayProductName } from '@/lib/content/product-editorial';
import { sanitizeExternalUrl } from '@/lib/seo/metadata';

export interface ChannelSnapshotInput {
  channel: ChannelId;
  items: RankingItem[];
}

export interface CrossChannelItem {
  channel: ChannelId;
  item: RankingItem;
  discountPct: number;
}

export interface SerializedCrossChannelItem {
  channel: ChannelId;
  discountPct: number;
  rank: number;
  source_product_id: string;
  image_url: string;
  product_url: string;
  price: number;
  sale_price: number | null;
  currency: Currency;
  displayBrand: string;
  displayName: string;
  searchText: string;
}

function computeDiscountPct(item: RankingItem): number {
  if (
    item.sale_price === null ||
    item.sale_price <= 0 ||
    item.price <= 0 ||
    item.sale_price >= item.price
  ) {
    return 0;
  }
  return Math.max(1, Math.round(((item.price - item.sale_price) / item.price) * 100));
}

/**
 * Flattens ranking items from all channels with channel attribution and discount %.
 */
export function buildCrossChannelPool(
  snapshots: ChannelSnapshotInput[]
): CrossChannelItem[] {
  return snapshots.flatMap(({ channel, items }) =>
    items.map((item) => ({
      channel,
      item,
      discountPct: computeDiscountPct(item),
    }))
  );
}

/**
 * Extracts the top N discounted products across all channels.
 */
export function extractTopDeals(
  snapshots: ChannelSnapshotInput[],
  limit = 3
): CrossChannelItem[] {
  return buildCrossChannelPool(snapshots)
    .filter((entry) => entry.discountPct > 0)
    .sort((a, b) => b.discountPct - a.discountPct)
    .slice(0, limit);
}

/**
 * Projects cross-channel items down to active-locale and search fields for client serialization.
 */
export function serializeCrossChannelItems(
  entries: CrossChannelItem[],
  locale: PublicLocale
): SerializedCrossChannelItem[] {
  return entries.map(({ channel, item, discountPct }) => {
    const searchTokens = Array.from(
      new Set(
        [
          item.brand.en,
          item.brand.ko,
          item.brand[locale],
          item.name.en,
          item.name.ko,
          item.name[locale],
        ]
          .map((value) => value?.trim().toLowerCase())
          .filter((value): value is string => Boolean(value))
      )
    );

    return {
      channel,
      discountPct,
      rank: item.rank,
      source_product_id: item.source_product_id,
      image_url: item.image_url,
      product_url: sanitizeExternalUrl(item.product_url),
      price: item.price,
      sale_price: item.sale_price,
      currency: item.currency,
      displayBrand: item.brand[locale]?.trim() || item.brand.ko,
      displayName: cleanDisplayProductName(item.name[locale]?.trim() || item.name.ko),
      searchText: searchTokens.join(' '),
    };
  });
}
