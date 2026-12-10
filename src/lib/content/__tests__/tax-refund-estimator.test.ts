import { describe, expect, it } from 'vitest';
import { PUBLIC_LOCALES } from '@/lib/i18n/messages';
import { LOCALE_CURRENCY } from '@/lib/i18n/currency';
import {
  TAX_REFUND_IMMEDIATE_MAX_KRW,
  TAX_REFUND_THRESHOLD_KRW,
  buildTaxRefundNotice,
} from '../tax-refund-estimator';

describe('buildTaxRefundNotice', () => {
  it('explains duty-free pricing for lottedfs across all public locales', () => {
    for (const locale of PUBLIC_LOCALES) {
      const notice = buildTaxRefundNotice({
        channel: 'lottedfs',
        totalKrw: 50_000,
        totalLocal: 37.5,
        targetCurrency: LOCALE_CURRENCY[locale],
        locale,
      });
      expect(notice.trim().length).toBeGreaterThan(10);
      expect(notice).toMatch(/duty-free|免税|免稅/i);
    }
  });

  it('shows remaining KRW needed to reach 15,000 KRW threshold at participating stores', () => {
    for (const locale of PUBLIC_LOCALES) {
      const notice = buildTaxRefundNotice({
        channel: 'daisomall',
        totalKrw: 5_000,
        totalLocal: 5_000,
        targetCurrency: LOCALE_CURRENCY[locale],
        locale,
      });
      expect(notice).toContain('10,000');
      expect(notice).toContain('15,000');
    }
  });

  it('qualifies 15,000 to under 1,000,000 KRW as subject to participating store and passport check', () => {
    expect(TAX_REFUND_THRESHOLD_KRW).toBe(15_000);
    expect(TAX_REFUND_IMMEDIATE_MAX_KRW).toBe(1_000_000);

    for (const locale of PUBLIC_LOCALES) {
      const notice = buildTaxRefundNotice({
        channel: 'daisomall',
        totalKrw: 30_000,
        totalLocal: 30_000,
        targetCurrency: LOCALE_CURRENCY[locale],
        locale,
      });
      expect(notice).toMatch(/participating|eligible store|対象店舗|参与门店|合作門市/i);
      expect(notice).toMatch(/passport|パスポート|护照|護照/i);
      expect(notice).toContain('2,000');
      expect(notice).toContain('6.7%');
    }
  });

  it('advises airport refund when a single transaction is 1,000,000 KRW or more', () => {
    for (const locale of PUBLIC_LOCALES) {
      const notice = buildTaxRefundNotice({
        channel: 'missha',
        totalKrw: 1_000_000,
        totalLocal: 1_000_000,
        targetCurrency: LOCALE_CURRENCY[locale],
        locale,
      });
      expect(notice).toMatch(/1,000,000/);
      expect(notice).toMatch(/airport|空港|机场|機場/i);
    }
  });
});
