import type { SupportedCurrency } from '@/lib/i18n/currency';
import { formatByCurrency } from '@/lib/i18n/format-price';
import type { PublicLocale } from '@/lib/i18n/messages';
import type { ChannelId } from '@/types/ranking';
import {
  TAX_REFUND_IMMEDIATE_MAX_KRW,
  TAX_REFUND_THRESHOLD_KRW,
  calculateKoreaTaxRefund,
} from './tax-refund-calculator';

export { TAX_REFUND_IMMEDIATE_MAX_KRW, TAX_REFUND_THRESHOLD_KRW };

export function buildTaxRefundNotice({
  channel,
  totalKrw,
  totalLocal,
  targetCurrency,
  locale,
}: {
  channel: ChannelId;
  totalKrw: number;
  totalLocal: number;
  targetCurrency: SupportedCurrency;
  locale: PublicLocale;
}): string {
  if (channel === 'lottedfs') {
    const map: Record<PublicLocale, string> = {
      en: 'Duty-free pricing applied (no extra VAT refund needed).',
      ja: '免税価格が適用済みです（追加の免税手続き不要）。',
      'zh-CN': '已享免税价，出境提货无需额外退税。',
      'zh-TW': '已享免稅價格，出境取貨無需額外辦理退稅。',
    };
    return map[locale];
  }

  const calc = calculateKoreaTaxRefund({ purchaseKrw: totalKrw });

  if (calc.eligibility === 'below_minimum') {
    const remaining = formatByCurrency(calc.gapToMinimumKrw, 'KRW');
    const threshold = formatByCurrency(TAX_REFUND_THRESHOLD_KRW, 'KRW');
    const map: Record<PublicLocale, string> = {
      en: `Add ${remaining} more to reach the ${threshold} minimum for instant tax refunds at participating stores.`,
      ja: `対象店舗での即時免税ライン（${threshold}）まであと ${remaining} です。`,
      'zh-CN': `距参与门店 ${threshold} 即时退税门槛还差 ${remaining}。`,
      'zh-TW': `距離合作門市 ${threshold} 即時退稅門檻還差 ${remaining}。`,
    };
    return map[locale];
  }

  const localRefundRatio = totalKrw > 0 ? calc.refundKrw / totalKrw : 0;
  const estRefund = formatByCurrency(totalLocal * localRefundRatio, targetCurrency);
  const pctLabel = `${calc.effectiveRefundPct}%`;

  if (calc.eligibility === 'airport_only') {
    const maxLimit = formatByCurrency(TAX_REFUND_IMMEDIATE_MAX_KRW, 'KRW');
    const map: Record<PublicLocale, string> = {
      en: `Single transactions of ${maxLimit} or more exceed the in-store instant refund limit. Request a tax-free form and claim at the airport (est. ~${pctLabel}: ${estRefund}).`,
      ja: `1回の会計が ${maxLimit} 以上の場合は店頭の即時免税上限を超えるため、店舗で還付書類を受け取り空港で手続きしてください（目安約${pctLabel}: ${estRefund}）。`,
      'zh-CN': `单笔满 ${maxLimit} 及以上超出门店即时退税上限，请在结账时索取退税单并前往机场办理退税（预计约${pctLabel}：${estRefund}）。`,
      'zh-TW': `單筆滿 ${maxLimit} 及以上超過門市即時退稅上限，請於結帳時索取退稅單並至機場辦理退稅（預估約${pctLabel}：${estRefund}）。`,
    };
    return map[locale];
  }

  const threshold = formatByCurrency(TAX_REFUND_THRESHOLD_KRW, 'KRW');
  const map: Record<PublicLocale, string> = {
    en: `Meets the ${threshold} minimum for participating stores (confirm eligibility & bring your physical passport; est. ~${pctLabel} back: ${estRefund}).`,
    ja: `即時免税の最低金額（${threshold}）を満たしています（対象店舗か確認のうえパスポート原本をご提示ください／目安還付額 約${pctLabel}: ${estRefund}）。`,
    'zh-CN': `已达 ${threshold} 最低消费门槛（仅限参与门店，结账请出示护照原件核对资格；预计约${pctLabel}参考退税额：${estRefund}）。`,
    'zh-TW': `已達 ${threshold} 最低消費門檻（僅限合作門市，結帳請出示護照正本核對資格；預估約${pctLabel}參考退稅額：${estRefund}）。`,
  };
  return map[locale];
}
