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

export const LOTTE_DFS_BEAUTY_SOURCE: GuideSource = {
  href: 'https://kor.lottedfs.com/kr/display/category/first?dispShopNo1=10031760&treDpth=1',
  label: {
    en: 'Lotte Duty Free official beauty category (Korean)',
    ja: 'ロッテ免税店 公式ビューティーカテゴリー（韓国語）',
    'zh-CN': '乐天免税店官方美妆专区（韩文）',
    'zh-TW': '樂天免稅店官方美妝專區（韓文）',
  },
};

export const MISSHA_SKINCARE_SOURCE: GuideSource = {
  href: 'https://missha.com/kr/skincare/product_list?cate=1&depth=1',
  label: {
    en: 'MISSHA Korea official skincare catalog (Korean)',
    ja: 'MISSHA韓国公式 スキンケアカタログ（韓国語）',
    'zh-CN': '谜尚韩国官网护肤产品目录（韩文）',
    'zh-TW': 'MISSHA 韓國官網保養品目錄（韓文）',
  },
};

export const DAISO_BEAUTY_SOURCE: GuideSource = {
  href: 'https://www.daisomall.co.kr/ds/diy2/C115',
  label: {
    en: 'DAISO Mall Korea official beauty collection (Korean)',
    ja: 'ダイソーモール韓国 公式ビューティー特集（韓国語）',
    'zh-CN': '韩国大创商城官方美妆专区（韩文）',
    'zh-TW': '韓國大創商城美妝專區（韓文）',
  },
};

export const OLIVE_YOUNG_GLOBAL_SOURCE: GuideSource = {
  href: 'https://global.oliveyoung.com/',
  label: {
    en: 'Olive Young Global official K-Beauty catalog',
    ja: 'オリーブヤング公式グローバルカタログ（英語）',
    'zh-CN': 'Olive Young 全球官网美妆目录（英文）',
    'zh-TW': 'Olive Young 全球官網美妝目錄（英文）',
  },
};

export const MFDS_COSMETICS_SOURCE: GuideSource = {
  href: 'https://www.mfds.go.kr/eng/index.do',
  label: {
    en: 'Korea Ministry of Food and Drug Safety (MFDS) functional cosmetics standards',
    ja: '韓国食品医薬品安全処（MFDS）機能性化粧品基準（英語）',
    'zh-CN': '韩国食品医药品安全处（MFDS）功能性化妆品标准（英文）',
    'zh-TW': '韓國食品醫藥品安全處（MFDS）機能性化妝品標準（英文）',
  },
};
