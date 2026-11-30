import type { PublicLocale } from '@/lib/i18n/messages';

export interface GuideSource {
  href: string;
  label: Record<PublicLocale, string>;
}

export const KOREA_TAX_REFUND_SOURCE: GuideSource = {
  href: 'https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=248765',
  label: {
    en: 'VISITKOREA tax refund procedures and limits',
    ja: '韓国観光公社の税還付手続きと上限額（英語）',
    'zh-CN': '韩国观光公社退税流程与限额（英文）',
    'zh-TW': '韓國觀光公社退稅流程與限額（英文）',
  },
};

export const INCHEON_LIQUID_SOURCE: GuideSource = {
  href: 'https://airinfo.airport.kr/ap_en/1433/subview.do',
  label: {
    en: 'Incheon Airport rules for carry-on liquids',
    ja: '仁川空港の液体物持ち込み規則（英語）',
    'zh-CN': '仁川机场随身液体规定（英文）',
    'zh-TW': '仁川機場隨身液體規定（英文）',
  },
};

export const INCHEON_TRANSFER_SOURCE: GuideSource = {
  href: 'https://airinfo.airport.kr/ap_en/1468/subview.do',
  label: {
    en: 'Incheon Airport transfer screening guidance',
    ja: '仁川空港の乗り継ぎ保安検査案内（英語）',
    'zh-CN': '仁川机场中转安检指南（英文）',
    'zh-TW': '仁川機場轉機安檢指南（英文）',
  },
};

export const INCHEON_DUTY_FREE_SOURCE: GuideSource = {
  href: 'https://www.airport.kr/ap_en/1531/subview.do',
  label: {
    en: 'Incheon Airport duty-free pickup locations',
    ja: '仁川空港の免税品受け取り場所（英語）',
    'zh-CN': '仁川机场免税品提货点（英文）',
    'zh-TW': '仁川機場免稅品取貨點（英文）',
  },
};

export const INCHEON_TAX_REFUND_SOURCE: GuideSource = {
  href: 'https://www.airport.kr/ap_en/1425/subview.do',
  label: {
    en: 'Incheon Airport tax refunds for carry-on and checked baggage',
    ja: '仁川空港の機内持ち込み・受託手荷物の税還付手続き（英語）',
    'zh-CN': '仁川机场随身及托运行李退税流程（英文）',
    'zh-TW': '仁川機場隨身及託運行李退稅流程（英文）',
  },
};
