import type { PublicLocale } from '@/lib/i18n/messages';
import type { ChannelId } from '@/types/ranking';

export type ComparisonChannelId = ChannelId | 'oliveyoung';

export interface ChannelComparisonRow {
  channel: ComparisonChannelId;
  isTrackedChannel: boolean;
  label?: string;
  priceTier: string;
  taxBenefit: string;
  bestFor: string;
  pickupTip: string;
}

export interface ChannelComparisonData {
  heading: string;
  subtitle: string;
  columns: {
    channel: string;
    priceTier: string;
    taxBenefit: string;
    bestFor: string;
    pickupTip: string;
  };
  rows: ChannelComparisonRow[];
}

export interface TravelerFaqItem {
  question: string;
  answer: string;
}

const COMPARISON_DATA: Record<PublicLocale, ChannelComparisonData> = {
  en: {
    heading: 'Where to Buy K-Beauty in Korea: 4-Channel Comparison (incl. Olive Young)',
    subtitle: 'Compare pricing tiers, tax benefits, and pickup convenience alongside Olive Young before building your Seoul shopping route.',
    columns: {
      channel: 'Channel',
      priceTier: 'Typical Price',
      taxBenefit: 'Tax & Duty Benefit',
      bestFor: 'Best For',
      pickupTip: 'Traveler Tip',
    },
    rows: [
      {
        channel: 'lottedfs',
        isTrackedChannel: true,
        priceTier: 'USD Duty-Free',
        taxBenefit: 'Tax-free upfront (up to 40–50% off multi-packs)',
        bestFor: 'Barrier creams, prestige serums, multi-pack masks',
        pickupTip: 'Order online & pick up at Incheon/Gimpo Airport post-security.',
      },
      {
        channel: 'missha',
        isTrackedChannel: true,
        priceTier: '8,000–55,000 KRW',
        taxBenefit: 'Ask the store about immediate tax refunds',
        bestFor: 'BB creams, cushions, artemisia calming care',
        pickupTip: 'Bring your physical passport for immediate tax deduction at checkout.',
      },
      {
        channel: 'daisomall',
        isTrackedChannel: true,
        priceTier: '1,000–5,000 KRW',
        taxBenefit: 'Ask the branch whether tax refunds are available',
        bestFor: 'Cleansing tools, rice cleansers, budget souvenirs',
        pickupTip: 'Visit multi-floor Myeongdong or Hongdae flagship stores for stock.',
      },
      {
        channel: 'oliveyoung',
        isTrackedChannel: false,
        label: 'Olive Young (Benchmark)',
        priceTier: '12,000–48,000 KRW',
        taxBenefit: 'Passport immediate tax refund on 15,000+ KRW at participating branches',
        bestFor: 'Indie serums, olive young awards, 1+1 sheet mask promotions',
        pickupTip: 'Compare 1+1 street sets against Lotte Duty Free USD duos on per-ml price.',
      },
    ],
  },
  ja: {
    heading: '韓国コスメ4大チャネル比較（オリーブヤング参考含む）',
    subtitle: '価格帯・免税方法・得意アイテムをオリーブヤング基準も含めて比較し、効率的な購入ルートを計画できます。',
    columns: {
      channel: 'チャネル',
      priceTier: '主な価格帯',
      taxBenefit: '免税・割引メリット',
      bestFor: 'おすすめ品目',
      pickupTip: '旅行者向けポイント',
    },
    rows: [
      {
        channel: 'lottedfs',
        isTrackedChannel: true,
        priceTier: 'USD 免税価格',
        taxBenefit: '事前免税＆複数買い最大40〜50%OFF',
        bestFor: '保湿クリーム・高機能美容液・大容量パック',
        pickupTip: 'オンライン注文で仁川・金浦空港の出国後に受取可能。',
      },
      {
        channel: 'missha',
        isTrackedChannel: true,
        priceTier: '8,000〜55,000ウォン',
        taxBenefit: '即時還付の有無は店舗に確認',
        bestFor: 'BBクリーム・クッション・ヨモギ鎮静ケア',
        pickupTip: '明洞・弘大などの路面店では会計時にパスポート提示が必須。',
      },
      {
        channel: 'daisomall',
        isTrackedChannel: true,
        priceTier: '1,000〜5,000ウォン',
        taxBenefit: '還付の有無は利用店舗に確認',
        bestFor: '洗顔ツール・お米クレンザー・ばらまき土産',
        pickupTip: '明洞駅店・弘大2号店など大型フラッグシップ店が品揃え豊富。',
      },
      {
        channel: 'oliveyoung',
        isTrackedChannel: false,
        label: 'オリーブヤング（参考比較）',
        priceTier: '12,000〜48,000ウォン',
        taxBenefit: '対象店舗で15,000ウォン以上・パスポート提示の即時免税に対応',
        bestFor: 'トレンド美容液・アワード企画セット・1+1企画',
        pickupTip: '1+1や企画セットはロッテ免税店デュオと1ml単価で比較するとお得。',
      },
    ],
  },
  'zh-CN': {
    heading: '韩国美妆四大渠道对比：含 Olive Young 线下参考',
    subtitle: '行前将免税店、谜尚、大创与 Olive Young 的价格区间及退税方式横向对比，科学规划首尔采购路线。',
    columns: {
      channel: '渠道',
      priceTier: '常见价位',
      taxBenefit: '免税/退税优势',
      bestFor: '主打必买品类',
      pickupTip: '游客实用贴士',
    },
    rows: [
      {
        channel: 'lottedfs',
        isTrackedChannel: true,
        priceTier: '美元免税价',
        taxBenefit: '直接免税，多件组合常享 5–6 折',
        bestFor: '修护面霜、精华套盒、囤货装面膜',
        pickupTip: '线上提前下单，离境过安检后在仁川/金浦机场提货不占行李。',
      },
      {
        channel: 'missha',
        isTrackedChannel: true,
        priceTier: '8,000–55,000 韩元',
        taxBenefit: '请向门店确认是否支持即时退税',
        bestFor: '大红 BB 霜、气垫底妆、艾草舒缓系列',
        pickupTip: '明洞、弘大门店结账时出示护照原件即可直接扣除税额。',
      },
      {
        channel: 'daisomall',
        isTrackedChannel: true,
        priceTier: '1,000–5,000 韩元',
        taxBenefit: '请向计划前往的门店确认退税服务',
        bestFor: '洁面海绵、硅胶刷、平价伴手礼小样',
        pickupTip: '推荐前往明洞站 12 层大创或弘大旗舰店，热门美妆断货较少。',
      },
      {
        channel: 'oliveyoung',
        isTrackedChannel: false,
        label: 'Olive Young（线下参考）',
        priceTier: '12,000–48,000 韩元',
        taxBenefit: '参与门店满 15,000 韩元可凭护照原件现场办理即时退税',
        bestFor: '新锐小众精华、获奖企划套盒、1+1 促销面膜',
        pickupTip: '遇到 1+1 企划套盒时，建议先与乐天免税店双支装换算每毫升单价再下单。',
      },
    ],
  },
  'zh-TW': {
    heading: '韓國美妝四大通路比較：含 Olive Young 實體門市參考',
    subtitle: '出發前將免稅店、MISSHA、大創與 Olive Young 的價位與退稅方式一次比對，安排高效率採購路線。',
    columns: {
      channel: '通路',
      priceTier: '常見價位',
      taxBenefit: '免稅／退稅優勢',
      bestFor: '必買強項品類',
      pickupTip: '旅客實用攻略',
    },
    rows: [
      {
        channel: 'lottedfs',
        isTrackedChannel: true,
        priceTier: '美金免稅價',
        taxBenefit: '直接免稅，多入組合常見 5–6 折優惠',
        bestFor: '修護乳霜、精華套組、囤貨盒裝面膜',
        pickupTip: '線上先下單，出境過安檢後在仁川／金浦機場取貨，不佔託運重量。',
      },
      {
        channel: 'missha',
        isTrackedChannel: true,
        priceTier: '8,000–55,000 韓元',
        taxBenefit: '請向門市確認是否支援即時退稅',
        bestFor: '經典紅管 BB 霜、氣墊粉餅、艾草舒緩系列',
        pickupTip: '明洞、弘大門市結帳時出示護照正本即可現場折抵稅額。',
      },
      {
        channel: 'daisomall',
        isTrackedChannel: true,
        priceTier: '1,000–5,000 韓元',
        taxBenefit: '請向預計造訪的門市確認退稅服務',
        bestFor: '洗臉海綿、矽膠刷具、高 CP 值平價伴手禮',
        pickupTip: '建議前往明洞站多層樓旗艦店或弘大店，熱門彩妝保養補貨最齊全。',
      },
      {
        channel: 'oliveyoung',
        isTrackedChannel: false,
        label: 'Olive Young（門市參考）',
        priceTier: '12,000–48,000 韓元',
        taxBenefit: '合作門市單筆滿 15,000 韓元可憑護照辦理現場即時退稅',
        bestFor: '韓系話題新品牌精華、獲獎限定組、1+1 優惠組合',
        pickupTip: '門市大促期間建議將 1+1 套組與樂天免稅店雙入組換算每毫升單價後再下手。',
      },
    ],
  },
};

const FAQ_ITEMS: Record<PublicLocale, TravelerFaqItem[]> = {
  en: [
    {
      question: 'How often are PickKR rankings and exchange rates updated?',
      answer: 'Channel Top 20 rankings are updated weekly from official Korean storefronts, while localized currency exchange rates (USD, JPY, CNY, TWD) refresh twice daily.',
    },
    {
      question: 'What is the minimum spend for instant VAT tax refund in Korea?',
      answer: 'At participating stores, show your passport to confirm eligibility. An immediate refund applies to a transaction of at least KRW 15,000 and under KRW 1,000,000, with eligible purchases totaling at most KRW 5,000,000 during your stay.',
    },
    {
      question: 'Should I buy skincare at Lotte Duty Free or in Myeongdong road shops?',
      answer: 'Buy multi-pack serums, barrier creams, and gift sets at Lotte Duty Free for bundle discounts and airport pickup, and pick up single color cosmetics or 1,000–5,000 KRW tools at MISSHA or DAISO.',
    },
    {
      question: 'Are the localized prices shown on PickKR exact checkout prices?',
      answer: 'Localized prices are reference estimates converted from KRW/USD twice daily. Final checkout totals depend on your card issuer exchange rate and store promotions.',
    },
  ],
  ja: [
    {
      question: 'PickKRのランキングと為替レートはどのくらいの頻度で更新されますか？',
      answer: '各チャネルのTop 20ランキングは毎週更新され、日本円（JPY）を含む各国通貨の換算レートは1日2回（12時間ごと）自動更新されます。',
    },
    {
      question: '韓国の路面店で即時免税（Tax Refund）を受けるための最低金額は？',
      answer: '対象店舗でパスポートを提示し、条件を確認してください。即時還付は1回の会計が15,000ウォン以上、1,000,000ウォン未満で、滞在中の対象購入額の合計が5,000,000ウォン以下の場合に利用できます。',
    },
    {
      question: 'ロッテ免税店と明洞・弘大の路面店・ダイソーはどう使い分けるべき？',
      answer: '大容量クリームやセット商品は空港受取で荷物を減らせるロッテ免税店、BBクリームなどの色味確認や限定セールは路面店、1,000〜5,000ウォンの洗顔ツールやバラマキ土産はダイソーが最適です。',
    },
    {
      question: 'PickKRに表示されている日本円価格は実際の決済金額と同じですか？',
      answer: '表示価格は1日2回更新される参考換算価格（括弧内が公式ストアの元通貨価格）です。実際の請求額はクレジットカード会社の為替レートや店頭プロモーションにより異なる場合があります。',
    },
  ],
  'zh-CN': [
    {
      question: 'PickKR 的榜单与汇率多久更新一次？',
      answer: '三大渠道的热销 Top 20 榜单每周更新一次，而人民币（CNY）等各国参考汇率每日更新两次（每 12 小时自动同步）。',
    },
    {
      question: '在韩国美妆门店享受即时退税的最低消费门槛是多少？',
      answer: '请在参与门店出示护照核对资格。即时退税适用于单笔满 15,000 韩元且低于 1,000,000 韩元的交易，同一次停留期间适用即时退税的购物金额合计不得超过 5,000,000 韩元。',
    },
    {
      question: '乐天免税店、谜尚门店和韩国大创各自适合买什么？',
      answer: '套装护肤、面霜囤货和大容量面膜建议在乐天免税店下单并机场提货；底妆试色和单品优惠适合去品牌专卖店；1,000–5,000 韩元高性价比洁面工具和小礼物推荐在大创采购。',
    },
    {
      question: '页面显示的换算价格与官方商城实际结账金额一致吗？',
      answer: '页面人民币价格为基于每日两次更新汇率的参考估算值（括号内标注原币种价格），实际结账金额会受银行刷卡汇率与门店实时活动影响。',
    },
  ],
  'zh-TW': [
    {
      question: 'PickKR 的熱銷榜單與匯率多久更新一次？',
      answer: '三大通路的 Top 20 榜單每週定期更新一次，而新台幣（TWD）等各國參考匯率則每日更新兩次（每 12 小時自動同步）。',
    },
    {
      question: '在韓國美妝門市辦理即時退稅的最低消費門檻是多少？',
      answer: '請在合作門市出示護照查驗資格。即時退稅適用於單筆滿 15,000 韓元且低於 1,000,000 韓元的交易，一次停留期間適用即時退稅的購物金額合計不得超過 5,000,000 韓元。',
    },
    {
      question: '樂天免稅店、MISSHA 門市與韓國大創應該怎麼搭配採購？',
      answer: '高單價修護霜、精華組與盒裝面膜推薦在樂天免稅店下單並於機場取貨；彩妝試色與單品優惠可逛品牌門市；1,000–5,000 韓元的潔顏工具與平價伴手禮最適合在大創一次購齊。',
    },
    {
      question: '網站顯示的新台幣價格就是官方結帳的實際金額嗎？',
      answer: '頁面顯示的新台幣為依據每日更新兩次之匯率換算的參考預估值（括號內為原幣別售價），實際刷卡金額仍以發卡銀行匯率與門市活動為準。',
    },
  ],
};

const FAQ_HEADINGS: Record<PublicLocale, string> = {
  en: 'Frequently Asked Questions for Korea Beauty Shoppers',
  ja: '韓国コスメ買い物・免税のよくある質問（FAQ）',
  'zh-CN': '赴韩美妆购物与退税常见问题（FAQ）',
  'zh-TW': '訪韓美妝購物與退稅常見問題（FAQ）',
};

export function getChannelComparisonData(locale: PublicLocale): ChannelComparisonData {
  return COMPARISON_DATA[locale];
}

export function getTravelerFaqItems(locale: PublicLocale): TravelerFaqItem[] {
  return FAQ_ITEMS[locale];
}

export function getFaqSectionHeading(locale: PublicLocale): string {
  return FAQ_HEADINGS[locale];
}

export function buildFaqJsonLd(locale: PublicLocale) {
  const items = getTravelerFaqItems(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
