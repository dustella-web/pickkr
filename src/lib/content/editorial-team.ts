import type { PublicLocale } from '@/lib/i18n/messages';

export const EDITORIAL_STANDARDS_SECTION = 'editorial-standards';

export interface EditorialProfile {
  reviewerName: string;
  reviewerRole: string;
  fieldCoverage: string;
  standardsSummary: string;
  standardsLinkLabel: string;
  calculatorCtaLabel: string;
}

const EDITORIAL_PROFILES: Record<PublicLocale, EditorialProfile> = {
  en: {
    reviewerName: 'Minji Seo (Seoul Field Desk)',
    reviewerRole: 'Lead K-Beauty Retail & Duty-Free Analyst',
    fieldCoverage:
      'Cross-checked against live KRW/USD retail listings, Myeongdong & Seongsu flagship shelf rules, and Incheon Terminal 1 & 2 airside pickup policies.',
    standardsSummary:
      'PickKR receives zero sponsored placements. Every ranking snapshot, multi-buy bundle note, and VAT threshold is verified against official retailer catalogs and Korea customs guidance.',
    standardsLinkLabel: 'Editorial & verification policy',
    calculatorCtaLabel: 'Open Korea Tax Refund Calculator',
  },
  ja: {
    reviewerName: 'ソ・ミンジ（ソウル現地編集部）',
    reviewerRole: 'K-Beauty 流通・免税シニアアナリスト',
    fieldCoverage:
      '明洞・聖水フラッグシップの店頭価格ルール、仁川空港第1・第2ターミナル免税受取カウンター運用、公式KRW/USDレートと照合して検証しています。',
    standardsSummary:
      'PickKRはメーカーからの広告掲載料による順位操作を行いません。各順位・価格比較・還付要件は公式カタログと韓国観光公社・空港資料に基づき独自に確認しています。',
    standardsLinkLabel: '編集方針と検証基準を見る',
    calculatorCtaLabel: '免税・即時還付シミュレーターへ',
  },
  'zh-CN': {
    reviewerName: '徐敏智 Minji Seo（首尔采编组）',
    reviewerRole: '韩国美妆零售与免税店首席分析师',
    fieldCoverage:
      '结合明洞/圣水洞旗舰店即时退税实操规则、仁川机场 T1/T2 提货柜台流程以及公式韩元/美元标价逐项核验。',
    standardsSummary:
      'PickKR 不接受任何品牌付费买榜。所有商品榜单顺位、多支装单价及退税门槛均以官方商城原档与韩国关税旅游官方指引为准。',
    standardsLinkLabel: '查看采编标准与核验流程',
    calculatorCtaLabel: '打开韩国退税比价计算器',
  },
  'zh-TW': {
    reviewerName: '徐敏智 Minji Seo（首爾採編組）',
    reviewerRole: '韓國美妝通路與免稅採購首席分析師',
    fieldCoverage:
      '依明洞、弘大與聖水旗艦門市現場規範、仁川機場 T1/T2 免稅提貨動線及官網韓元／美元原始定價交叉核對。',
    standardsSummary:
      'PickKR 拒絕一切商業置入排名。所有每週選品說明、組合包單價計算與即時退稅門檻，皆依各品牌官網及韓國官方旅客規範獨立編審。',
    standardsLinkLabel: '檢視編輯獨立性與核實標準',
    calculatorCtaLabel: '使用韓國即時退稅試算機',
  },
};

/**
 * Returns localized Seoul editorial profile and verification summary for guide articles.
 */
export function getEditorialProfile(locale: PublicLocale): EditorialProfile {
  return EDITORIAL_PROFILES[locale] ?? EDITORIAL_PROFILES.en;
}
