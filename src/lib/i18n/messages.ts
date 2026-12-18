import type { ChannelId, Locale } from '@/types/ranking';

export const PUBLIC_LOCALES = ['en', 'ja', 'zh-CN', 'zh-TW'] as const;
export type PublicLocale = (typeof PUBLIC_LOCALES)[number];

export interface LocaleMeta {
  code: PublicLocale;
  flag: string;
  label: string;
}

export const LOCALE_META: Record<PublicLocale, LocaleMeta> = {
  en: { code: 'en', flag: '🇺🇸', label: 'English' },
  ja: { code: 'ja', flag: '🇯🇵', label: '日本語' },
  'zh-CN': { code: 'zh-CN', flag: '🇨🇳', label: '简体中文' },
  'zh-TW': { code: 'zh-TW', flag: '🇹🇼', label: '繁體中文' },
};

export interface UiMessages {
  siteTitle: string;
  siteSubtitle: string;
  homeMetaDescription: string;
  allSummary: string;
  viewTop20: string;
  weeklyUpdate: string;
  buyOfficial: string;
  emptyChannel: string;
  guidesTitle: string;
  guidesMetaTitle: string;
  guidesSubtitle: string;
  guidesMetaDescription: string;
  readGuide: string;
  heroBadge: string;
  heroHighlightTitle: string;
  weeklyTop20Badge: string;
  editorialGuidesBadge: string;
  legalContactHeading: string;
  exchangeRateNotice: string;
  externalStoreNotice: string;
  externalStoreLinkHint: string;
  primaryNavLabel: string;
  legalNavLabel: string;
  selectLanguageLabel: string;
  toolsNavLabel: string;
  channels: Record<ChannelId, string>;
}

const MESSAGES: Record<Locale, UiMessages> = {
  ko: {
    siteTitle: 'PickKR',
    siteSubtitle: '한국 주요 뷰티·면세 채널 주간 인기 Top 20',
    homeMetaDescription: '롯데면세점·미샤·다이소몰 주간 뷰티 인기 Top 20 랭킹과 한국 여행자를 위한 면세점·로드샵·세금 환급 K-뷰티 쇼핑 가이드를 제공합니다.',
    allSummary: '전체 요약',
    viewTop20: 'Top 20 전체 보기 →',
    weeklyUpdate: '주간 업데이트',
    buyOfficial: '공식몰 보기 ↗',
    emptyChannel: '아직 승인된 주간 랭킹 데이터가 없습니다.',
    guidesTitle: '쇼핑 가이드 & 리뷰',
    guidesMetaTitle: '한국 뷰티 쇼핑 가이드 & 리뷰 아티클 모음',
    guidesSubtitle: '한국 여행자를 위한 K-Beauty 구매 가이드',
    guidesMetaDescription: '면세점·다이소·브랜드 로드샵 비교부터 공항 수령, 즉시 환급, 주요 스킨케어 성분까지 여행자를 위한 K-뷰티 쇼핑 가이드를 확인하세요.',
    readGuide: '가이드 읽기 →',
    heroBadge: '주간 한국 뷰티 인덱스',
    heroHighlightTitle: '이번 주 채널별 1위',
    weeklyTop20Badge: '주간 Top 20',
    editorialGuidesBadge: '에디토리얼 가이드',
    legalContactHeading: '정책 및 문의',
    exchangeRateNotice: 'KRW/USD 기준 참고 환산 가격(1일 2회 업데이트)이며, 실제 결제 금액과 다를 수 있습니다.',
    externalStoreNotice: '외부 공식몰 링크는 한국어 내수 스토어 기준으로 열리며, 방한 여행객의 매장 가격 참고용입니다.',
    externalStoreLinkHint: '한국어 공식 스토어(가격 참고용)로 이동',
    primaryNavLabel: '주요 내비게이션',
    legalNavLabel: '정책 내비게이션',
    selectLanguageLabel: '언어 선택',
    toolsNavLabel: '환급 계산기',
    channels: {
      lottedfs: '롯데면세점 뷰티',
      missha: '미샤 (MISSHA)',
      daisomall: '다이소몰 뷰티',
    },
  },
  en: {
    siteTitle: 'PickKR',
    siteSubtitle: 'Korean Beauty Shopping Guides & Store Top 20 Lists',
    homeMetaDescription: 'Weekly Top 20 K-Beauty rankings from Lotte Duty Free, MISSHA, and DAISO Korea, plus tax-free shopping and airport pickup guides for travelers.',
    allSummary: 'Overview',
    viewTop20: 'View Full Top 20 →',
    weeklyUpdate: 'Weekly Update',
    buyOfficial: 'Official Store ↗',
    emptyChannel: 'No published ranking data yet.',
    guidesTitle: 'Shopping Guides',
    guidesMetaTitle: 'Korea K-Beauty Shopping Guides & Reviews',
    guidesSubtitle: 'Must-buy Korean skincare guides & honest product reviews for travelers',
    guidesMetaDescription: 'Practical Korean beauty shopping guides for travelers: duty-free vs. road-shop pricing, DAISO picks under $5, tax refunds, and skincare ingredients.',
    readGuide: 'Read Guide →',
    heroBadge: 'Weekly Korea Beauty Index',
    heroHighlightTitle: 'This week’s #1 picks',
    weeklyTop20Badge: 'Weekly Top 20',
    editorialGuidesBadge: 'Editorial Guides',
    legalContactHeading: 'Legal & Contact',
    exchangeRateNotice: 'Estimated prices converted from KRW/USD (updated twice daily). Actual checkout totals may vary.',
    externalStoreNotice: 'External store links open Korean domestic storefront pages for price reference before visiting stores in Korea.',
    externalStoreLinkHint: 'Opens Korean domestic storefront (price reference)',
    primaryNavLabel: 'Primary navigation',
    legalNavLabel: 'Legal navigation',
    selectLanguageLabel: 'Select language',
    toolsNavLabel: 'Tax Calculator',
    channels: {
      lottedfs: 'Lotte Duty Free Beauty',
      missha: 'MISSHA',
      daisomall: 'DAISO Mall Beauty',
    },
  },
  ja: {
    siteTitle: 'PickKR',
    siteSubtitle: '韓国旅行者のためのコスメ買い物ガイド＆週間Top 20',
    homeMetaDescription: 'ロッテ免税店・MISSHA・韓国ダイソーの週間Top 20韓国コスメランキングと、免税受取・即時還付・人気成分がわかる旅行者向けK-Beauty買い物ガイド。',
    allSummary: '総合サマリー',
    viewTop20: 'Top 20 をすべて見る →',
    weeklyUpdate: '週間更新',
    buyOfficial: '公式ストアへ ↗',
    emptyChannel: '公開されたランキングデータはまだありません。',
    guidesTitle: 'ショッピングガイド',
    guidesMetaTitle: '韓国コスメ買い物ガイド＆レビュー記事一覧',
    guidesSubtitle: '韓国旅行で買うべきコスメ解説＆レビュー記事',
    guidesMetaDescription: '韓国旅行で買うべき人気コスメ、免税店と路面店・ダイソーの価格比較、空港免税受取や即時還付の手順までわかりやすく解説するショッピングガイド一覧。',
    readGuide: '記事を読む →',
    heroBadge: '週間韓国ビューティー指数',
    heroHighlightTitle: '今週のチャネル別1位',
    weeklyTop20Badge: '週間 Top 20',
    editorialGuidesBadge: 'ショッピングガイド',
    legalContactHeading: '規約・お問い合わせ',
    exchangeRateNotice: 'KRW/USD基準の参考換算価格（1日2回更新）です。実際の決済金額と異なる場合があります。',
    externalStoreNotice: '公式ストアのリンクは韓国語サイトへ遷移します（現地店舗での購入前の価格参考用）。',
    externalStoreLinkHint: '韓国語の公式ストアへ移動（価格参考用）',
    primaryNavLabel: 'メインナビゲーション',
    legalNavLabel: '法務・ポリシーナビゲーション',
    selectLanguageLabel: '言語を選択',
    toolsNavLabel: '免税計算機',
    channels: {
      lottedfs: 'ロッテ免税店 ビューティー',
      missha: 'ミシャ (MISSHA)',
      daisomall: 'ダイソーモール ビューティー',
    },
  },
  'zh-CN': {
    siteTitle: 'PickKR',
    siteSubtitle: '赴韩美妆购物指南与各渠道 Top 20 商品榜单',
    homeMetaDescription: '每周更新乐天免税店、谜尚与韩国大创美妆 Top 20 热销榜单，提供首尔商圈对比、机场免税提货、即时退税与热门护肤成分实用购物指南。',
    allSummary: '总览',
    viewTop20: '查看完整 Top 20 →',
    weeklyUpdate: '每周更新',
    buyOfficial: '前往官方商城 ↗',
    emptyChannel: '暂无已发布的榜单数据。',
    guidesTitle: '购物指南与测评',
    guidesMetaTitle: '韩国美妆购物指南与旅行必买攻略合集',
    guidesSubtitle: '专为赴韩游客打造的韩国护肤攻略与好物测评',
    guidesMetaDescription: '汇集韩国免税店、品牌专卖店与大创平价美妆比价攻略，涵盖明洞、弘大与圣水洞商圈逛街路线、机场液体携行规定及护照即时退税实用技巧。',
    readGuide: '阅读指南 →',
    heroBadge: '每周韩国美妆指数',
    heroHighlightTitle: '本周三大渠道榜首',
    weeklyTop20Badge: '每周 Top 20',
    editorialGuidesBadge: '购物攻略专栏',
    legalContactHeading: '条款与联系',
    exchangeRateNotice: '按 KRW/USD 汇率换算的参考价格（每日更新2次），实际结算金额可能有所差异。',
    externalStoreNotice: '外部官方商城链接将跳转至韩文页面，供赴韩旅行线下选购前参考价格使用。',
    externalStoreLinkHint: '跳转至韩文官方商城（价格参考）',
    primaryNavLabel: '主导航',
    legalNavLabel: '政策与条款导航',
    selectLanguageLabel: '选择语言',
    toolsNavLabel: '退税计算器',
    channels: {
      lottedfs: '乐天免税店 美妆',
      missha: '谜尚 MISSHA',
      daisomall: '大创商城 美妆',
    },
  },
  'zh-TW': {
    siteTitle: 'PickKR',
    siteSubtitle: '訪韓美妝購物指南與各通路 Top 20 商品排行榜',
    homeMetaDescription: '每週更新樂天免稅店、MISSHA 與韓國大創美妝 Top 20 熱銷排行榜，提供首爾商圈比較、機場免稅領貨、即時退稅與熱門保養成分指南。',
    allSummary: '總覽',
    viewTop20: '查看完整 Top 20 →',
    weeklyUpdate: '每週更新',
    buyOfficial: '前往官方商城 ↗',
    emptyChannel: '尚無已發佈的榜單資料。',
    guidesTitle: '購物指南與評測',
    guidesMetaTitle: '韓國美妝購物指南與旅行必買攻略合集',
    guidesSubtitle: '專為訪韓旅客打造的韓國美妝攻略與必買評測',
    guidesMetaDescription: '彙整韓國免稅店、品牌門市與大創平價美妝比價攻略，涵蓋明洞、弘大與聖水洞逛街路線、機場隨身液體規範與護照即時退稅實用技巧。',
    readGuide: '閱讀指南 →',
    heroBadge: '每週韓國美妝指數',
    heroHighlightTitle: '本週三大通路冠軍',
    weeklyTop20Badge: '每週 Top 20',
    editorialGuidesBadge: '購物攻略專欄',
    legalContactHeading: '條款與聯絡',
    exchangeRateNotice: '依 KRW/USD 匯率換算的參考價格（每日更新2次），實際結帳金額可能有所差異。',
    externalStoreNotice: '外部官方商城連結將導向韓文網站，供訪韓旅客前往門市前參考價格使用。',
    externalStoreLinkHint: '前往韓文官方商城（價格參考）',
    primaryNavLabel: '主導覽',
    legalNavLabel: '政策與條款導覽',
    selectLanguageLabel: '選擇語言',
    toolsNavLabel: '退稅計算機',
    channels: {
      lottedfs: '樂天免稅店 美妝',
      missha: 'MISSHA 謎尚',
      daisomall: '大創商城 美妝',
    },
  },
};

export function getUiMessages(locale: Locale): UiMessages {
  return MESSAGES[locale] ?? MESSAGES.ko;
}

export function isSupportedLocale(value: string): value is Locale {
  return value in MESSAGES;
}

export function isPublicLocale(value: string): value is PublicLocale {
  return (PUBLIC_LOCALES as readonly string[]).includes(value);
}

/**
 * Builds a localized path preserving the current subpath or falling back to activeChannel/subPath.
 */
export function buildLocalizedPath(
  pathname: string | null | undefined,
  targetLocale: PublicLocale,
  activeChannel?: ChannelId,
  subPath?: string
): string {
  if (pathname && pathname.startsWith('/')) {
    const rest = pathname.replace(/^\/(en|ja|zh-CN|zh-TW|ko)(?=\/|$)/, '');
    return `/${targetLocale}${rest}`;
  }
  if (subPath) {
    const normalized = subPath.startsWith('/') ? subPath : `/${subPath}`;
    return `/${targetLocale}${normalized}`;
  }
  return activeChannel
    ? `/${targetLocale}/channel/${activeChannel}`
    : `/${targetLocale}`;
}
