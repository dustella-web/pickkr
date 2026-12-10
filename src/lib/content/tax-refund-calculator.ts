export const TAX_REFUND_THRESHOLD_KRW = 15_000;
export const TAX_REFUND_IMMEDIATE_MAX_KRW = 1_000_000;
export const TAX_REFUND_STAY_CAP_KRW = 5_000_000;
export const MAX_CALCULATOR_INPUT_KRW = 100_000_000;

export interface VatRefundBracket {
  minKrw: number;
  maxKrw: number | null;
  refundKrw: number;
}

/**
 * Representative Korea Foreign Tourist VAT Refund schedule (used for trip budgeting estimates;
 * exact net refund varies slightly by operator service fee).
 */
export const KOREA_VAT_REFUND_BRACKETS: readonly VatRefundBracket[] = [
  { minKrw: 15_000, maxKrw: 29_999, refundKrw: 1_000 },
  { minKrw: 30_000, maxKrw: 49_999, refundKrw: 2_000 },
  { minKrw: 50_000, maxKrw: 74_999, refundKrw: 3_000 },
  { minKrw: 75_000, maxKrw: 99_999, refundKrw: 5_000 },
  { minKrw: 100_000, maxKrw: 149_999, refundKrw: 6_000 },
  { minKrw: 150_000, maxKrw: 199_999, refundKrw: 9_000 },
  { minKrw: 200_000, maxKrw: 249_999, refundKrw: 13_000 },
  { minKrw: 250_000, maxKrw: 299_999, refundKrw: 17_000 },
  { minKrw: 300_000, maxKrw: 399_999, refundKrw: 21_000 },
  { minKrw: 400_000, maxKrw: 499_999, refundKrw: 28_000 },
  { minKrw: 500_000, maxKrw: 699_999, refundKrw: 35_000 },
  { minKrw: 700_000, maxKrw: 999_999, refundKrw: 50_000 },
];

export type TaxRefundEligibility = 'below_minimum' | 'instant_store' | 'airport_only';
export type BetterChannel = 'duty_free' | 'road_shop' | 'tie';

export interface TaxRefundCalculationResult {
  purchaseKrw: number;
  priorStaySpentKrw: number;
  dutyFreeDiscountPct: number;
  eligibility: TaxRefundEligibility;
  refundKrw: number;
  effectiveRefundPct: number;
  gapToMinimumKrw: number;
  netStoreKrw: number;
  estimatedDutyFreeKrw: number;
  channelSavingsKrw: number;
  betterChannel: BetterChannel;
  stayCapRemainingKrw: number;
  exceedsStayCap: boolean;
}

function clampNonNegativeFinite(value: number | undefined): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    return 0;
  }
  return Math.min(MAX_CALCULATOR_INPUT_KRW, Math.round(value));
}

function lookupRefundKrw(amountKrw: number): number {
  if (amountKrw < TAX_REFUND_THRESHOLD_KRW) return 0;
  for (const bracket of KOREA_VAT_REFUND_BRACKETS) {
    if (
      amountKrw >= bracket.minKrw &&
      (bracket.maxKrw === null || amountKrw <= bracket.maxKrw)
    ) {
      return bracket.refundKrw;
    }
  }
  // Above 999,999 KRW: airport customs refund scales at roughly 7% net of processing fees.
  return Math.round((amountKrw * 0.07) / 1_000) * 1_000;
}

/**
 * Calculates expected Korea tourist VAT refund, in-store instant refund eligibility,
 * 5,000,000 KRW stay-cap balance, and road-shop vs. duty-free break-even comparison.
 */
export function calculateKoreaTaxRefund({
  purchaseKrw,
  priorStaySpentKrw = 0,
  dutyFreeDiscountPct = 20,
}: {
  purchaseKrw: number;
  priorStaySpentKrw?: number;
  dutyFreeDiscountPct?: number;
}): TaxRefundCalculationResult {
  const safePurchase = clampNonNegativeFinite(purchaseKrw);
  const safePrior = clampNonNegativeFinite(priorStaySpentKrw);
  const rawPct =
    typeof dutyFreeDiscountPct === 'number' && Number.isFinite(dutyFreeDiscountPct)
      ? dutyFreeDiscountPct
      : 20;
  const safeDiscountPct = Math.min(50, Math.max(0, Math.round(rawPct)));

  const eligibility: TaxRefundEligibility =
    safePurchase < TAX_REFUND_THRESHOLD_KRW
      ? 'below_minimum'
      : safePurchase >= TAX_REFUND_IMMEDIATE_MAX_KRW
        ? 'airport_only'
        : 'instant_store';

  const refundKrw = lookupRefundKrw(safePurchase);
  const effectiveRefundPct =
    safePurchase > 0 ? Number(((refundKrw / safePurchase) * 100).toFixed(1)) : 0;
  const gapToMinimumKrw =
    safePurchase < TAX_REFUND_THRESHOLD_KRW
      ? TAX_REFUND_THRESHOLD_KRW - safePurchase
      : 0;
  const netStoreKrw = Math.max(0, safePurchase - refundKrw);
  const estimatedDutyFreeKrw = Math.round(safePurchase * (1 - safeDiscountPct / 100));

  const betterChannel: BetterChannel =
    estimatedDutyFreeKrw < netStoreKrw
      ? 'duty_free'
      : netStoreKrw < estimatedDutyFreeKrw
        ? 'road_shop'
        : 'tie';

  const totalInstantStaySpend =
    safePrior + (eligibility === 'instant_store' ? safePurchase : 0);
  const exceedsStayCap =
    eligibility === 'instant_store' && totalInstantStaySpend > TAX_REFUND_STAY_CAP_KRW;
  const stayCapRemainingKrw = Math.max(0, TAX_REFUND_STAY_CAP_KRW - totalInstantStaySpend);

  return {
    purchaseKrw: safePurchase,
    priorStaySpentKrw: safePrior,
    dutyFreeDiscountPct: safeDiscountPct,
    eligibility,
    refundKrw,
    effectiveRefundPct,
    gapToMinimumKrw,
    netStoreKrw,
    estimatedDutyFreeKrw,
    channelSavingsKrw: Math.abs(netStoreKrw - estimatedDutyFreeKrw),
    betterChannel,
    stayCapRemainingKrw,
    exceedsStayCap,
  };
}
