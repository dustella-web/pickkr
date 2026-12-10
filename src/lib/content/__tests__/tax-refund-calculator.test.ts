import { describe, expect, it } from 'vitest';
import {
  KOREA_VAT_REFUND_BRACKETS,
  TAX_REFUND_STAY_CAP_KRW,
  calculateKoreaTaxRefund,
} from '../tax-refund-calculator';

describe('calculateKoreaTaxRefund', () => {
  it('marks purchases below 15,000 KRW as ineligible and reports exact gap', () => {
    const res = calculateKoreaTaxRefund({
      purchaseKrw: 12_000,
      priorStaySpentKrw: 0,
      dutyFreeDiscountPct: 20,
    });
    expect(res.eligibility).toBe('below_minimum');
    expect(res.refundKrw).toBe(0);
    expect(res.gapToMinimumKrw).toBe(3_000);
    expect(res.netStoreKrw).toBe(12_000);
  });

  it('computes realistic bracketed instant tax refunds for 15,000–999,999 KRW purchases', () => {
    const p15k = calculateKoreaTaxRefund({ purchaseKrw: 15_000 });
    expect(p15k.eligibility).toBe('instant_store');
    expect(p15k.refundKrw).toBe(1_000);
    expect(p15k.netStoreKrw).toBe(14_000);

    const p50k = calculateKoreaTaxRefund({ purchaseKrw: 50_000 });
    expect(p50k.eligibility).toBe('instant_store');
    expect(p50k.refundKrw).toBe(3_000);

    const p200k = calculateKoreaTaxRefund({ purchaseKrw: 200_000 });
    expect(p200k.eligibility).toBe('instant_store');
    expect(p200k.refundKrw).toBe(13_000);
    expect(p200k.netStoreKrw).toBe(187_000);

    const p500k = calculateKoreaTaxRefund({ purchaseKrw: 500_000 });
    expect(p500k.eligibility).toBe('instant_store');
    expect(p500k.refundKrw).toBe(35_000);
  });

  it('tracks the 5,000,000 KRW stay-cap and marks >=1,000,000 KRW as airport-only claim', () => {
    const stayCapTest = calculateKoreaTaxRefund({
      purchaseKrw: 400_000,
      priorStaySpentKrw: 4_800_000,
    });
    expect(stayCapTest.exceedsStayCap).toBe(true);
    expect(stayCapTest.stayCapRemainingKrw).toBe(0);
    expect(TAX_REFUND_STAY_CAP_KRW).toBe(5_000_000);

    const airportOnly = calculateKoreaTaxRefund({ purchaseKrw: 1_200_000 });
    expect(airportOnly.eligibility).toBe('airport_only');
    expect(airportOnly.refundKrw).toBeGreaterThanOrEqual(75_000);
    expect(airportOnly.netStoreKrw).toBe(1_200_000 - airportOnly.refundKrw);
  });

  it('compares road-shop net against duty-free pricing and clamps invalid numbers safely', () => {
    const compareDfs = calculateKoreaTaxRefund({
      purchaseKrw: 100_000,
      dutyFreeDiscountPct: 20,
    });
    expect(compareDfs.estimatedDutyFreeKrw).toBe(80_000);
    expect(compareDfs.betterChannel).toBe('duty_free');

    const roadWins = calculateKoreaTaxRefund({
      purchaseKrw: 50_000,
      dutyFreeDiscountPct: 3,
    });
    expect(roadWins.estimatedDutyFreeKrw).toBe(48_500);
    expect(roadWins.netStoreKrw).toBe(47_000);
    expect(roadWins.betterChannel).toBe('road_shop');

    const safeNegative = calculateKoreaTaxRefund({
      purchaseKrw: Number.NaN,
      priorStaySpentKrw: -5000,
      dutyFreeDiscountPct: 200,
    });
    expect(safeNegative.purchaseKrw).toBe(0);
    expect(safeNegative.priorStaySpentKrw).toBe(0);
    expect(safeNegative.dutyFreeDiscountPct).toBeLessThanOrEqual(50);
    expect(KOREA_VAT_REFUND_BRACKETS.length).toBeGreaterThanOrEqual(8);

    const cappedHuge = calculateKoreaTaxRefund({
      purchaseKrw: 1e12,
      priorStaySpentKrw: 1e12,
    });
    expect(cappedHuge.purchaseKrw).toBe(100_000_000);
    expect(cappedHuge.priorStaySpentKrw).toBe(100_000_000);
  });
});
