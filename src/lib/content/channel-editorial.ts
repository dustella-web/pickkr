import type { PublicLocale } from '@/lib/i18n/messages';
import type { ChannelId } from '@/types/ranking';

export interface ChannelEditorialCopy {
  heading: string;
  homeSummary: string;
  intro: string;
  paragraphs: string[];
  relatedGuidesHeading: string;
}

export interface ChannelEditorial {
  updatedAt: string;
  relatedGuideSlugs: string[];
  copy: Record<PublicLocale, ChannelEditorialCopy>;
}

const CHANNEL_EDITORIALS: Record<ChannelId, ChannelEditorial> = {
  lottedfs: {
    updatedAt: '2026-11-18',
    relatedGuideSlugs: [
      'lotte-duty-free-top-skincare-duo-sets',
      'korea-duty-free-and-tax-refund-tips',
      'airport-liquid-rules-and-packing-kbeauty',
    ],
    copy: {
      en: {
        heading: 'How to Shop Lotte Duty Free Smartly',
        homeSummary:
          'Preview eight products from Lotte Duty Free’s USD-priced beauty listing.',
        intro:
          'Browse a snapshot of Lotte Duty Free’s beauty listing in USD, with shopping tips for airport pickup.',
        paragraphs: [
          'Lotte Duty Free beauty listings include single bottles and multi-item sets. To compare a set with a street-shop price, check the total volume and how many full-size items it contains. Before you buy a liquid over 100 mL, verify the rules at any transfer airport and check your airline’s cabin allowance.',
          'Check the retailer’s live price and collection deadline for your flight. Use the guides below to plan pickup, check the terminal on your order, and decide which items to pack in checked baggage.',
        ],
        relatedGuidesHeading: 'Related Duty-Free Shopping Guides',
      },
      ja: {
        heading: 'ロッテ免税店を賢く活用するためのポイント',
        homeSummary:
          'ロッテ免税店の米ドル建て美容カテゴリーから8商品を紹介します。',
        intro:
          'ロッテ免税店の米ドル建て美容カテゴリーを、空港で受け取る際の注意点とあわせて紹介します。',
        paragraphs: [
          'セットと路面店の単品を比べるときは、容量の合計と現品の本数を確認しましょう。100 mLを超える液体を買う場合は、乗り継ぎ空港の保安規則と航空会社の機内持ち込み条件を注文前に確認してください。',
          '実際の価格や注文締め切りはフライト情報を入力して公式サイトで確認してください。受取カウンターや手荷物の分け方は、下のガイドで確認できます。',
        ],
        relatedGuidesHeading: '関連する免税店ショッピングガイド',
      },
      'zh-CN': {
        heading: '乐天免税店选购攻略与榜单说明',
        homeSummary:
          '查看乐天免税店美妆页面以美元计价的 8 款商品。',
        intro:
          '查看乐天免税店以美元计价的美妆商品快照，并了解机场提货的注意事项。',
        paragraphs: [
          '免税套装和市区单品比价时，请先核对总容量以及正装件数。购买超过 100 mL 的液体前，请核对中转机场的安检规定和航司随身行李额度。',
          '下单前请到乐天免税店核对实时价格、航班对应的下单截止时间与提货柜台。下方攻略提供提货流程和行李清单。',
        ],
        relatedGuidesHeading: '相关免税店购物指南',
      },
      'zh-TW': {
        heading: '樂天免稅店聰明採購指南與榜單說明',
        homeSummary:
          '查看樂天免稅店美妝頁面以美元計價的 8 款商品。',
        intro:
          '查看樂天免稅店以美元計價的美妝商品快照，並了解機場取貨的注意事項。',
        paragraphs: [
          '比較免稅套組與街邊門市單品時，請先核對總容量與正貨件數。打算購買超過 100 mL 的液體時，請先查詢轉機機場的安檢規定與航空公司的隨身行李額度。',
          '下單前請到樂天免稅店確認即時價格、航班對應的訂購截止時間及取貨櫃檯。下方指南提供取貨流程與打包清單。',
        ],
        relatedGuidesHeading: '相關免稅店購物指南',
      },
    },
  },
  missha: {
    updatedAt: '2026-11-18',
    relatedGuideSlugs: [
      'missha-bestsellers-bb-cream-vs-artemisia',
      'seoul-beauty-districts-myeongdong-hongdae-seongsu',
      'how-to-read-korean-cosmetic-labels',
    ],
    copy: {
      en: {
        heading: 'MISSHA Road-Shop Strategy & Shade Testing Tips',
        homeSummary:
          'Browse eight products from MISSHA Korea’s official catalog, with prices in KRW.',
        intro:
          'Browse up to 20 items in the order returned by MISSHA Korea’s skincare catalog.',
        paragraphs: [
          'Unlike airport duty-free counters, official MISSHA flagships in Myeongdong, Hongdae, and Seongsu allow you to swatch BB cream undertones (#21 vs. #23) in natural light and test fermented essence textures before buying. Many road-shop promotions also feature 1+1 deals and complimentary sample sachets.',
          'Ask the store whether it offers immediate tax refunds before checkout. At participating stores, you’ll need your passport and an eligible purchase. See the tax-refund guide for limits and alternatives.',
        ],
        relatedGuidesHeading: 'Related MISSHA & Seoul Shopping Guides',
      },
      ja: {
        heading: 'MISSHA路面店での賢い選び方＆テスター活用法',
        homeSummary:
          'ミシャ韓国公式カタログの8商品をウォン建てで紹介します。',
        intro:
          'MISSHA韓国公式のスキンケアカタログから、掲載順に最大20商品を紹介します。',
        paragraphs: [
          '明洞や弘大、聖水エリアのミシャ直営路面店では、BBクリームの色味（21号・23号など）や発酵エッセンスのテクスチャーを実際に手元で試してから選べるのが大きな魅力です。店舗独自の1+1セールや季節ごとのサンプル特典も充実しています。',
          '即時還付を利用したい場合は、会計前に対象店舗かどうかを確認しましょう。対象店舗ではパスポートを提示し、購入金額などの条件を満たす必要があります。金額の上限やその他の手続きは還付ガイドをご覧ください。',
        ],
        relatedGuidesHeading: '関連するMISSHA・ソウル買い物ガイド',
      },
      'zh-CN': {
        heading: 'MISSHA 谜尚专卖店选购技巧与试色建议',
        homeSummary:
          '查阅谜尚韩国官网目录中的 8 款商品及其韩元价格。',
        intro:
          '按谜尚韩国官网护肤目录返回的顺序查看最多 20 款商品。',
        paragraphs: [
          '相比机场免税柜台，明洞、弘大与圣水洞的谜尚官方路面店支持现场试色与肤感体验，购买红 BB 霜时可以直观对比 21 号与 23 号色调差异，避免盲买色差。此外专卖店常推出 1+1 促销装与满额小样礼包，店内美容顾问也能协助推荐适合干性或油性肌肤的修护系列，非常适合挑选底妆或伴手礼。',
          '结账前请确认该店是否支持即时退税。符合消费金额等条件时，需在参与门店出示护照办理。具体限额和其他退税方式见退税指南。',
        ],
        relatedGuidesHeading: '相关 MISSHA 与首尔购物指南',
      },
      'zh-TW': {
        heading: 'MISSHA 門市選購攻略與現場試色建議',
        homeSummary:
          '查看 MISSHA 韓國官網目錄中的 8 款商品與韓元價格。',
        intro:
          '依 MISSHA 韓國官網保養品目錄傳回的順序查看最多 20 款商品。',
        paragraphs: [
          '造訪明洞、弘大與聖水洞的 MISSHA 品牌專賣店，不僅能現場試擦 BB 霜 21 號與 23 號自然色調，還能親自感受發酵精華水與安瓶質地，現場人員也能協助依乾肌或混合肌推薦合適品項，門市亦經常推出 1+1 促銷組合與旅行小樣贈禮，送禮自用都非常體面。',
          '結帳前請先確認門市是否支援即時退稅。符合消費金額等條件時，須在合作門市出示護照辦理。金額上限與其他退稅方式請見退稅指南。',
        ],
        relatedGuidesHeading: '相關 MISSHA 與首爾購物指南',
      },
    },
  },
  daisomall: {
    updatedAt: '2026-11-18',
    relatedGuideSlugs: [
      'daiso-korea-beauty-under-5-dollars',
      'daiso-cleansing-tools-and-rice-cleansers',
      'kbeauty-souvenir-bundle-under-100000-krw',
    ],
    copy: {
      en: {
        heading: 'DAISO Korea Beauty Zone: What Makes It Unique',
        homeSummary:
          'See eight items from DAISO Mall’s beauty collection.',
        intro:
          'Browse up to 20 distinct items from DAISO Mall’s beauty collection, with prices captured from the online store.',
        paragraphs: [
          'DAISO Korea’s beauty floor features exclusive mini-size collaborations from major Korean skincare labs—including PDRN toners, Cica spot patches, rice pack foam cleansers, and hygienic cleansing tools. Fixed 1,000–5,000 KRW pricing makes it effortless to test trending ingredients or assemble lightweight coworker souvenirs.',
          'Because smaller neighborhood branches carry limited beauty stock, prioritize flagship stores such as the 12-story Myeongdong Station branch or Hongdae Entrance before afternoon sell-outs. Explore the Top 20 below alongside our dedicated DAISO guides for basket examples and usage tips.',
        ],
        relatedGuidesHeading: 'Related DAISO Korea Beauty Guides',
      },
      ja: {
        heading: '韓国ダイソー美容コーナーの魅力と賢い買い方',
        homeSummary:
          'ダイソーモールの美容特集から8商品を紹介します。',
        intro:
          '韓国ダイソーモールの美容特集から、重複を除いた最大20商品と取得時のオンライン価格を紹介します。',
        paragraphs: [
          '韓国ダイソーのビューティーコーナーは、人気ブランドと共同開発したミニ美容液やPDRNトナー、CICAスポットパッチ、涙型クレンジングスポンジなどが1,000〜5,000ウォンで購入できる話題のスポットです。少量サイズ中心のため旅行中の使い切りケアやバラマキ土産に最適です。',
          '小型店舗では品揃えが限られるため、明洞駅前の12階建て大型店や弘大入口駅店などの大型旗艦店を午前中に訪れるのがおすすめです。下のTop 20ランキングとあわせて、関連ガイドで3万ウォン予算のバスケット例や洗顔ツールの使い方もご覧ください。',
        ],
        relatedGuidesHeading: '関連する韓国ダイソーガイド',
      },
      'zh-CN': {
        heading: '韩国大创美妆区选品攻略与探店建议',
        homeSummary:
          '查看韩国大创线上美妆专题中的 8 款商品。',
        intro:
          '查看韩国大创线上美妆专题中最多 20 款不重复的商品，以及收录时的网店价格。',
        paragraphs: [
          '韩国大创美妆区凭借与多家知名韩妆品牌联合推出的 15~30ml 迷你精华、水胶体痘痘贴、大米面膜洁面乳以及水滴洗脸海绵迅速走红。亲民的均一价格和轻巧包装，既适合作为低门槛试错体验装，也非常适合批量采购当伴手礼，出门旅行携带也完全不占行李箱空间。',
          '由于社区小店货源有限，建议优先前往明洞站 12 层旗舰店或弘大入口站大型门店，并在上午刚开门时进店挑选以避开热门款售罄时段。您可以结合下方 Top 20 榜单与相关攻略文章，轻松搭配出高性价比的大创购物篮，还能顺便购入独立分装袋方便整理与赠送亲友，用小预算收获满满战利品。',
        ],
        relatedGuidesHeading: '相关韩国大创美妆指南',
      },
      'zh-TW': {
        heading: '韓國大創美妝專區攻略與掃貨建議',
        homeSummary:
          '查看韓國大創線上美妝專題中的 8 款商品。',
        intro:
          '查看韓國大創線上美妝專題中最多 20 款不重複的商品，以及收錄當時的網店價格。',
        paragraphs: [
          '韓國大創美妝區以與各大韓系品牌合作開發的迷你修護精華、隱形痘痘貼、米萃潔顏乳及水滴洗臉海綿備受旅客喜愛。銅板價與輕巧規格不但方便攜帶登機，也非常適合作為辦公室與親友伴手禮，輕鬆分裝不佔空間，初次嘗試韓系保養品也不必擔心荷包負擔。',
          '建議直接鎖定明洞站 12 層旗艦店或弘大入口站大型門市，於上午營業時段前往最容易買齊熱門缺貨款，部分大型門市亦支援滿額退稅服務。搭配下方相關指南中的 3 萬韓元採購清單與清潔工具教學，逛街採買更有效率，買完也能快速比對成分與用法，新手也能一次買對、輕鬆打包高 CP 值首爾美妝好物。',
        ],
        relatedGuidesHeading: '相關韓國大創美妝指南',
      },
    },
  },
};

export interface HomeEditorialCopy {
  heading: string;
  paragraphs: string[];
}

export const HOME_EDITORIAL_UPDATED_AT = '2026-11-18';

const HOME_EDITORIALS: Record<PublicLocale, HomeEditorialCopy> = {
  en: {
    heading: 'How PickKR Curates Weekly Korean Beauty Rankings & Travel Guides',
    paragraphs: [
      'PickKR publishes a separate snapshot for each Korean beauty store. Lotte Duty Free displays a position in its beauty listing. MISSHA and DAISO Mall provide their own catalog or collection order. That lets you see which products each store lists first and check their prices at the time of collection. Site-wide sales figures are unavailable.',
      'Start with how you plan to shop. Check the contents of duty-free sets and the pickup counter for your flight, then confirm the rules for large liquids if you have a connection. For base makeup, bring your current shade name to compare at a brand store. Ask about refund eligibility before checkout. At DAISO, use the online list to shortlist portable sizes and check availability at the branch you plan to visit.',
      'Before heading to Myeongdong, Hongdae, or Incheon Airport, combine our weekly ranking snapshots with the editorial shopping guides above—where you will find ingredient breakdowns, Korean label expiration decoders, and budget packing strategies.',
    ],
  },
  ja: {
    heading: 'PickKRの週間韓国コスメ集計基準と3大チャネル活用ガイド',
    paragraphs: [
      'PickKRはロッテ免税店、MISSHA、ダイソーモールの公開情報をもとに、店舗ごとの商品リストを公開しています。ロッテ免税店は美容カテゴリーに表示された順位、MISSHAとダイソーはカタログや特集の掲載順を採用します。店舗を横断した販売個数は公開されていません。',
      '免税セットを予約する際は、現品の本数や容量と、出発便の受取場所を確認しましょう。大容量の液体を購入する前に、経由地の規則も確認してください。店頭で色を試す場合は普段使っている色番号が目安になり、即時還付の対応は会計前に店員に確認できます。ダイソーの商品は訪問予定の店舗で在庫を確認しましょう。',
      'ランキング一覧だけでなく、上の特集ガイドでは韓国語ラベルの使用期限表記や主要成分の見分け方、空港液体ルールも詳しく解説しています。渡航前のリスト作成と現地での買い物比較にぜひお役立てください。',
    ],
  },
  'zh-CN': {
    heading: 'PickKR 每周韩妆榜单整理逻辑与三大购物渠道指南',
    paragraphs: [
      'PickKR 根据乐天免税店、谜尚与韩国大创商城的公开信息，分别发布各店的商品快照。乐天沿用美妆页面名次，谜尚和大创沿用目录或专题的商品顺序。您可查看各渠道收录时的品项与价格，公开资料没有提供跨渠道销量。',
      '预订免税套装前，先核对正装件数、总容量以及出发航班对应的提货柜台。若有转机，购买大容量液体前请核对中转机场规定。计划到品牌店试色时，可记下平时使用的色号作参考，并在结账前询问门店是否支持即时退税。大创网店的清单可用于筛选便携规格，去门店前仍应确认库存。',
      '将每周榜单与上方深度攻略结合参考，您可以在行前快速看懂韩文成分标签、机场液体规定与预算分配策略，避免在首尔街头盲目逛街或重复购买。',
    ],
  },
  'zh-TW': {
    heading: 'PickKR 每週韓妝榜單整理原則與三大通路採購攻略',
    paragraphs: [
      'PickKR 依樂天免稅店、MISSHA 與韓國大創商城的公開資訊，分別發布各店的商品快照。樂天採用美妝頁面名次，MISSHA 與大創採用目錄或專題的商品順序。您可比較各通路收錄當時的品項與價格，公開資料並未提供跨通路銷量。',
      '預訂免稅套組前，先確認正貨件數、總容量及出發航班對應的取貨櫃檯。若有轉機，購買大容量液體前請查詢轉機機場規定。計畫到品牌門市試色時，可記下平時使用的色號作為參考，結帳前也可詢問門市是否支援即時退稅。大創線上清單可用來篩選便攜規格，造訪門市前仍應確認庫存。',
      '搭配上方編輯精選指南中的韓文標籤閱讀教學、機場液體規範與首爾商圈對比，讓您在行前就能輕鬆規劃高效率又不易踩雷的韓國採買清單。',
    ],
  },
};

const GUIDES_INDEX_EDITORIAL: Record<PublicLocale, string> = {
  en: 'Our 21 in-depth shopping guides are organized around real Seoul travel itineraries—comparing USD duty-free skincare duo sets, instant tax-refund thresholds at brand flagships like MISSHA, Olive Young Big Sales, under-5,000 KRW DAISO Korea mini finds, Korean cosmetic label decoders, and seasonal barrier ingredients.',
  ja: '全21本のショッピングガイドでは、ロッテ免税店のUSD建て2本組セット比較、MISSHA路面店やオリーブヤングのパスポート即時免税ルール、ダイソー韓国の5,000ウォン以下プチプラ名品、日焼け止めや韓国語パッケージの読み方まで、訪韓旅行の動線に沿って詳しく解説しています。',
  'zh-CN': '本专栏收录 21 篇针对赴韩自由行整理的深度购物攻略，系统对比乐天免税店美元双支装、Olive Young 季度大促与品牌路面店即时退税、韩国大创平价好物，同时详解韩文化妆品到期标识、防晒及热门护肤成分差异。',
  'zh-TW': '本專欄收錄 21 篇專為訪韓自由行旅客編寫的深度採購指南，完整對比樂天免稅店美元雙入禮盒、Olive Young 大促與路面店護照即時退稅門檻、韓國大創均一價好物，並解析韓文效期標示、防曬挑選與修護成分差異。',
};

export function getChannelEditorial(channel: ChannelId): ChannelEditorial {
  return CHANNEL_EDITORIALS[channel];
}

export function getHomeEditorial(locale: PublicLocale): HomeEditorialCopy {
  return HOME_EDITORIALS[locale] ?? HOME_EDITORIALS.en;
}

export function getGuidesIndexEditorial(locale: PublicLocale): string {
  return GUIDES_INDEX_EDITORIAL[locale] ?? GUIDES_INDEX_EDITORIAL.en;
}
