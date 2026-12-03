import { describe, expect, it } from 'vitest';
import { PUBLIC_LOCALES } from '@/lib/i18n/messages';
import {
  buildFaqJsonLd,
  getChannelComparisonData,
  getTravelerFaqItems,
} from '../channel-comparison';

describe('channel-comparison', () => {
  it('provides localized 4-channel comparison rows including Olive Young benchmark for every public locale', () => {
    for (const locale of PUBLIC_LOCALES) {
      const data = getChannelComparisonData(locale);
      expect(data.rows).toHaveLength(4);
      expect(data.rows.map((r) => r.channel)).toEqual([
        'lottedfs',
        'missha',
        'daisomall',
        'oliveyoung',
      ]);
      for (const row of data.rows) {
        expect(row.priceTier.trim().length).toBeGreaterThan(2);
        expect(row.taxBenefit.trim().length).toBeGreaterThan(5);
        expect(row.bestFor.trim().length).toBeGreaterThan(5);
        if (row.channel === 'oliveyoung') {
          expect(row.isTrackedChannel).toBe(false);
          expect(row.label?.trim().length).toBeGreaterThan(2);
        } else {
          expect(row.isTrackedChannel).toBe(true);
        }
      }
      const misshaRow = data.rows.find((r) => r.channel === 'missha');
      expect(misshaRow?.priceTier).toContain('55,000');
      expect(misshaRow?.priceTier).not.toContain('35,000');
    }
  });

  it('builds valid FAQPage JSON-LD from localized traveler FAQs', () => {
    for (const locale of PUBLIC_LOCALES) {
      const faqs = getTravelerFaqItems(locale);
      expect(faqs.length).toBeGreaterThanOrEqual(4);
      const jsonLd = buildFaqJsonLd(locale);
      expect(jsonLd['@type']).toBe('FAQPage');
      expect(jsonLd.mainEntity).toHaveLength(faqs.length);
      expect(jsonLd.mainEntity[0]['@type']).toBe('Question');
      expect(jsonLd.mainEntity[0].acceptedAnswer['@type']).toBe('Answer');
    }
  });
});
