import type { PublicLocale } from '@/lib/i18n/messages';
import { EXTRA_GUIDE_ARTICLES } from './guides-extra';
import {
  DAISO_BEAUTY_SOURCE,
  INCHEON_DUTY_FREE_SOURCE,
  KOREA_TAX_REFUND_SOURCE,
  LOTTE_DFS_BEAUTY_SOURCE,
  MISSHA_SKINCARE_SOURCE,
  type GuideSource,
} from './guide-sources';

export interface GuideComparisonTable {
  heading: Record<PublicLocale, string>;
  columns: Record<PublicLocale, string[]>;
  rows: Record<PublicLocale, string[][]>;
}

export interface GuideArticle {
  slug: string;
  publishedAt: string;
  updatedAt?: string;
  sources?: GuideSource[];
  category: string;
  readingMinutes: number;
  title: Record<PublicLocale, string>;
  summary: Record<PublicLocale, string>;
  keyTakeaways?: Record<PublicLocale, string[]>;
  comparisonTable?: GuideComparisonTable;
  sections: Record<
    PublicLocale,
    Array<{ heading: string; body: string }>
  >;
}

export function estimateReadingMinutes(article: GuideArticle): number {
  const chunks: string[] = [
    ...article.sections.en.flatMap((sec) => [sec.heading, sec.body]),
    ...(article.keyTakeaways?.en ?? []),
    ...(article.comparisonTable
      ? [
          article.comparisonTable.heading.en,
          ...article.comparisonTable.columns.en,
          ...article.comparisonTable.rows.en.flat(),
        ]
      : []),
  ];
  const wordCount = chunks.join(' ').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(wordCount / 180));
}

const BASE_GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: 'seoul-kbeauty-shopping-channels-compared',
    publishedAt: '2026-11-13',
    updatedAt: '2026-12-03',
    sources: [
      KOREA_TAX_REFUND_SOURCE,
      INCHEON_DUTY_FREE_SOURCE,
      LOTTE_DFS_BEAUTY_SOURCE,
      MISSHA_SKINCARE_SOURCE,
      DAISO_BEAUTY_SOURCE,
    ],
    category: 'Shopping Guide',
    readingMinutes: 7,
    title: {
      en: 'Where to Buy K-Beauty in Korea: Duty-Free vs. DAISO vs. Brand Stores',
      ja: '韓国コスメはどこで買うべき？免税店・ダイソー・ブランド公式店の違いを徹底解説',
      'zh-CN': '韩国买美妆去哪里？免税店、大创与品牌专卖店攻略对比',
      'zh-TW': '韓國買美妝去哪裡？免稅店、大創與品牌專賣店攻略比較',
    },
    summary: {
      en: 'A practical comparison of Korea’s top beauty shopping channels for tourists—covering tax-free perks, budget picks, and flagship exclusives.',
      ja: '訪韓旅行者向けに、韓国の主要コスメ購入ルート（免税店・ダイソー・MISSHA等）の価格帯とメリットを比較します。',
      'zh-CN': '为赴韩游客对比韩国三大热门美妆购买渠道：免税店奢华护肤、大创平价好物与品牌专卖店限定款。',
      'zh-TW': '為訪韓旅客比較韓國三大熱門美妝購買通路：免稅店專櫃護膚、大創平價好物與品牌專賣店限定款。',
    },
    keyTakeaways: {
      en: [
        'Use duty-free online pre-orders for heavy serum duos and barrier creams so you collect them airside after security instead of paying checked-baggage fees.',
        'Visit single-brand road shops like MISSHA to swatch BB cream or cushion shades in natural light and ask about instant passport tax refunds on 15,000+ KRW receipts.',
        'Save DAISO Korea flagship floors in Myeongdong or Hongdae for 1,000–5,000 KRW cleansing tools, spot patches, and carry-on-friendly trial pouches.',
        'Compare per-milliliter cost and full-size bottle counts before assuming a duty-free box always beats a 1+1 street-shop promotion.',
      ],
      ja: [
        '重い美容液デュオや大容量クリームは免税店オンラインで予約し、出国審査後の空港カウンター受取にして受託手荷物を軽く保つ。',
        '色合わせが必要なBBクリームやクッションファンデはMISSHAなどの路面店で自然光チェックし、会計前に即時還付の対象か確認する。',
        '1,000〜5,000ウォンの洗顔ツールやパッチ、使い切りパウチは明洞や弘大の大型ダイソーを午前中に回るのが効率的。',
        '免税セットと路面店1+1を比較する際は、サンプルを除いた現品の容量合計と本数で1ml単価を算出して判断する。',
      ],
      'zh-CN': [
        '玻璃瓶精华双支装与高单价面霜优先在免税店线上预订、机场隔离区提货，省下托运重量与防摔空间。',
        '需要现场试色的 BB 霜、气垫和唇釉安排在 MISSHA 等品牌专卖店选购，付款前确认是否支持护照即时退税。',
        '1,000–5,000 韩元的洁面海绵、痘痘贴与便携小样集中到明洞或弘大大型大创上午一次买齐。',
        '比价时务必先核对正装件数与总毫升数，避免只看折扣标语而忽略容量差异。',
      ],
      'zh-TW': [
        '玻璃瓶精華雙入組與高單價乳霜優先在免稅店線上預訂並於機場管制區領貨，大幅減輕託運重量。',
        '需要現場試色的 BB 霜、氣墊粉餅與唇彩留給 MISSHA 等品牌專賣店挑選，結帳前確認是否支援護照即時退稅。',
        '1,000～5,000 韓元的潔顏海綿、痘痘貼與隨身小安瓶集中在明洞或弘大大型大創上午時段一次購齊。',
        '跨通路比價時請先核對正貨件數與總容量，確認每毫升單價再決定於哪個通路下單。',
      ],
    },
    comparisonTable: {
      heading: {
        en: '4-Channel Comparison for Korea Visitors (incl. Olive Young)',
        ja: '訪韓旅行者向け 4大チャネル比較表（オリーブヤング参考含む）',
        'zh-CN': '赴韩美妆四大渠道对比表（含 Olive Young 参考）',
        'zh-TW': '訪韓美妝四大通路比較表（含 Olive Young 參考）',
      },
      columns: {
        en: ['Channel', 'Pricing & Currency', 'Tax Handling', 'Best Products', 'Luggage Impact'],
        ja: ['チャネル', '価格帯・通貨', '免税方法', '向いている商品', '荷物への影響'],
        'zh-CN': ['渠道', '常见价位与币种', '免税/退税方式', '最适合买什么', '行李影响'],
        'zh-TW': ['通路', '常見價位與幣別', '免稅／退稅方式', '最適合買什麼', '行李影響'],
      },
      rows: {
        en: [
          ['Lotte Duty Free', 'USD duty-free pricing', 'Tax-free at checkout', 'Duo serum sets, barrier creams, sheet mask packs', 'Collected airside (check transfer liquid rules)'],
          ['MISSHA Road Shop', '8,000–55,000 KRW', 'Ask store for immediate refund (15,000+ KRW) or voucher', 'BB Cream RX, Artemisia essence, Primestem100 cream, cushion refills', 'Must pack >100 mL liquids in checked bag'],
          ['DAISO Korea', '1,000–5,000 KRW fixed', 'Ask large tourist branches if tax refund applies', 'Cleansing sponges, silicone brushes, 15–30 mL pouches', 'Ultralight; dry tools fit cabin luggage'],
          ['Olive Young (Benchmark)', '12,000–48,000 KRW', 'Passport immediate refund (15,000+ KRW) at participating shops', 'Award serums, sheet mask 1+1 promos, barrier creams', 'Heavy bottles require checked luggage space'],
        ],
        ja: [
          ['ロッテ免税店', 'USD建て免税価格', '購入時点で免税価格', '2本セット美容液、保湿クリーム、大容量マスク', '出国後受取（乗り継ぎ時は液体規則を確認）'],
          ['MISSHA路面店', '8,000〜55,000ウォン', '対象店で即時還付（15,000ウォン〜）または還付書類', 'BBクリームRX、ヨモギエッセンス、プライムステム100', '100mL超の液体は受託手荷物へ'],
          ['ダイソー韓国', '1,000〜5,000ウォン均一', '大型観光店は還付対応可否を確認', '洗顔スポンジ、シリコンブラシ、少量パウチ', '軽量＆ドライツールは機内持ち込み可'],
          ['オリーブヤング（参考比較）', '12,000〜48,000ウォン', '対象店でパスポート即時還付（15,000ウォン〜）', '話題のアワード美容液、1+1パック、トレンド鎮静ケア', '大容量や瓶類は受託手荷物スペースが必要'],
        ],
        'zh-CN': [
          ['乐天免税店', '美元免税价', '结账时已含免税', '双支装精华、修护面霜、盒装面膜', '出境后提货（若有转机需核对液体规定）'],
          ['MISSHA 专卖店', '8,000–55,000 韩元', '参与门店支持即时退税（15,000 韩元起）或开退税单', '大红 BB 霜 RX、艾草精华、抗初老面霜、气垫', '超过 100mL 液体须放入托运行李'],
          ['韩国大创', '1,000–5,000 韩元均一价', '大型门店可向店员确认退税资格', '洁面海绵、硅胶刷、15–30mL 便携装', '重量极轻，干用工具可随身登机'],
          ['Olive Young（线下参考）', '12,000–48,000 韩元', '参与门店满 15,000 韩元可凭护照即时退税', '榜单新锐精华、1+1 促销面膜、企划礼盒', '大瓶液体较多时须注意托运重量'],
        ],
        'zh-TW': [
          ['樂天免稅店', '美元免稅價', '結帳時即為免稅價', '雙入組精華、修護乳霜、盒裝面膜', '出境後領貨（轉機旅客請先查液體規定）'],
          ['MISSHA 門市', '8,000–55,000 韓元', '合作門市支援即時退稅（滿 15,000 韓元）或退稅單', 'BB 霜 RX、艾草精華、抗初老乳霜、氣墊粉餅', '超過 100mL 液體須放入託運行李'],
          ['韓國大創', '1,000–5,000 韓元均一價', '大型觀光分店可先向店員確認退稅', '洗臉海綿、矽膠刷具、15–30mL 隨身包', '極輕巧，乾燥美妝工具可隨身登機'],
          ['Olive Young（門市參考）', '12,000–48,000 韓元', '合作門市單筆滿 15,000 韓元可憑護照即時退稅', '話題新品牌精華、1+1 促銷面膜、限定組合', '瓶裝保養品多時需留意託運空間與重量'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. Four Channels, Four Distinct Roles in Your Seoul Budget',
          body: 'First-time visitors to Seoul often assume one megastore covers every beauty need, yet experienced shoppers consistently split their budget across four complementary storefronts: Lotte Duty Free, Olive Young, brand flagships like MISSHA, and DAISO Korea. Each channel wins on a different combination of unit volume, shade testing, tax handling, and airline baggage impact. Lotte Duty Free leads on prestige skincare and derma barrier duos because online coupon stacks and tax-free USD pricing are paired with airside airport pickup. Olive Young excels at discovering indie Korean serums, Sun Care award winners, and rotating 1+1 planner sets. MISSHA road shops specialize in house staples spanning 8,000 to 55,000 KRW where staff help match undertones in natural store lighting. DAISO Korea dominates fixed-price 1,000 to 5,000 KRW beauty tools and single-use trial pouches without confusing discount math.',
        },
        {
          heading: '2. Lotte Duty Free vs. Olive Young: Per-Milliliter Math Before Checkout',
          body: 'Do not assume either channel is universally cheaper without calculating price per milliliter. On prestige brands such as Sulwhasoo, AESTURA, Torriden, and Kiehl’s, Lotte Duty Free online pre-orders frequently bundle two full-size 75 mL serums or two 80 mL barrier creams together, cutting unit cost well below standard Korean street retail—especially when layered with flight-linked coupons and payment discounts. Meanwhile, Olive Young runs aggressive monthly sales and seasonal Olive Young Awards sets that pair one full bottle with an extra refill, mini cleanser, or 10 sheet masks for the standard KRW shelf price. Before paying in store at Olive Young or Myeongdong street counters, pull up the Lotte Duty Free app to compare exact total milliliters of full-size product rather than counting free cardboard miniatures.',
        },
        {
          heading: '3. Single-Brand Flagships (MISSHA): Shade Matching and 8,000–55,000 KRW Classics',
          body: 'While multi-brand drugstores prioritize trendy indie labels, single-brand flagships such as MISSHA remain unbeatable when you want deep tester access, shade guidance, and signature fermented lines. Core items range roughly from 8,000 KRW eye-makeup staples and cleanser foams up to 55,000 KRW intensive Time Revolution Primestem100 lifting serums and Chogongjin creams. Visiting a Myeongdong or Hongdae flagship lets you swatch M Perfect Cover BB Cream RX shades #21 Light Beige and #23 Natural Beige along your jawline in daylight, verify whether Time Revolution Artemisia essence feels right for reactive skin, and ask staff about member-week 1+1 deals. On single receipts of 15,000 KRW to under 1,000,000 KRW, always confirm whether immediate passport tax deduction is active at that branch before tapping your card.',
        },
        {
          heading: '4. DAISO Korea Beauty Floor: Fixed 1,000–5,000 KRW Finds Without Promo Fatigue',
          body: 'DAISO Korea’s beauty aisles have evolved far beyond basic cotton buds. Today, multi-floor branches stock miniature collaborations from respected labs including VT Reedle Shot sachets, MEDIPEEL tightening packs, and rice or mint cleansing pouches priced cleanly at 1,000, 2,000, 3,000, or 5,000 KRW. This fixed pricing removes the mental arithmetic of coupon thresholds and makes DAISO ideal for two traveler jobs: stocking up on weightless dry tools (teardrop cleansing sponges, silicone mask brushes, hydrocolloid spot patches) that breeze through carry-on screening, and buying inexpensive 15–30 mL trial pouches to patch-test bold active ingredients at your Seoul hotel before committing to full-size bottles elsewhere.',
        },
        {
          heading: '5. Optimal 3-to-5 Day Seoul Shopping Order by Neighborhood',
          body: 'Scheduling your shopping in the right sequence prevents duplicate purchases and overweight suitcases. On Day 1 or Day 2 in Myeongdong or Seongsu, swatch cushions, lip tints, and BB creams in person at MISSHA and compare trending serums on Olive Young shelves without immediately buying heavy lotions you would have to lug upstairs. On Day 3 morning around 10:00 AM, visit the 12-story Myeongdong Station DAISO or Hongdae Entrance flagship while shelves are freshly restocked to gather under-5,000 KRW tools, patches, and trial pouches. Then, once your hotel packing space is clear on your penultimate evening, place your Lotte Duty Free online order before midnight—checking cutoff hours for your airline terminal—so heavy glass bottles wait for you airside after security.',
        },
        {
          heading: '6. Immediate Tax Refunds vs. Airport Duty-Free Pickup and STEB Bags',
          body: 'Understanding Korea’s two tax systems keeps your airport morning calm. Road shops such as MISSHA and participating Olive Young branches charge domestic VAT upfront and let eligible tourists holding a physical passport receive an immediate deduction when spending at least 15,000 KRW and under 1,000,000 KRW per transaction (within Korea’s 5,000,000 KRW per-stay limit), or receive a tax-free voucher processed at airport kiosks before baggage check if goods exceed 100 mL. Online duty-free purchases at Lotte Duty Free skip domestic VAT automatically and are handed over past security at Incheon Terminals 1 and 2 or Gimpo Airport. Keep receipts until boarding, arrive at least 20–30 minutes earlier if collecting large pickup orders, and note that travelers with an international layover outside Korea must keep duty-free liquids sealed inside an intact STEB tamper-evident security bag with the itemized receipt visible.',
        },
        {
          heading: '7. Final Pre-Checkout Verification Before Leaving Any Store',
          body: 'Run a quick four-point check at every counter before leaving the register. First, read date stamps on bottom crimps carefully: 까지 indicates the expiration date whereas 제조 marks only the manufacturing date. Second, open two-pack or refill boxes in front of the clerk whenever permitted, or confirm seals are intact so bonus cushion refills are not missing. Third, separate all creams, gel cleansers, mists, and essences exceeding 100 mL (3.4 oz) for your checked suitcase—even nearly empty bottles are judged by printed container capacity at airport X-ray checkpoints. Fourth, photograph your duty-free exchange vouchers and passport tax receipts so you never scramble in terminal lines during departure day.',
        },
        {
          heading: '8. Frequently Overlooked Cost Traps Across Seoul Beauty Stores',
          body: 'Watch out for three subtle traps that inflate tourist beauty bills unnecessarily. First, dynamic currency conversion at payment terminals often adds several percent above Korean won pricing—always choose to pay in KRW at Olive Young, MISSHA, and DAISO rather than your home currency on the PIN pad. Second, do not judge value solely by cardboard bundle boxes stamped with bold discount banners; check exact milliliter volumes because a smaller tourist edition can cost more per milliliter than a standard refill duo online. Third, remember that sheet-mask stacks and glass toner bottles add surprising weight fast: two 300 mL glass toners plus twenty hydrogel masks weigh over two kilograms, so reserve heavy water-based bottles for post-security duty-free pickup whenever your airline baggage allowance is tight.',
        },
      ],
      ja: [
        {
          heading: '1. 4チャネルの役割分担：1か所で買い切らないのが節約の鍵',
          body: '韓国旅行のコスメ買い出しは「ロッテ免税店」「オリーブヤング（参考比較）」「MISSHA直営路面店」「韓国ダイソー」の4つの強みを組み合わせるのが最も合理的です。ロッテ免税店はUSD建ての事前免税価格とオンラインクーポン、そして出国後の空港受取により重いガラス瓶や2本組セットのコスパと持ち帰りやすさで圧倒します。オリーブヤングはアワード受賞の新鋭美容液や1+1企画セットのチェックに最適で、路面店の即時還付も使いやすい存在です。MISSHA直営店は8,000〜55,000ウォンの幅広い価格帯で、自然光の下で色味を相談しながらBBクリームや高機能ラインを選べます。韓国ダイソーは1,000〜5,000ウォンの均一価格で美容ツールや小容量お試し品を手軽に揃えられます。',
        },
        {
          heading: '2. ロッテ免税店 vs オリーブヤング：購入前に1mL単価を比較する',
          body: '「常に免税店が最安」「オリーブヤングのセールが一番安い」と決めつけず、正味の容量合計（mLあたり単価）を比べるのがプロの買い方です。エストラ、ソルファス、キールズ、トリデンなどの定番保湿クリームや大容量美容液は、ロッテ免税店の2本組デュオに会員割引や決済クーポンを重ねると1本あたりの単価が大きく下がり、受託手荷物枠も消費しません。一方でオリーブヤングの大型セールやアワード企画では「本品＋リフィル」「本品1+1＋ミニクレンザー」のように現品換算で実質半額近くなるセットが出ます。店頭で迷ったらスマホで免税店アプリの最終決済額を開き、オマケのミニサイズではなく「本体とリフィルの総mL数」で割り戻して判断しましょう。',
        },
        {
          heading: '3. MISSHA路面店：8,000〜55,000ウォン帯の試色と定番名品',
          body: 'マルチブランド店とは異なり、ブランド直営店のMISSHAはライン全体のテスターが揃っているのが大きな魅力です。アイライナーや洗顔料などの8,000ウォン前後から、BBクリームRXやヨモギエッセンス（2万〜3万ウォン台）、さらにプライムステム100セラムや超拱辰シリーズの55,000ウォン帯まで一通り比較できます。特にMパーフェクトカバーBBクリームRXの21号・23号は手の甲ではなくフェイスラインに試し、数分後のトーン変化を確認するのが失敗しないコツです。1回の会計が15,000ウォン以上・100万ウォン未満であれば、パスポート原本の提示で店頭即時免税が受けられるかも会計前に必ず確認しましょう。',
        },
        {
          heading: '4. ダイソー韓国：割引計算不要の1,000〜5,000ウォン実験室',
          body: '韓国ダイソーのビューティーコーナーは、VTやメディピールなど有名メーカーのミニサイズやコラボ商品が1,000・2,000・3,000・5,000ウォンの4段階均一価格で並びます。複雑な割引条件を気にせずカゴに入れられるため、旅行中は2つの用途で活躍します。ひとつは涙型洗顔スポンジ、シリコンブラシ、ハイドロコロイドパッチなど液体規制を受けない軽量ツールのまとめ買い。もうひとつはPDRNやCICA、レチノールなどの話題成分を15〜30mLの使い切りパウチで先にホテルで試し、自分の肌に合うか確認してから免税店や路面店で本品を買う事前テストとしての活用です。',
        },
        {
          heading: '5. 3〜5日間のソウル旅行で失敗しない買い物スケジュール',
          body: '買い物の順番を工夫するだけで重複買いとスーツケースの重量オーバーを防げます。1〜2日目は明洞・聖水・弘大の散策がてら、MISSHAでベースメイクの色選びを行い、オリーブヤングで人気成分の質感を確認する「試着デー」にします。この時点では重い大容量化粧水は買い込まず、メモを取るだけに留めるのがコツです。3日目の午前10時台に明洞駅12階建てダイソーや弘大旗艦店へ立ち寄り、補充直後の棚からツール類と小容量パックを確保します。そして帰国前日の夜、スーツケースの空き容量を確認したうえでロッテ免税店オンラインの最終注文を確定すれば、重いボトルは空港の保安検査後カウンターでスムーズに受け取れます。',
        },
        {
          heading: '6. 即時還付と空港免税受取・乗り継ぎ時STEBバッグの注意点',
          body: '韓国の2種類の免税動線を整理しておきましょう。MISSHAや対象オリーブヤング店舗では1回の購入が15,000ウォン以上〜100万ウォン未満（滞在合計500万ウォン上限）でパスポート原本を提示すると、その場で税額が引かれる即時還付が受けられます。還付書類方式の店舗で買った100mL超のボトルは受託手荷物に入れる前に空港キオスクや税関手続きを確認してください。一方、ロッテ免税店オンライン品は仁川T1/T2または金浦空港の出国後に受取ります。直行便なら問題ありませんが、日本やアジアを経由して第三国へ乗り継ぐ場合は、免税店受取時に封入される不正開封防止バッグ（STEB）とレシートを最終到着地まで絶対に開封しないでください。',
        },
        {
          heading: '7. 会計前と帰国パッキング時の最終確認チェックリスト',
          body: 'どのチャネルで買う場合も、レジを離れる前に4点を必ずチェックしましょう。第1にボトル底やチューブ上部の日付表示で、「까지（使用期限）」と「제조（製造日）」を見間違えないこと。第2にセット箱やクッションファンデのリフィル同梱品に抜けや破損がないか確認し、レシートは帰国まで保管すること。第3に100mLを超える化粧水・乳液・クレンジングオイルは残量が少なくても容器容量基準で判定されるため、必ず受託手荷物側へ回すこと。第4に免税店の受取場所（第1・第2ターミナルや搭乗棟コンコース）と締切時間を出発前にスクリーンショットで控えておくと、当日の搭乗口移動に余裕が生まれます。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 四大渠道互补分工：行前先看懂各自优势',
          body: '在首尔采购韩妆时，最省钱、最省心的方案往往不是只逛一家店，而是把乐天免税店、Olive Young（线下参考）、MISSHA 品牌专卖店与韩国大创四大渠道按需求组合使用。乐天免税店胜在美元免税定价、叠加满减券以及机场隔离区提货不占行李重量，是高端抗老面霜和双支装精华的主场。Olive Young 适合第一时间体验新锐品牌和 1+1 促销企划礼盒。MISSHA 专卖店涵盖约 8,000 至 55,000 韩元丰富产品线，支持自然光试色并由店员协助匹配色号。韩国大创则以 1,000–5,000 韩元均一价提供极高性价比的美妆工具和便携试妆小样。',
        },
        {
          heading: '2. 乐天免税店 vs Olive Young：先算每毫升单价再下手',
          body: '购物时切忌只凭印象判断“哪家一定更便宜”，学会对比“正装总毫升数单价”才能避开营销陷阱。像雪花秀、AESTURA、Torriden 或科颜氏等单瓶容量大的面霜与精华，在乐天免税店线上预订双支礼盒并叠加支付立减后，折合每毫升单价往往显著低于市区原价。然而遇到 Olive Young 月度大促或年度获奖企划盒（如买一瓶正装送同款替换芯或一整套正比小样），换算后也可能媲美甚至优于免税单买价格。推荐在门店拿定主意前打开手机核对免税店实时到手价，按正装与替换芯真实总量做对比，不被赠品小样数量迷惑。',
        },
        {
          heading: '3. MISSHA 品牌门店：8,000–55,000 韩元经典系列与精准试色',
          body: '相较于综合集合店，单品牌旗舰店拥有最完整的试色与试香资源。MISSHA 门店货品跨度从 8,000 韩元平价眼线笔与洁面，到 20,000–35,000 韩元大红 BB 霜 RX、强化岛艾草精华，再到最高 55,000 韩元档的 Time Revolution Primestem100 紧致抗老与超拱辰高端系列一应俱全。到明洞或弘大门店选购底妆时，建议将 21 号浅米色与 23 号自然米色分别轻拍在下颌线边缘，观察几分钟氧化后的贴合度再决定。同时请留意门店会员日 1+1 活动，若单笔消费满 15,000 韩元且低于 1,000,000 韩元，记得出示护照原件询问店员是否支持现场即时退税。',
        },
        {
          heading: '4. 韩国大创美妆专区：零心算负担的 1,000–5,000 韩元宝库',
          body: '韩国大创美妆区早已不只是化妆棉和发圈，明洞 12 层及弘大旗舰店内陈列着 VT、MEDIPEEL 等正规大厂开发的轻装支线，按 1,000、2,000、3,000、5,000 韩元清晰分级定价。无需研究优惠券门槛，它主要承担两项实用任务：一是购买干用工具与轻巧护理品（水滴洁面海绵、硅胶面膜刷、隐形痘痘贴），完全不受登机液体限制；二是花 3,000 韩元购入 15–30mL 便携装 PDRN 或积雪草精华，在酒店先连续试用几天确认不致敏，再决定是否去免税店下单正装，大幅降低试错成本。',
        },
        {
          heading: '5. 3–5 天首尔行程最高效的采购时间线',
          body: '按科学顺序逛店能有效防止买重和行李箱爆仓。第 1 至第 2 天游览明洞、圣水或弘大时，集中完成试色和肤感体验——到 MISSHA 确认色号、在 Olive Young 试用新锐质地，但把单瓶 100mL 以上且分量沉重的正装先记入备忘录；第 3 天上午 10 点刚开门时直奔明洞站 12 层大创，一次性抢齐清晨补货好的平价工具和独立小样；到了返程前一晚核对行李箱剩余空间后，再在乐天免税店 App 截止时间前锁定重瓶玻璃精华和大容量套盒，离境安检后直接轻松提货上飞机。',
        },
        {
          heading: '6. 街头即时退税、机场提货与中转 STEB 密封袋规则',
          body: '理清两种免税路径能避免离境手忙脚乱：第一，在参与即买即退的 MISSHA 或 Olive Young 门店出示本人护照原件，单笔消费满 15,000 韩元且低于 1,000,000 韩元（在韩累计退税消费上限为 5,000,000 韩元），可直接扣除税款或领取退税单；若退税商品超过 100mL 需托运，请先看清机场自助机或海关核验窗口流程再办理行李托运。第二，乐天免税店线上下单商品于仁川 T1/T2 或金浦机场出境安检后领取，若你的返程包含境外中转联程航班，务必保持免税液体处于封好的 STEB 防拆安全袋内且小票清晰可见，中途转机安检切勿自行拆袋。',
        },
        {
          heading: '7. 付款前与打包前的四项收尾核查清单',
          body: '在离开任何门店或整理行李箱前，花一分钟确认以下四项细节：第一，看清瓶底或软管封尾日期字母，“까지”为有效期截止日期，“제조”仅为生产日期；第二，购买促销套盒或双支装时确认外盒密封完好，避免回家后发现少装替换芯；第三，所有单瓶标注容量大于 100mL 的爽肤水、卸妆油或面霜必须装入托运行李，即使瓶内仅剩少量液体仍按容器标称容积检查；第四，把免税店提货单号截图保存在手机相册，登机当日预留 20–30 分钟提前前往隔离区提货柜台排队领取。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 四大通路分工搭配：分流採購比單買一家更省錢',
          body: '規劃首爾美妝血拼行程時，熟門熟路的旅客通常會把樂天免稅店、Olive Young（門市參考）、MISSHA 品牌專賣店與韓國大創四個通路互補併用。樂天免稅店強在美元免稅定價、線上折價券加上機場管制區領貨不佔託運重量，最適合重瓶玻璃精華與雙入組乳霜。Olive Young 擅長即時反應韓國最新美妝話題榜與 1+1 企劃禮盒。MISSHA 直營門市涵蓋 8,000 至 55,000 韓元價位帶，方便現場試色並挑齊經典系列。韓國大創則以 1,000～5,000 韓元均一價守住平價美妝工具與隨身試用包市場。',
        },
        {
          heading: '2. 樂天免稅店 vs Olive Young：結帳前先換算每毫升單價',
          body: '千萬別憑感覺認定某個通路一定最便宜，拿出計算機算清楚「每毫升單價」才能買在最高點。面對雪花秀、AESTURA、Torriden 或契爾氏等單價較高的保濕乳霜與精華，樂天免稅店雙入旅用組搭配信用卡或會員折扣後，單位容量價格往往比街邊正價優惠許多，還能直接免去託運重量。相反地，Olive Young 逢大促檔期或年度獲獎限定盒常祭出 1+1 優惠或贈送完整補充蕊，實際總毫升數有時甚至更超值。在街邊專櫃準備結帳前，先打開手機查一次免稅店最終折扣價，以「正貨＋補充蕊總容量」公平比價最精準。',
        },
        {
          heading: '3. MISSHA 專賣門市：8,000–55,000 韓元線條試色與即時退稅',
          body: '比起綜合開架藥妝，品牌直營門市擁有最齊全的色號測試與質地體驗。MISSHA 門市價格從 8,000 韓元上下眼線筆與洗顏單品，橫跨 20,000～35,000 韓元的經典紅管 BB 霜 RX 與艾草精華，延伸至最高 55,000 韓元等級的 Primestem100 緊緻抗老精華與超拱辰修護乳霜。挑底妝時請將 #21 亮膚色與 #23 自然色輕拍在下顎與脖子交界處，待幾分鐘融合後觀察是否自然不暗沉。若單筆購物滿 15,000 韓元且未達 1,000,000 韓元，結帳前務必出示護照正本確認是否適用門市即時退稅折抵。',
        },
        {
          heading: '4. 韓國大創美妝專區：免動腦比價的 1,000–5,000 韓元尋寶地',
          body: '韓國大創美妝區以 1,000、2,000、3,000、5,000 韓元清晰分級標價，不必算滿額折扣就能輕鬆把 VT、MEDIPEEL 等韓國專業廠代工的輕巧合作款放進購物籃。在旅遊動線上，大創主要完成兩大任務：第一是大量採購不受 100mL 液體規定限制的乾燥好物（水滴洗臉海綿、矽膠敷膜刷、隱形痘痘貼）當伴手禮；第二是以 3,000 韓元入手 15～30mL 隨身包 PDRN 或積雪草精華，先在首爾飯店試用幾天確認肌膚穩定不泛紅，再決定是否買大瓶正貨回家，徹底告別盲買浪費。',
        },
        {
          heading: '5. 3～5 天首爾自由行最順手的分區採買節奏',
          body: '排對採買順序能讓行程更輕鬆又不怕行李箱爆炸。旅程第 1～2 天逛明洞、聖水洞或弘大時先鎖定「試色與體驗」：到 MISSHA 試底妝色號、在 Olive Young 感受精華與乳霜質地，先記下清單而不急著搬走所有大瓶保養品。第 3 天上午 10 點開門時段造訪明洞站 12 層大創旗艦店或弘大入口站分店，趁早把剛補貨的聯名安瓶與洗卸工具一次購齊。到了回國前一晚檢視行李箱餘裕後，趕在截止時間前完成樂天免稅店線上預訂，讓玻璃重罐留在出境管制區內直接領貨帶上飛機。',
        },
        {
          heading: '6. 門市即時退稅、機場提貨與轉機 STEB 保安袋注意要點',
          body: '出發返國前先弄懂兩套免稅規則能讓機場動線更從容：在有配合即時退稅的 MISSHA 或 Olive Young 門市，外國旅客持護照正本單筆消費滿 15,000 韓元且低於 1,000,000 韓元（入境期間累計免稅購物上限為 5,000,000 韓元）即可於櫃檯直接扣抵稅額；若為須機場領取退稅單的大瓶液體（>100mL），請先配合海關與退稅機台查驗再託運。線上預訂的樂天免稅品則於仁川第一、二航廈或金浦機場過安檢後櫃檯領取；若搭機途中須經由第三地轉機，免稅液體務必維持封裝於 STEB 透明防拆保安袋內並附收據正本，轉機途中絕不可拆封。',
        },
        {
          heading: '7. 離店前與回程打包的最後四道把關清單',
          body: '無論在哪個通路結帳，離開櫃檯前先花三十秒核對這四件事：第一，確認瓶身底部或軟管尾端的韓文字母，「까지」代表有效期限截止日，「제조」只是製造日期；第二，購買特惠組或氣墊組合時確認封膜完整且內附補充蕊無誤；第三，凡標示容量超過 100mL 的化妝水、卸妝油與凝膠務必放進託運行李，安檢儀器一律以瓶身標示滿容量判定而非剩餘量；第四，把免稅店取貨憑證與電子登機證截圖存在手機內，回程當天預留 20～30 分鐘提早到管制區櫃檯取貨即可優雅登機。',
        },
      ],
    },
  },
  {
    slug: 'daiso-korea-beauty-under-5-dollars',
    publishedAt: '2026-11-12',
    updatedAt: '2026-12-03',
    sources: [DAISO_BEAUTY_SOURCE, KOREA_TAX_REFUND_SOURCE],
    category: 'Product Review',
    readingMinutes: 7,
    title: {
      en: 'DAISO Korea Beauty Must-Buys Under $5: Why Travelers Love Them',
      ja: '韓国ダイソーで買うべき500円以下のプチプラ美容アイテム特集',
      'zh-CN': '韩国大创 5000 韩元以下必买美妆清单：游客疯抢的原因',
      'zh-TW': '韓國大創 5,000 韓元以下必買美妝清單：旅客掃貨原因解析',
    },
    summary: {
      en: 'Why DAISO Korea’s 1,000–5,000 KRW skincare tools, cleansing sponges, and brand-collab ampoules dominate tourist shopping lists.',
      ja: '韓国ダイソーの1,000〜5,000ウォン化粧品・美容ツールが観光客に支持される理由と人気アイテムの選び方を紹介します。',
      'zh-CN': '解析韩国大创 1000~5000 韩元平价护肤工具与联名安瓶为何成为游客必逛清单。',
      'zh-TW': '解析韓國大創 1,000～5,000 韓元平價護膚工具與聯名安瓶為何成為旅客必逛首選。',
    },
    keyTakeaways: {
      en: [
        'Stick to multi-floor flagship branches such as the 12-story Myeongdong Station store or Hongdae Entrance store before noon for full beauty restocks.',
        'Target 1,000–2,000 KRW teardrop sponges, suction silicone brushes, and hydrocolloid spot patches for ultralight, liquid-free souvenirs.',
        'Use 3,000–5,000 KRW single-dose ampoule sachets and stick balms to patch-test trending actives like PDRN or Cica during your hotel stay.',
        'Check packaging for 클렌징 퍼프 (cleansing puff) vs. dry foundation puffs so you pick the right sponge texture for your routine.',
      ],
      ja: [
        '明洞駅12階建て店や弘大入口駅店など美容専用フロアを持つ大型旗艦店を午前中に回ると人気コラボ品の在庫が見つかりやすい。',
        '1,000〜2,000ウォンの涙型スポンジ、吸盤シリコンブラシ、ニキビパッチは液体制限にかからずばらまき土産に最適。',
        '3,000〜5,000ウォンの個包装アンプルやスティックバームを使えば、PDRNやCICAなどの話題成分を現地で気軽に試せる。',
        '洗顔スポンジはメイクパフと紛らわしいため「클렌징 퍼프」の表記を確認してから購入する。',
      ],
      'zh-CN': [
        '优先前往明洞站 12 层旗舰店或弘大入口站店等大型门店，并在上午刚开门时段挑选最易买齐补货款。',
        '1,000–2,000 韩元水滴洁面扑、吸盘硅胶刷和痘痘贴不受 100mL 液体限制，重量轻最适合带走。',
        '利用 3,000–5,000 韩元的独立装安瓶和保湿棒，先在酒店试用 PDRN 或积雪草成分耐受度再决定是否囤正装。',
        '购买洗脸海绵时注意包装上的“클렌징 퍼프（洁面扑）”字样，避免和干用底妆粉扑拿混。',
      ],
      'zh-TW': [
        '優先造訪明洞站 12 層旗艦店或弘大入口站店等大型分店，並於上午開門時段挑選最容易買齊熱門品項。',
        '1,000～2,000 韓元水滴洗臉海綿、吸盤矽膠刷與痘痘貼不受 100mL 液體規定限制，輕巧好分送。',
        '先以 3,000～5,000 韓元的隨身包安瓶或保濕棒在飯店測試 PDRN 與積雪草膚感，再決定是否購入大瓶正貨。',
        '挑選潔顏海綿時認明韓文「클렌징 퍼프（潔顏粉撲）」，以免與乾用底妝粉撲混淆。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'DAISO Korea Beauty Price Tiers at a Glance',
        ja: '韓国ダイソー 価格帯別おすすめカテゴリー',
        'zh-CN': '韩国大创美妆按价位选购对照表',
        'zh-TW': '韓國大創美妝依價位選購對照表',
      },
      columns: {
        en: ['Price Tier', 'Popular Items', 'Typical Size / Format', 'Carry-On Friendly?'],
        ja: ['価格帯', '代表的な人気アイテム', '容量・形状の目安', '機内持ち込み'],
        'zh-CN': ['价位档', '热门单品代表', '常见规格形式', '能否随身登机'],
        'zh-TW': ['價位帶', '熱門單品代表', '常見規格型態', '能否隨身登機'],
      },
      rows: {
        en: [
          ['1,000 KRW', 'Teardrop cleansing sponges, hydrocolloid spot patches, zip gift pouches', '2–4 sponges or 1 patch sheet', 'Yes (dry tools / patches)'],
          ['2,000 KRW', 'Suction silicone pore brushes, dual mask spatulas, cotton pad packs', 'Single reusable tool', 'Yes (non-liquid tools)'],
          ['3,000 KRW', 'Brand-collab Cica / PDRN ampoule sachets, rice pack cleanser pouches', '6 x 2 mL to 4 g x 6 sachets', 'Yes (fits 1 L liquid bag)'],
          ['5,000 KRW', '200 mL glow toners, multi-balm sticks, soothing gel creams', 'Stick balm or 100+ mL bottle', 'Balms yes; >100 mL bottles checked'],
        ],
        ja: [
          ['1,000ウォン', '涙型洗顔スポンジ、ニキビパッチ、小分けギフト袋', 'スポンジ2〜4個、パッチ1袋', '可（非液体ツール）'],
          ['2,000ウォン', '吸盤付きシリコン洗顔ブラシ、マスクスパチュラ', '繰り返し使える本体1点', '可（非液体ツール）'],
          ['3,000ウォン', 'コラボCICA・PDRNパウチ、お米パッククレンザー小袋', '2mL×6包、4g×6包など', '可（1L透明袋に収納可）'],
          ['5,000ウォン', '200mLグロウ化粧水、マルチバームスティック、クリーム', 'スティックまたは100mL超ボトル', 'スティックは可／100mL超は預け入れ'],
        ],
        'zh-CN': [
          ['1,000 韩元', '水滴洁面海绵、隐形痘痘贴、伴手礼分装袋', '2–4 个装海绵或 1 袋痘痘贴', '可（非液体）'],
          ['2,000 韩元', '吸盘硅胶洗脸刷、硅胶面膜刷、盒装化妆棉', '单个耐用清洁工具', '可（非液体）'],
          ['3,000 韩元', '联名积雪草/PDRN 便携袋装精华、米萃泥膜洁面包', '2mL×6 支或 4g×6 袋', '可（可装入 1L 透明液体袋）'],
          ['5,000 韩元', '200mL 光彩爽肤水、多效保湿棒、舒缓面霜', '固体保湿棒或 100mL 以上大瓶', '固体棒可；>100mL 需托运'],
        ],
        'zh-TW': [
          ['1,000 韓元', '水滴洗臉海綿、隱形痘痘貼、禮物分裝夾鏈袋', '2～4 入海綿或 1 包痘痘貼', '可（非液體）'],
          ['2,000 韓元', '吸盤矽膠潔顏刷、矽膠敷膜刮棒、化妝棉組', '單支可重複清洗工具', '可（非液體）'],
          ['3,000 韓元', '聯名積雪草/PDRN 隨身包精華、米萃泥膜潔顏袋', '2mL×6 入或 4g×6 包', '可（可收入 1L 透明液體袋）'],
          ['5,000 韓元', '200mL 光澤化妝水、隨身保濕棒、舒緩凝霜', '固體保濕棒或 100mL 以上瓶裝', '固體棒可；>100mL 須託運'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. Small-Batch Packaging Built for Modern Carry-On Travel',
          body: 'Unlike heavy glass dropper bottles sold at luxury department stores, DAISO Korea stocks compact 10 mL to 30 mL pouches, twist-up multi-balm sticks, and sealed single-use ampoule capsules engineered to fit comfortably inside an airport 1-liter transparent zip bag. Travelers flying low-cost carriers with carry-on luggage only can run a complete multi-step Korean skincare routine in their Seoul hotel room without paying checked-baggage surcharges. Even if you already checked a large suitcase for duty-free haul items, DAISO minis let you patch-test potent actives—such as micro-spicule Reedle Shot, niacinamide, PDRN, or high-concentration Cica—for 3,000 KRW over three nights before spending 40,000 KRW on a full bottle elsewhere.',
        },
        {
          heading: '2. 1,000–2,000 KRW Essentials: Sponges, Silicone Tools, and Spot Patches',
          body: 'Begin in the beauty tools corridor, where DAISO routinely outperforms specialty drugstores on unit value. Look for 1,000 KRW teardrop cellulose cleansing sponges, ultra-thin waterproof hydrocolloid pimple patches (often 36 to 48 dots per sheet), and mesh foaming nets that turn any travel cleanser into dense cushion foam. Check the Hangul package wording carefully: 클렌징 퍼프 marks a washable cleansing sponge meant for rinsing mud masks and oil cleansers, whereas dry makeup puffs target foundation tapping. Move one rack over for 2,000 KRW suction-cup silicone pore scrubbers and dual-ended cream spatulas that rinse clean in seconds, weigh almost nothing, and sail through airport X-ray screening as non-liquid dry accessories.',
        },
        {
          heading: '3. 3,000–5,000 KRW Lab Collaborations: Reedle Shot, PDRN, and Rice Cleansers',
          body: 'What truly pushed DAISO Korea onto international beauty rankings is its expanding lineup of brand collaborations priced strictly at 3,000 or 5,000 KRW. Dedicated end-cap displays showcase scaled-down skincare co-developed with labs behind VT Cosmetics, MEDIPEEL, Mamonde, and TonyMoly. Bestsellers rotate weekly: 6-pouch strips of Cica or micro-needling ampoules (2 mL each), 4 g single-dose rice or mint mud pack cleansers that slip flat into cosmetic organizers, 5,000 KRW glow toners in lightweight plastic flasks, and peptide moisture balm sticks for mid-flight cheek touch-ups. Because restocks vanish quickly in central neighborhoods, pick up promising boxes as soon as you spot them.',
        },
        {
          heading: '4. Flagship Branches With Complete Beauty Floors and Best Morning Hours',
          body: 'Not every neighborhood DAISO carries viral K-Beauty collaborations; compact subway-concourse outlets frequently stock only cotton pads, mirrors, and hair ties. To browse the full beauty assortment, prioritize multi-story flagship branches: the 12-story Myeongdong Station branch (where an entire upper floor organizes collaborations by brand and concern), the multi-floor Hongdae Entrance Station #2 flagship, or the large Gangnam Station store. Visiting between 10:00 and 11:30 AM right after morning shelf replenishment gives you the best shot at sold-out Reedle Shot pouches and mint cleansers before tour buses arrive, and self-checkout kiosks accept international credit cards and mobile wallets cleanly.',
        },
        {
          heading: '5. How Established Korean OEM Labs Hit the 5,000 KRW Ceiling Safely',
          body: 'Many first-time visitors wonder how recognized K-Beauty brands sell active serums for three dollars without cutting safety corners. Rather than shrinking formula quality, brands eliminate outer laminated gift boxes, frosted glass jars, magnetic caps, and department-store counter commissions, while sizing formulas cleanly to 15–30 mL travel tubes or foil packs manufactured by established Korean OEM facilities under domestic cosmetic labeling laws. Several smash-hit DAISO trials—including rice pack cleansers and PDRN glow essences—actually build consumer word-of-mouth first before graduating into full-size drugstore editions, making DAISO an inexpensive barometer for what Seoul locals are actually repurchasing.',
        },
        {
          heading: '6. Hangul Labels, Expiry Stamps, and Branch-Level Tax Refunds',
          body: 'Even at 3,000 KRW per box, checking two label details protects your routine and budget. First, inspect the crimped pouch edge or tube seam for dates: 까지 indicates the use-by expiration deadline, whereas 제조 prints the manufacturing date. Second, remember that tax-refund participation varies by individual DAISO branch size and location; do not assume every corner store handles tourist VAT refunds automatically. At major tourist flagships such as Myeongdong Station, keep your items over 15,000 KRW in one receipt, carry your physical passport, and ask the staffed counter before scanning at self-checkout whether passport immediate deduction or tax-refund slip issuance is supported for beauty purchases.',
        },
        {
          heading: '7. Complete 30,000 KRW (~$22) Carry-On & Coworker Souvenir Basket Blueprint',
          body: 'With a strict 30,000 KRW budget, you can pack over a dozen practical items that double as personal travel staples and easy-to-distribute gifts: two packs of thin hydrocolloid pimple patches (2,000 KRW), two teardrop cleansing puff packs (2,000 KRW), one suction silicone pore brush (2,000 KRW), three multi-pouch packs of rice or mint pack cleanser (9,000 KRW), two boxes of Cica or PDRN mini ampoule sachets (6,000 KRW), one hyaluronic glow stick or multi-balm (5,000 KRW), and one soothing hydrogel eye-patch pack (3,000 KRW)—leaving 1,000 KRW for zip-lock organza gift pouches from the stationery aisle so every coworker bundle looks tidy and never leaks inside a suitcase.',
        },
        {
          heading: '8. Packing Rules and Texture Checks Before Departure Day',
          body: 'Before sealing your luggage on your last night in Seoul, sort DAISO beauty finds into three practical pouches so nothing gets confiscated at airport security screening. Put solid cleansing brushes, cellulose sponges, dry puffs, foil pimple patches, and wax-like multi-balm sticks directly inside your backpack or overhead carry-on tote, since solid accessories do not count against your liquid quota. Group 2 mL ampoule sachets and 4 g cleanser packets cleanly inside one clear 1-liter zip bag alongside lip balm if you plan to fly carry-on only without a checked suitcase. Finally, any 200 mL brightening toner bottle, soothing gel jar, or aerosol mist marked above 100 mL must move straight into a sealed zip pouch inside your checked bag—cushioning plastic caps with rolled socks prevents pressure changes at cruising altitude from nudging flip-tops open mid-flight. Before buying multiples, open one single-dose pouch at your hotel to test fragrance level and tingling sensation, especially for spicule-infused boosters that can feel prickly on sensitive cheeks.',
        },
        {
          heading: '9. Matching DAISO Picks to Skin Types and Age Groups',
          body: 'If you are assembling thank-you sets for friends or family with unfamiliar skin types, prioritize fragrance-free hydrocolloid patches, soft cellulose cleansing puffs, soothing madecassoside sheet masks, and non-sticky lip treatments rather than high-strength exfoliating acids or retinol serums. Teenagers and oily skin travelers typically appreciate tea-tree spot patches and oil-blotting mineral powders, whereas frequent flyers love hydrating collagen sleeping capsules and peptide balm sticks that stay spill-free inside office desk drawers all winter long.',
        },
      ],
      ja: [
        {
          heading: '1. 機内持ち込みや弾丸旅に合う10〜30mL設計と試用コストの低さ',
          body: '韓国ダイソーのコスメは10〜30mLの少量パウチ、繰り出し式スティックバーム、1回分カプセルが中心で、空港の1L透明ジッパー袋にすっきり収まるのが魅力です。受託手荷物のないLCC弾丸旅行でも、滞在中のホテルケアに話題成分を取り入れられます。また免税店で4万ウォン以上の現品を買う前に、3,000ウォンの小袋でPDRNやCICA、針美容液（リードルショット）を3日間肌テストできるため、敏感肌の方でも失敗や無駄遣いを大きく減らせます。',
        },
        {
          heading: '2. 1,000〜2,000ウォン帯：スポンジ・シリコンツール・スポットパッチ',
          body: 'まず押さえたいのが1,000〜2,000ウォン台の美容ツール棚です。涙型クレンジングスポンジ（1,000ウォン）、極薄ハイドロコロイド製のニキビパッチ、泡立てネットなどは液体制限に一切引っかからず、持ち帰り重量もほとんどゼロです。購入時は「클렌징 퍼프（洗顔スポンジ）」とファンデーション用ドライパフを取り違えないようパッケージ表示を確認しましょう。吸盤付きシリコン洗顔ブラシや両面マスクスパチュラ（各2,000ウォン）は清潔に洗って繰り返し使え、実用的なばらまき土産にも好評です。',
        },
        {
          heading: '3. 3,000〜5,000ウォン帯：人気メーカーコラボのPDRN・CICA・お米洗顔',
          body: '世界的な注目を集めている最大の理由は、VTやメディピール、マモンド、トニーモリーなど有名ラボと組んだ3,000・5,000ウォンの高機能コラボ群です。1回2mL×6包のアンプルパウチ、4g小分けのお米・ミントパッククレンザー、5,000ウォンの軽量プラスチック化粧水、ペプチドマルチバームスティックなどが定番人気です。中心部の店舗では午後に欠品しやすいため、見つけたタイミングでカゴを確保しておくのが鉄則です。',
        },
        {
          heading: '4. 品揃え豊富な大型旗艦店と在庫が揃う午前中の回り方',
          body: '駅構内の小型店では綿棒とコットン程度しか置いていないことも多いため、明洞駅12階建て店（ワンフロア丸ごとビューティーコーナー）、弘大入口駅2号店、江南駅大型店などの旗艦店を狙いましょう。補充直後の午前10時〜11時30分に来店すると、話題のコラボ新作や人気パウチの在庫が最も充実しています。大型店には多言語POPが掲示されているほか、海外クレジットカード対応のセルフレジも整っており会計もスムーズです。',
        },
        {
          heading: '5. 有名韓国ブランド商品が5,000ウォン以下に収まる仕組み',
          body: '「なぜ有名メーカーの処方が300円前後で買えるのか」という疑問に対しては、流通と包材の合理化が答えになります。百貨店並みの厚手化粧箱や重いガラス瓶、カウンター接客コストを省き、内容を15〜30mLのトラベル規格に絞ることで価格を5,000ウォン以内に抑えています。処方自体は韓国の化粧品規定に則った正規OEM工場で生産されており、ダイソーで大ヒットしてから大容量の本品ラインへ昇格する製品も少なくありません。',
        },
        {
          heading: '6. 韓国語の日付ラベル見分け方と店舗別免税の確認ルール',
          body: '3,000ウォンのプチプラ品でも購入前に2点を確認しましょう。第1にパウチ端やチューブ上部にある「까지（使用期限）」と「제조（製造日）」の違いです。第2に免税（Tax Refund）対応は店舗の規模・立地によって異なり、すべてのダイソーで自動適用されるわけではありません。明洞駅店など大型観光支店で1会計15,000ウォン以上まとめ買いする際は、セルフレジを通す前に有人カウンターでパスポート提示による還付可否を確認してください。',
        },
        {
          heading: '7. 30,000ウォン以内で組めるばらまき＆機内持ち込みバスケット例',
          body: '予算30,000ウォン（約3,000円前後）で10点以上の充実セットが作れます。極薄ニキビパッチ2袋（2,000ウォン）、涙型洗顔パフ2袋（2,000ウォン）、吸盤シリコン洗顔ブラシ1個（2,000ウォン）、お米・ミントパッククレンザー小袋セット3点（9,000ウォン）、CICA・PDRNミニ美容液2箱（6,000ウォン）、マルチバームスティック（5,000ウォン）、ハイドロゲルアイパッチ1袋（3,000ウォン）、仕上げに文具売場の小分けジップ袋（1,000ウォン）を足せば液漏れしない清潔なお土産セットが完成します。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 贴合随身登机需求的 10–30mL 小规格与零负担试新',
          body: '不同于专柜沉重的玻璃滴管瓶，韩国大创主打 10–30mL 独立铝箔袋、旋转保湿棒与单次浓缩胶囊，能够轻松装进机场 1 升透明液体自封袋。哪怕乘坐廉价航空只带随身行李箱，也能在首尔酒店里享受完整的多步韩系护肤。即使你已经买了托运行李额用于免税店囤货，也可以先花 3,000 韩元买一板微针精华、烟酰胺或 PDRN 小样连续试用三天，确认肌肤不过敏、肤感喜欢再去买 4 万韩元以上正装，大幅降低试错浪费。',
        },
        {
          heading: '2. 1,000–2,000 韩元必扫工具区：洁面扑、硅胶刷与痘痘贴',
          body: '进店后推荐第一时间直奔美妆工具通道，这里的性价比普遍高于街边药妆店。1,000 韩元水滴洁面海绵、36–48 贴装的超薄隐形水胶体痘痘贴以及起泡网，全部属于非液体干用好物，既不占重量也不受机场安检限制。挑选洗脸海绵时注意看清包装韩文“클렌징 퍼프（洁面扑）”，免得与干用底妆粉扑拿混。一旁的 2,000 韩元吸盘硅胶洗鼻刷和双头面膜刮棒清洗方便、耐用度高，非常适合当成轻巧伴手礼。',
        },
        {
          heading: '3. 3,000–5,000 韩元大厂联名档：微针、PDRN 与米萃洁面',
          body: '真正让韩国大创出圈的，是严格定价在 3,000 与 5,000 韩元两档的品牌合作支线。货架端头集中展示着 VT、MEDIPEEL、Mamonde 副线与 TonyMoly 等实验室推出的轻量装产品：2mL×6 支积雪草或微针安瓶条、便于扁平收纳的 4g×6 袋大米/薄荷泥膜洁面乳、5,000 韩元轻质塑料瓶装光彩爽肤水以及便携肽类保湿棒。因为热门单品经常在傍晚售罄，看见架上有充足库存时建议果断先拿进购物篮。',
        },
        {
          heading: '4. 货品最齐的大型旗舰店与上午黄金补货时段',
          body: '地铁通道或社区小型大创通常只卖化妆棉和皮筋，很难找齐网红联名护肤品。请优先锁定多楼层旗舰门店：明洞站 12 层大创（设有一整层系统分区的美妆天地）、弘大入口站 2 号大型门店或江南站旗舰店。上午 10:00–11:30 刚完成早间上架时货品最齐，避开下午旅游团高峰也更好拍照对照。旗舰店内多配有中英文热销标识，自助结账机器亦支持外币信用卡与常见电子支付。',
        },
        {
          heading: '5. 正规韩国品牌联名为何能稳稳压在 5,000 韩元以下',
          body: '很多初次逛大创的游客担心便宜没好货，其实秘密在于包装与渠道减法：品牌省去厚重烫金纸盒、昂贵磨砂玻璃瓶和商场专柜高额抽成，只保留正规韩国代工厂按安全规范生产的 15–30mL 精简实用配方，让消费者花极低门槛就能体验前沿活性成分。事实上，不少大创爆款米萃洁面和胶原安瓶在口碑发酵后，还会进一步由原品牌推出常规大容量零售版，堪称韩国街头审美与配方潮流的风向标。',
        },
        {
          heading: '6. 看懂韩文有效期标识与不同分店的退税政策差异',
          body: '哪怕单价只需 3,000 韩元，付款前仍有两件事值得多看一眼：第一，捏起小袋封边或管尾看清日期汉字前缀对应的韩文，“까지”代表到期截止日，“제조”只是出厂日期；第二，并非每一家大创分店都自动支持外籍游客退税。在明洞站等大型观光旗舰店若同一张小票购买满 15,000 韩元美妆，使用自助结账前建议先携带护照原件向人工服务台确认该门店是否支持即时退税或开立退税单。',
        },
        {
          heading: '7. 30,000 韩元以内搞定个人护理与同事伴手礼的购物清单',
          body: '控制在 30,000 韩元（约合人民币百余元）预算内，可以轻松配出十多件高实用度组合：隐形痘痘贴 2 包（2,000 韩元）、水滴洁面海绵 2 袋（2,000 韩元）、吸盘硅胶洗脸刷 1 个（2,000 韩元）、大米或薄荷泥膜洁面便携袋装 3 组（9,000 韩元）、积雪草与 PDRN 迷你安瓶条 2 盒（6,000 韩元）、多效保湿棒 1 支（5,000 韩元）、水凝胶眼膜 1 袋（3,000 韩元），再加文具区 1,000 韩元分装礼品自封袋，回酒店一分装就能体面送人又完全不漏液。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 專為隨身登機與短天數旅程設計的 10–30mL 輕量哲學',
          body: '有別於百貨專櫃沉重的玻璃滴管瓶，韓國大創主打 10～30mL 鋁箔隨身袋、旋轉固體保濕棒與單次膠囊包裝，能輕鬆通過機場 1 公升透明液體袋安檢。就算只買廉航手提行李額度快閃首爾，也能在飯店裡享受多步驟韓系保養。即使有購買託運行李，大創 3,000 韓元的迷你合作款也能讓你先連續三天實測 PDRN、微針或高濃度積雪草是否適合膚況，確認不泛紅敏感再入手高單價正貨，大幅減少買錯閒置的浪費。',
        },
        {
          heading: '2. 1,000–2,000 韓元必逛工具區：潔顏粉撲、矽膠刷與痘痘貼',
          body: '走進美妝樓層建議先拿工具類單品，CP 值遠勝一般開架通路。1,000 韓元水滴潔顏海綿、單片含數十貼的超薄隱形水膠體痘痘貼與起泡網，全屬無液體限制配件，拿再多也不擔心安檢超標。選購海綿時記得看準韓文「클렌징 퍼프（潔顏粉撲）」，以免誤拿成乾用底妝海綿。旁邊 2,000 韓元吸盤式矽膠洗臉刷與雙頭敷膜刮棒沖洗方便又耐用，非常適合當成體面又不佔行李空間的辦公室小禮。',
        },
        {
          heading: '3. 3,000–5,000 韓元大廠聯名強檔：微針、PDRN 與米萃潔顏',
          body: '讓韓國大創紅遍社群的關鍵，是嚴格落在 3,000 與 5,000 韓元價位的各大美妝實驗室聯名系列。陳列端架上常駐 VT、MEDIPEEL、Mamonde 副線與 TONYMOLY 合作款：2mL×6 入的積雪草或微針安瓶條、好塞進行李縫隙的 4g×6 包大米與薄荷泥膜潔顏袋、5,000 韓元輕量塑膠瓶裝光澤化妝水以及胜肽保濕棒。市中心熱區分店到了下午常會被掃空，只要架上補滿就建議先放入購物籃。',
        },
        {
          heading: '4. 貨色最齊全的旗艦門市與早鳥補貨黃金時段',
          body: '車站閘口附近的小型大創多半只賣棉花棒和化妝棉，想買齊聯名保養一定要前往多層樓旗艦店：首推明洞站 12 層大創（擁有整層分類清晰的美妝樓層）、弘大入口站 2 號大型門市與江南站旗艦店。建議在上午 10:00～11:30 剛補完貨的時段入店，趁觀光團大批湧入前慢慢挑選。旗艦店內常見中英文熱銷標示，自助結帳機台亦普遍支援國際信用卡與電子支付，流程相當流暢。',
        },
        {
          heading: '5. 為何正規韓國 OEM 大廠合作系列能壓在 5,000 韓元內',
          body: '許多首次造訪的旅客會好奇平價聯名款的品質控管。其實核心秘密在於省下豪華外紙盒、厚玻璃罐與百貨專櫃抽成，將規格調整為精實的 15～30mL 旅用包裝，成分配方仍由韓國合法美妝 OEM 大廠依國家標準生產製造。許多在大創引爆搶購潮的米萃潔顏泥膜與 PDRN 精華，甚至會靠著真實回購口碑進一步成為品牌主力常態大瓶裝，可說是首爾最新流行成分的平價前哨站。',
        },
        {
          heading: '6. 看懂韓文效期印刷與各分店退稅服務差異',
          body: '就算銅板價入手，結帳前仍有兩項細節不可少：第一，檢查小袋封口或軟管尾端印字，「까지」代表有效期限截止日，「제조」只是製造日期；第二，旅遊退稅並不是所有大創分店皆全面支援。若在明洞站等大型觀光門市單筆買滿 15,000 韓元美妝，使用自助結帳前請先帶著護照正本向服務櫃檯確認該分店是否適用即時退稅或退稅單據開立。',
        },
        {
          heading: '7. 30,000 韓元以內組完個人保養與伴手禮的超值採購藍圖',
          body: '控制在 30,000 韓元預算內，就能一次帶回超過十件實用好物：超薄痘痘貼 2 包（2,000 韓元）、水滴潔顏海綿 2 袋（2,000 韓元）、吸盤矽膠洗臉刷 1 支（2,000 韓元）、大米與薄荷泥膜潔顏隨身組 3 袋（9,000 韓元）、積雪草與 PDRN 迷你安瓶盒各一（6,000 韓元）、胜肽多效保濕棒 1 支（5,000 韓元）、水凝膠眼膜 1 包（3,000 韓元），加上文具區 1,000 韓元禮物夾鏈袋，回飯店立刻輕鬆分裝且全無漏液煩惱。',
        },
      ],
    },
  },
  {
    slug: 'kbeauty-skincare-ingredients-guide',
    publishedAt: '2026-11-10',
    updatedAt: '2026-11-30',
    sources: [LOTTE_DFS_BEAUTY_SOURCE, MISSHA_SKINCARE_SOURCE],
    category: 'Ingredient Guide',
    readingMinutes: 4,
    title: {
      en: 'Korean Skincare Ingredients Explained: Cica, Mugwort & Low-Molecular Hyaluronic Acid',
      ja: '韓国コスメ成分ガイド：シカ（CICA）・ヨモギ・低分子ヒアルロン酸の選び方',
      'zh-CN': '韩系护肤核心成分全解析：积雪草、艾草与低分子玻尿酸',
      'zh-TW': '韓系護膚核心成分全解析：積雪草、艾草與低分子玻尿酸',
    },
    summary: {
      en: 'Decode Korean product labels quickly so you can pick the right serum or cream for sensitive, dry, or combination skin.',
      ja: '韓国語のパッケージでも迷わない！肌タイプ別に注目すべき3大成分の特徴を分かりやすく解説します。',
      'zh-CN': '看懂韩文包装上的热门成分，根据敏感肌、干皮或混油皮快速选对精华与面霜。',
      'zh-TW': '看懂韓文包裝上的熱門成分，依照敏感肌、乾肌或混合肌快速選對精華與乳霜。',
    },
    keyTakeaways: {
      en: [
        'Look for 병풀추출물 (Centella), 마데카소사이드 (Madecassoside), or 쑥 (Mugwort) when calming travel redness or post-flight irritation.',
        'Pair 저분자 히알루론산 (low-molecular hyaluronic acid) with 세라마이드 (ceramides) and 판테놀 (panthenol) to lock moisture in dry hotel rooms.',
        'Reserve exfoliating acids (AHA/BHA) and strong retinol for separate nights rather than stacking both during cold or windy Seoul weather.',
        'Patch-test unfamiliar active serums along your jawline for one night before buying multi-pack backups at duty-free.',
      ],
      ja: [
        '赤みやゆらぎ肌には「병풀추출물（ツボクサ）」「마데카소사이드」「쑥（ヨモギ）」の表記を目印に鎮静ケアを選ぶ。',
        '乾燥対策には「저분자 히알루론산（低分子ヒアルロン酸）」と「세라마이드（セラミド）」「판테놀（パンテノール）」の併用が効果的。',
        '旅先ではAHA/BHAの角質ケアと高濃度レチノールを同じ晩に重ねず、鎮静・保湿の日と交互に取り入れる。',
        '初めて使う高機能アンプルは、免税店でセット買いする前に1晩少量で肌との相性を確かめるのが安心。',
      ],
      'zh-CN': [
        '出现晒后或换季泛红时，优先查找包装上的“병풀추출물（积雪草）”、“마데카소사이드”或“쑥（艾草）”字样。',
        '干燥气候锁水推荐将“저분자 히알루론산（低分子玻尿酸）”与“세라마이드（神经酰胺）”、“판테놀（泛醇）”搭配使用。',
        '旅行期间作息和温湿度变化大，避免在同一晚同时叠加高浓度刷酸与强效 A 醇，建议与舒缓修护夜交替安排。',
        '新尝试功效型精华前先在耳后或下颌线试用一晚，确认不刺激后再到免税店囤多支礼盒。',
      ],
      'zh-TW': [
        '面對日曬或換季泛紅時，可優先辨識韓文標示中的「병풀추출물（積雪草）」、「마데카소사이드」或「쑥（艾草）」。',
        '乾冷季節鎖水建議將「저분자 히알루론산（低分子玻尿酸）」搭配「세라마이드（神經醯胺）」與「판테놀（泛醇）」分層保養。',
        '旅途溫濕度變化較大，避免同晚同時疊加高濃度酸類與強效 A 醇，建議改與舒緩修護夜交錯使用。',
        '嘗試全新高機能安瓶前先於耳後或下顎線測試一晚，確認穩定不過敏再到免稅店入手多入組。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'Common K-Beauty Actives & Korean Label Keywords',
        ja: '韓国コスメ主要成分・ハングル表記・おすすめ肌質一覧',
        'zh-CN': '韩系护肤常见核心成分与韩文标签对照表',
        'zh-TW': '韓系保養常見核心成分與韓文標示對照表',
      },
      columns: {
        en: ['Ingredient', 'Hangul on Label', 'Primary Role', 'Best Skin Type'],
        ja: ['成分名', '韓国語表記', '主な役割', 'おすすめの肌質'],
        'zh-CN': ['成分名称', '韩文标签字样', '核心功效', '适合肤质'],
        'zh-TW': ['成分名稱', '韓文標示字樣', '核心功效', '適合膚質'],
      },
      rows: {
        en: [
          ['Cica (Centella)', '병풀추출물 / 마데카소사이드', 'Calms visible redness & sensitivity', 'Sensitive, reactive, post-sun'],
          ['Mugwort (Artemisia)', '쑥 / 개똥쑥추출물', 'Cools heated skin & balances oil', 'Oily, blemish-prone, combination'],
          ['Low-Molecular HA', '저분자 히알루론산', 'Fast lightweight hydration layering', 'Dehydrated, combination, oily'],
          ['Ceramides & Panthenol', '세라마이드 / 판테놀', 'Seals moisture & supports barrier', 'Dry, winter-chapped, mature'],
          ['Niacinamide & Ferments', '나이아신아마이드 / 발효여과물', 'Gentle tone brightening & glow', 'Dull, uneven tone, daily prep'],
        ],
        ja: [
          ['シカ（ツボクサ）', '병풀추출물 / 마데카소사이드', '赤みや刺激を受けた肌の鎮静', '敏感肌・ゆらぎ肌'],
          ['ヨモギ', '쑥 / 개똥쑥추출물', '肌表面の熱感ケア・皮脂バランス', '脂性肌・混合肌・ニキビ肌'],
          ['低分子ヒアルロン酸', '저분자 히알루론산', '角質層への素早い水分補給', 'インナードライ・混合肌'],
          ['セラミド＆パンテノール', '세라마이드 / 판테ノール', '水分蒸発防止・バリア保護', '乾燥肌・冬場の粉吹き対策'],
          ['ナイアシンアミド＆発酵エキス', '나이아신아마이드 / 발효여과물', 'くすみケア・なめらかなツヤ感', '乾燥くすみ・朝のメイク前'],
        ],
        'zh-CN': [
          ['积雪草 (Cica)', '병풀추출물 / 마데카소사이드', '舒缓泛红与换季敏感', '敏感肌、日晒后修护'],
          ['艾草 (Mugwort)', '쑥 / 개똥쑥추출물', '降温安抚并调节水油平衡', '油敏肌、混油皮、痘肌'],
          ['低分子玻尿酸', '저분자 히알루론산', '轻薄快速补水、不易搓泥', '外油内干、混合肌、干皮'],
          ['神经酰胺与泛醇', '세라마이드 / 판테놀', '强化屏障并减少水分流失', '干性肌、秋冬起皮肌'],
          ['烟酰胺与酵母发酵滤液', '나이아신아마이드 / 발효여과물', '温和提亮肤色、改善暗沉', '暗沉肌、日常抗初老打底'],
        ],
        'zh-TW': [
          ['積雪草 (Cica)', '병풀추출물 / 마데카소사이드', '舒緩泛紅與換季敏感不適', '敏感肌、曬後修護'],
          ['艾草 (Mugwort)', '쑥 / 개똥쑥추출물', '降溫鎮靜並調理水油平衡', '油敏肌、混合肌、痘痘肌'],
          ['低分子玻尿酸', '저분자 히알루론산', '輕盈快速補水、不易起屑', '外油內乾、混合肌、乾肌'],
          ['神經醯胺與泛醇', '세라마이드 / 판테놀', '修護角質屏障並長效鎖水', '乾性肌、秋冬乾燥起屑肌'],
          ['菸鹼醯胺與發酵濾液', '나이아신아마이드 / 발효여과물', '溫和提亮膚色與改善暗沉', '暗沉肌、日常妝前打底'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. Cica (Centella Asiatica) & Mugwort (Artemisia) for Calming',
          body: 'Both ingredients are staples in Korean calming skincare—ideal for redness, travel fatigue, dry airplane cabin air, and post-sun exposure. Look for Hangul keywords like 병풀추출물 (Centella extract), 마데카소사이드 (Madecassoside), or 쑥 (Mugwort) near the top of the ingredient list if your skin reacts easily to weather shifts. Ganghwa Island fermented mugwort essences feel especially watery and refreshing on heated cheeks, while alcohol-free Cica toner pads double as a five-minute evening compress after walking outdoors.',
        },
        {
          heading: '2. Low-Molecular Hyaluronic Acid & Ceramides for Barrier Repair',
          body: 'Found in best-selling Korean barrier creams and watery serums, low-molecular hyaluronic acid (저분자 히알루론산) absorbs quickly into outer skin layers without leaving a tacky residue under sunscreen. When layered beneath ceramides (세라마이드) and panthenol (판테놀), it helps hold moisture inside dry hotel heating overnight. Many Korean derma-cosmetic creams encapsulate ceramides into fine beads that melt on contact, giving dry winter skin resilient cushioning without clogging pores during daytime wear.',
        },
        {
          heading: '3. Fermentation Filtrates & Brightening Actives',
          body: 'Iconic Korean treatment essences pair fermented yeast filtrates with gentle brighteners such as niacinamide (나이아신아마이드) and glutathione (글루타치온). Rather than relying on harsh high-acid peels that strip the stratum corneum, Korean routines build translucency through lightweight hydration layers that support barrier health. Patting two thin layers onto damp skin morning and night helps smooth surface roughness and keeps foundation sitting evenly even after late nights.',
        },
        {
          heading: '4. Matching Ingredients to Your Skin Type in One Glance',
          body: 'If you have oily or blemish-prone skin, prioritize watery Mugwort or Centella toners paired with lightweight panthenol gel creams instead of heavy occlusive balms. Dry or mature skin benefits most from layering low-molecular hyaluronic serum underneath ceramide-capsule creams, while combination skin thrives with targeted hydration on dry cheeks and mild rice or BHA cleansers along the T-zone. Testing textures on the back of your wrist in road shops quickly reveals which finish suits your climate back home.',
        },
        {
          heading: '5. Ingredient Combinations to Use Carefully During Travel',
          body: 'When your skin is already adapting to dry airplane air, unfamiliar tap water, and cold Seoul winds, avoid stacking high-strength exfoliating acids (AHA/BHA) with strong retinol on the same night. Instead, alternate active treatment nights with barrier-recovery nights focused on Cica, ceramides, and panthenol, and apply broad-spectrum SPF50+ PA++++ sunscreen every morning. If you pick up a new functional ampoule at DAISO or a brand store, test it along your jawline for one evening before buying multi-pack sets.',
        },
        {
          heading: '6. Quick Counter Check for Fragrance and Alcohol on Sensitive Skin',
          body: 'Even soothing Cica or Artemisia products can vary in essential oils across brands. Scan the bottom third of the Korean ingredient panel for 향료 (fragrance) or 에탄올 (alcohol / denatured ethanol) if redness flares easily, and prioritize formulas labeled 무향료 (fragrance-free) or 저자극 테스트 완료 (hypoallergenic tested) when stocking up for multi-month home routines.',
        },
      ],
      ja: [
        {
          heading: '1. シカ（ツボクサエキス）＆ ヨモギ：ゆらぎ肌の鎮静ケア',
          body: '赤みや肌荒れを落ち着かせる鎮静ケアの代表成分です。旅行中の乾燥した機内環境や気温差、外食続きの生活リズムでゆらぎやすい肌に最適で、パッケージに「병풀（ツボクサ）」「마데카소사이드（マデカッソシド）」「쑥（ヨモギ）」と書かれた化粧水やシートマスクは敏感肌でも毎日使いやすい処方が多く揃っています。特に韓国産の江華島ヨモギを使ったエッセンスは、肌表面の熱感を穏やかに抑えながら水分バランスを整えてくれるため、観光で歩き回った日の夜ケアに重宝します。紫外線や摩擦による軽い赤みが気になる時も、アルコールフリーの鎮静トナーをコットンに含ませて頬に乗せるだけで心地よくクールダウンでき、翌朝のメイク崩れ防止にも役立ちます。',
        },
        {
          heading: '2. 低分子ヒアルロン酸 ＆ セラミド：角質層の水分保持とバリア補修',
          body: '乾燥が気になる季節には、肌表面でベタつきにくい低分子ヒアルロン酸（저분자 히알루론산）と、細胞間脂質の主成分であるセラミド（세라마이드）の組み合わせが人気です。さらにパンテノール（판테놀）が配合されたクリームを重ねることで、暖房の効いた室内でも長時間うるおいを逃しません。韓国の皮膚科発ブランドではセラミドを微細カプセル化して浸透性を高めた処方も多く、朝のメイク前に薄く塗ってもファンデーションがヨレにくい点が支持されています。また肌表面の水分蒸発を防ぐだけでなく、乾燥による小じわや粉吹きが起きやすい口元・目元の保護膜としても優秀で、季節を問わず一本持っておくと安心です。',
        },
        {
          heading: '3. 発酵エキス ＆ ナイアシンアミド：透明感を引き出す重ねづけ設計',
          body: 'MISSHAなどに代表される定番エッセンスには、発酵ろ過物に加えてナイアシンアミドやグルタチオンといった整肌・ブライトニング成分がよく使われます。刺激の強いピーリングよりも「軽い水分を重ねて肌負担なく整える」設計が韓国スキンケアの特徴なので、他の保湿アイテムとも併用しやすいのが魅力です。コットンパックで3分ほど頬に乗せてから手でハンドプレスすると、くすみがちな肌にもみずみずしいツヤが生まれます。朝晩のルーティンに取り入れやすく、旅行中の睡眠不足で顔色が冴えない朝でも、ファンデーションのノリを格段に引き上げてくれる頼もしい存在です。',
        },
        {
          heading: '4. 肌タイプ別・韓国コスメ成分の選び分けガイド',
          body: '脂性肌やニキビができやすい肌には、ヨモギやCICAのさっぱり系トナーとパンテノール配合の軽いジェルクリームが相性抜群です。一方、乾燥肌やエイジングケア重視の方は、低分子ヒアルロン酸美容液の後にセラミドカプセルクリームを重ねる二段階保湿が効果的です。混合肌の方はTゾーンを米ぬか系クレンザーでさっぱり洗い、乾燥しやすいUゾーンや目元だけに保湿クリームを重ね塗りすると一日中テカリと乾燥を同時に防げます。同じシリーズでも化粧水・美容液・クリームでテクスチャーが異なるため、店頭のテスターでベタつき具合を確かめてから組み合わせるのが失敗しないコツです。季節や体調によって肌質は変化するため、旅行用に軽い鎮静タイプと濃厚な保湿タイプの2種類を使い分けるのもおすすめです。',
        },
        {
          heading: '5. 旅行中に気をつけたい成分の組み合わせルール',
          body: '環境が変わる旅行中は肌のバリアが一時的に不安定になりやすいため、高濃度のレチノールと強い角質ケア酸（AHA・BHA）を同じ晩に重ねるのは避けましょう。攻めの成分を使う日は翌日を鎮静・保湿ケアの日にするなど交互に取り入れることで、赤みや皮むけを防ぎながらツヤ肌を維持できます。また日中はどんな機能性成分を使う場合でも、SPF50+ PA++++の日焼け止めを丁寧に塗り直すことが仕上がりを保つ最大のポイントです。さらに新しい成分を試す際は、いきなり全顔に塗らず顎下などで一晩様子を見ると旅先での急な肌トラブルを防げます。帰国後の季節の変わり目にもこの基本ルールを意識しておくと、買ったばかりの韓国コスメを最後まで心地よく使い切ることができます。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 积雪草 (Cica) 与艾草 (Mugwort)：泛红敏感的急救核心',
          body: '这是韩国舒缓修护产品中最常见的两大植物成分，特别适合缓解长途飞行干燥、日晒泛红与换季敏感。选购时可以留意包装上的“병풀（积雪草）”、“마데카소사이드（羟基积雪草苷）”或“쑥（艾草）”标识，通常质地清爽不黏腻，油敏肌也能放心湿敷。尤其是江华岛发酵艾草精华在韩国口碑极佳，能在熬夜逛街或空调房久待后迅速安抚面部燥热感，让皮肤恢复平稳水润。如果旅途中不小心晒后泛红或因更换水质出现小闭口，用无酒精积雪草爽肤水局部湿敷五分钟就能明显退红降温。很多韩国皮肤科诊所也会建议患者在日常护理中常备一瓶积雪草精华水，作为换季与长途出差时的基础维稳单品，温和安全几乎不挑肤质，而且早晚都能安心使用。此外，搭配同系列低敏舒缓面膜更能加倍提升退红修护速度。',
        },
        {
          heading: '2. 低分子透明质酸与神经酰胺：深层补水兼顾锁水屏障',
          body: '低分子玻尿酸（저분자 히알루론산）分子量更小、吸收更快，不易在皮肤表面搓泥；而神经酰胺（세라마이드）与泛醇（판테놀）则负责修护受损角质层、减少水分流失。这两类成分的组合在乐天免税店冬季面霜榜单中常年稳居前列。不少韩国院线级修护霜还会把神经酰胺做成微囊胶囊，涂抹时融化渗透，既能提供长效保湿又不会像传统厚重膏体那样糊住毛孔，妆前打底同样服帖。对于秋冬季节容易在鼻翼与嘴角起皮的干性肌来说，先水润打底再锁水封层能显著减少卡粉尴尬。即使回到干燥的北方城市或长期处于暖气空调环境中，这套经典保湿公式依然能持续发挥稳定保护作用，减少换季干痒。想要提升吸收效率，建议在洗完脸后趁皮肤微湿时先涂玻尿酸精华，再薄涂一层神经酰胺面霜锁水。',
        },
        {
          heading: '3. 酵母发酵滤液与温和提亮成分的叠加逻辑',
          body: '韩系经典精华水普遍采用酵母发酵产物滤液搭配烟酰胺（나이아신아마이드）或谷胱甘肽，主打温和提亮与改善暗沉。与高浓度猛药型酸类不同，韩系配方更注重通过轻薄质地逐层叠加保湿，在稳住肌肤屏障的前提下实现透亮光泽感。日常可以用化妆棉浸湿精华水轻敷两颊三分钟，再用手掌温热按压吸收，长期坚持能明显感受到肤色均匀度提升。即使在韩国旅游期间睡眠时间偏少、饮食偏辣偏咸，早晚坚持使用发酵精华水也能让面色保持通透饱满，不上浓妆也有好气色。此外，发酵类精华还能帮助软化老废角质、提升后续精华与乳霜的吸收效率，是性价比极高的抗初老入门选择，深受各年龄段喜爱。',
        },
        {
          heading: '4. 按肤质快速匹配的成分选品公式',
          body: '油皮和痘肌可优先选择艾草或积雪草清爽型爽肤水搭配泛醇凝霜，控油同时不易闷闭口；干皮和熟龄肌建议采用“低分子玻尿酸精华 + 神经酰胺修护霜”的双重锁水组合；混合肌则可以在 T 区用温和洁面控油、两颊重点叠加保湿面霜。看懂核心成分表后，无论是在大创挑平价小样还是在免税店买正装礼盒，都能精准避开不适合自己的质地。此外选购时也可以关注产品是否通过皮肤科低刺激测试，这在韩文标签上通常会有明确标注，适合敏弱人群参考。记住“先补水、再修护、最后按需美白”的顺序，就能用最精简的步骤养出健康好皮肤，不用盲目叠加七八层产品反而增加肌肤负担。',
        },
        {
          heading: '5. 旅途护肤需要注意的成分避雷搭配',
          body: '外出旅游作息与气候变化大，不建议同一晚叠加高浓度果酸、水杨酸和强效视黄醇（A 醇），以免刺激受损角质导致脱皮泛红。更稳妥的做法是把刷酸或 A 醇与积雪草、B5、神经酰胺修护夜交替安排，让皮肤在稳定状态中越养越透亮。同时白天无论搭配哪种美白或抗老精华，都别忘了足量涂抹高倍防晒霜，避免紫外线抵消修护成果。若在首尔新买了从未用过的功效型精华，建议先在耳后或下颌线小范围试用一晚，确认无刺痛发痒再全脸使用更稳妥，回国后也能无缝衔接日常保养节奏。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 積雪草 (Cica) 與艾草 (Mugwort)：舒緩泛紅與換季不適',
          body: '韓系舒緩修護產品最經典的兩大植萃成分，特別適合緩解長途搭機乾燥、日曬泛紅與水土不服。選購時可留意韓文包裝上的「병풀（積雪草）」、「마데카소사이드（積雪草苷）」或「쑥（艾草）」字樣，質地多半清爽好吸收，敏弱肌也能安心使用。特別是韓國江華島發酵艾草精華口碑極佳，在夜間逛街吹風或長時間待在冷氣房後濕敷，能迅速安撫肌膚不適並穩定水油平衡。若因水土不服或戴口罩悶熱導致雙頰微紅，取無酒精積雪草化妝水濕敷五分鐘即可感受到舒緩降溫。許多韓國皮膚科診所也常推薦在換季時準備一瓶積雪草精華作為基礎打底，溫和不刺激且適合全家大小日常使用，幾乎不會與其他保養品起衝突，也不易致痘。',
        },
        {
          heading: '2. 低分子玻尿酸與神經醯胺：深層補水同時修護屏障',
          body: '低分子玻尿酸（저분자 히알루론산）能迅速滲透補水而不易黏膩起屑，搭配神經醯胺（세라마이드）與維他命原 B5（판테놀）則能強化角質屏障、鎖住水分。這組黃金保濕配方在韓國免稅店與藥妝通路長年名列前茅。許多韓系醫美修護霜更採用微囊膠囊包裹神經醯胺，推開即化且不悶痘，無論當作夜間修護或日間妝前保濕都很服貼。對於秋冬容易在鼻翼與嘴角脫皮起屑的乾燥肌膚而言，先補水再鎖水能大幅提升底妝的持久度與平滑感。回到台灣濕冷冬天或長期待在辦公室冷氣房時，這套補水鎖水組合同樣能持續維持肌膚穩定不緊繃，是換季最值得投資的基礎組合，建議早晚規律使用效果更明顯，也是免稅店回購率極高的明星組合。',
        },
        {
          heading: '3. 發酵精華與溫和亮白成分的日常疊擦哲學',
          body: '以經典神仙水為代表的韓系精華多結合酵母發酵萃取與菸鹼醯胺（나이아신아마이드），強調溫和改善暗沉與粗糙感。相較高刺激性的高濃度酸類，韓系保養更重視輕盈質地的分層補水，讓肌膚在穩定狀態下自然透亮。建議洗完臉後以化妝棉輕拍或濕敷三分鐘，再搭配掌心溫度按壓吸收，能讓後續乳液或氣墊底妝更貼合有光澤。即使旅遊期間早出晚歸、飲食偏重口味，早晚規律使用發酵精華也能幫助維持明亮好氣色，減少蠟黃疲憊感。此外發酵精華也有助於調理角質代謝並提升後續精華吸收度，是非常受歡迎的抗初老入門選擇，搭配保濕乳霜使用效果更佳，長期下來能讓膚觸更加細緻柔嫩有彈性。',
        },
        {
          heading: '4. 依不同膚質快速對照的成分挑選指南',
          body: '油性肌與痘痘肌建議鎖定艾草或積雪草水感化妝水搭配 B5 輕乳霜，清爽舒緩不易堵塞毛孔；乾性肌與熟齡肌最適合「低分子玻尿酸精華 + 神經醯胺乳霜」雙層鎖水；混合肌則可於 T 字區維持溫和清潔、兩頰加強神經醯胺保濕。只要學會辨識這幾個韓文關鍵字，無論是大創平價好物或免稅店專櫃組都能精準選對不踩雷。購買前也可順道確認包裝上是否有低刺激性測試完成標章，讓敏感肌在挑選新品時多一層安心依據。掌握「先舒緩補水、再修護鎖水、最後視需求提亮」的原則，就能事半功倍，不必盲目疊擦過多瓶瓶罐罐反而造成毛孔負擔，也能省下不少冤枉錢與行李空間，對新手旅客特別友善，買回家送給不同年齡層的親友也更能精準命中需求，輕鬆建立專屬於自己的韓系保養清單。',
        },
        {
          heading: '5. 旅途中應避免同時疊加的刺激性成分組合',
          body: '出國旅遊時環境溫濕度變化大，切忌在同一晚同時使用高濃度果酸、水楊酸與高濃度 A 醇，容易引發乾燥脫皮或刺痛泛紅。建議將功能型煥膚夜與積雪草、B5 舒緩修護夜交錯安排，維持屏障健康才是亮白好氣色的基礎。此外白天務必搭配足量高係數防曬乳，才能真正保護修護中的脆弱角質。如果在韓國剛入手全新高機能安瓶，建議先在耳後或下顎邊緣局部試擦一晚，確定沒有刺激反應再全臉使用，回國後也能繼續沿用這套溫和高效的保養邏輯。',
        },
      ],
    },
  },
];

export const GUIDE_ARTICLES: GuideArticle[] = [...BASE_GUIDE_ARTICLES, ...EXTRA_GUIDE_ARTICLES];

const GUIDE_COVER_IMAGES: Record<string, string> = {
  'seoul-kbeauty-shopping-channels-compared':
    'https://images.unsplash.com/photo-1554310603-d39d43033735?auto=format&fit=crop&w=1200&h=630&q=80',
  'daiso-korea-beauty-under-5-dollars':
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&h=630&q=80',
  'kbeauty-skincare-ingredients-guide':
    'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&h=630&q=80',
  'seoul-beauty-districts-myeongdong-hongdae-seongsu':
    'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=1200&h=630&q=80',
  'korea-duty-free-and-tax-refund-tips':
    'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1200&h=630&q=80',
  'missha-bestsellers-bb-cream-vs-artemisia':
    'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1200&h=630&q=80',
  'lotte-duty-free-top-skincare-duo-sets':
    'https://images.unsplash.com/photo-1640958903443-1e49d720650d?auto=format&fit=crop&w=1200&h=630&q=80',
  'winter-barrier-creams-aestura-larocheposay-kiehls':
    'https://images.unsplash.com/photo-1748543668699-a8a9398e9161?auto=format&fit=crop&w=1200&h=630&q=80',
  'daiso-cleansing-tools-and-rice-cleansers':
    'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&h=630&q=80',
  'how-to-read-korean-cosmetic-labels':
    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&h=630&q=80',
  'kbeauty-souvenir-bundle-under-100000-krw':
    'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&h=630&q=80',
  'airport-liquid-rules-and-packing-kbeauty':
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&h=630&q=80',
  'collagen-hydrogel-masks-trend-2026':
    'https://images.unsplash.com/photo-1621151927841-ac2ee62f0333?auto=format&fit=crop&w=1200&h=630&q=80',
  'pdrn-and-peptide-skincare-guide':
    'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1200&h=630&q=80',
  'cleansing-balm-vs-foam-for-travelers':
    'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1200&h=630&q=80',
  'seoul-in-flight-and-post-trip-skincare':
    'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=1200&h=630&q=80',
  'kbeauty-eye-cream-and-neck-care-picks':
    'https://images.unsplash.com/photo-1706821722700-842cb7329a08?auto=format&fit=crop&w=1200&h=630&q=80',
  'kbeauty-gift-etiquette-and-korean-makeup-trends':
    'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1200&h=630&q=80',
  'olive-young-korea-best-sellers-and-big-sale-guide':
    'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=1200&h=630&q=80',
  'best-korean-sunscreens-to-buy-in-korea':
    'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&h=630&q=80',
  'vt-reedle-shot-daiso-vs-olive-young':
    'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&h=630&q=80',
};

const DEFAULT_GUIDE_COVER =
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&h=630&q=80';

const CATEGORY_LABELS: Record<string, Record<PublicLocale, string>> = {
  'Shopping Guide': {
    en: 'Shopping Guide',
    ja: '買い物ガイド',
    'zh-CN': '购物指南',
    'zh-TW': '購物指南',
  },
  'Product Review': {
    en: 'Product Review',
    ja: '商品レビュー',
    'zh-CN': '单品测评',
    'zh-TW': '單品評測',
  },
  'Ingredient Guide': {
    en: 'Ingredient Guide',
    ja: '成分ガイド',
    'zh-CN': '成分指南',
    'zh-TW': '成分指南',
  },
  'Travel Guide': {
    en: 'Travel Guide',
    ja: '旅行ガイド',
    'zh-CN': '出行指南',
    'zh-TW': '旅遊指南',
  },
  'Skin Concern': {
    en: 'Skin Concern',
    ja: '肌悩み別ケア',
    'zh-CN': '肤质护肤',
    'zh-TW': '膚質保養',
  },
  'Trend Report': {
    en: 'Trend Report',
    ja: 'トレンド解説',
    'zh-CN': '趋势报告',
    'zh-TW': '趨勢報告',
  },
};

export function getGuideCoverImage(slug: string): string {
  return GUIDE_COVER_IMAGES[slug] ?? DEFAULT_GUIDE_COVER;
}

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((article) => article.slug === slug);
}

/**
 * Returns the localized label for a guide category.
 */
export function getLocalizedCategory(category: string, locale: PublicLocale): string {
  return CATEGORY_LABELS[category]?.[locale] ?? category;
}

/**
 * Formats estimated guide reading duration in the requested locale.
 */
export function formatReadingTime(minutes: number, locale: PublicLocale): string {
  switch (locale) {
    case 'ja':
      return `約${minutes}分で読める`;
    case 'zh-CN':
      return `约 ${minutes} 分钟阅读`;
    case 'zh-TW':
      return `約 ${minutes} 分鐘閱讀`;
    case 'en':
    default:
      return `${minutes} min read`;
  }
}

const GUIDE_CLUSTER_LINKS: Record<string, readonly string[]> = {
  'seoul-kbeauty-shopping-channels-compared': [
    'korea-duty-free-and-tax-refund-tips',
    'seoul-beauty-districts-myeongdong-hongdae-seongsu',
    'olive-young-korea-best-sellers-and-big-sale-guide',
  ],
  'korea-duty-free-and-tax-refund-tips': [
    'seoul-kbeauty-shopping-channels-compared',
    'airport-liquid-rules-and-packing-kbeauty',
    'olive-young-korea-best-sellers-and-big-sale-guide',
  ],
  'daiso-korea-beauty-under-5-dollars': [
    'daiso-cleansing-tools-and-rice-cleansers',
    'kbeauty-souvenir-bundle-under-100000-krw',
    'vt-reedle-shot-daiso-vs-olive-young',
  ],
  'missha-bestsellers-bb-cream-vs-artemisia': [
    'seoul-kbeauty-shopping-channels-compared',
    'kbeauty-gift-etiquette-and-korean-makeup-trends',
    'best-korean-sunscreens-to-buy-in-korea',
  ],
  'winter-barrier-creams-aestura-larocheposay-kiehls': [
    'kbeauty-skincare-ingredients-guide',
    'lotte-duty-free-top-skincare-duo-sets',
    'seoul-in-flight-and-post-trip-skincare',
  ],
  'seoul-beauty-districts-myeongdong-hongdae-seongsu': [
    'seoul-kbeauty-shopping-channels-compared',
    'korea-duty-free-and-tax-refund-tips',
    'olive-young-korea-best-sellers-and-big-sale-guide',
  ],
  'kbeauty-skincare-ingredients-guide': [
    'winter-barrier-creams-aestura-larocheposay-kiehls',
    'pdrn-and-peptide-skincare-guide',
    'best-korean-sunscreens-to-buy-in-korea',
  ],
  'airport-liquid-rules-and-packing-kbeauty': [
    'korea-duty-free-and-tax-refund-tips',
    'lotte-duty-free-top-skincare-duo-sets',
    'seoul-in-flight-and-post-trip-skincare',
  ],
  'lotte-duty-free-top-skincare-duo-sets': [
    'airport-liquid-rules-and-packing-kbeauty',
    'winter-barrier-creams-aestura-larocheposay-kiehls',
    'kbeauty-eye-cream-and-neck-care-picks',
  ],
  'daiso-cleansing-tools-and-rice-cleansers': [
    'daiso-korea-beauty-under-5-dollars',
    'how-to-read-korean-cosmetic-labels',
    'cleansing-balm-vs-foam-for-travelers',
  ],
  'how-to-read-korean-cosmetic-labels': [
    'daiso-korea-beauty-under-5-dollars',
    'daiso-cleansing-tools-and-rice-cleansers',
    'cleansing-balm-vs-foam-for-travelers',
  ],
  'kbeauty-souvenir-bundle-under-100000-krw': [
    'daiso-korea-beauty-under-5-dollars',
    'how-to-read-korean-cosmetic-labels',
    'kbeauty-gift-etiquette-and-korean-makeup-trends',
  ],
  'collagen-hydrogel-masks-trend-2026': [
    'pdrn-and-peptide-skincare-guide',
    'seoul-in-flight-and-post-trip-skincare',
    'kbeauty-eye-cream-and-neck-care-picks',
  ],
  'pdrn-and-peptide-skincare-guide': [
    'kbeauty-skincare-ingredients-guide',
    'collagen-hydrogel-masks-trend-2026',
    'vt-reedle-shot-daiso-vs-olive-young',
  ],
  'cleansing-balm-vs-foam-for-travelers': [
    'missha-bestsellers-bb-cream-vs-artemisia',
    'daiso-cleansing-tools-and-rice-cleansers',
    'best-korean-sunscreens-to-buy-in-korea',
  ],
  'seoul-in-flight-and-post-trip-skincare': [
    'winter-barrier-creams-aestura-larocheposay-kiehls',
    'airport-liquid-rules-and-packing-kbeauty',
    'collagen-hydrogel-masks-trend-2026',
  ],
  'kbeauty-eye-cream-and-neck-care-picks': [
    'lotte-duty-free-top-skincare-duo-sets',
    'collagen-hydrogel-masks-trend-2026',
    'pdrn-and-peptide-skincare-guide',
  ],
  'kbeauty-gift-etiquette-and-korean-makeup-trends': [
    'missha-bestsellers-bb-cream-vs-artemisia',
    'seoul-beauty-districts-myeongdong-hongdae-seongsu',
    'kbeauty-souvenir-bundle-under-100000-krw',
  ],
  'olive-young-korea-best-sellers-and-big-sale-guide': [
    'seoul-beauty-districts-myeongdong-hongdae-seongsu',
    'how-to-read-korean-cosmetic-labels',
    'vt-reedle-shot-daiso-vs-olive-young',
  ],
  'best-korean-sunscreens-to-buy-in-korea': [
    'kbeauty-skincare-ingredients-guide',
    'cleansing-balm-vs-foam-for-travelers',
    'kbeauty-eye-cream-and-neck-care-picks',
  ],
  'vt-reedle-shot-daiso-vs-olive-young': [
    'missha-bestsellers-bb-cream-vs-artemisia',
    'kbeauty-souvenir-bundle-under-100000-krw',
    'kbeauty-gift-etiquette-and-korean-makeup-trends',
  ],
};

/**
 * Selects related guide articles excluding the current slug, prioritizing hub-and-spoke cluster links.
 */
export function getRelatedGuides(currentSlug: string, limit = 3): GuideArticle[] {
  const current = getGuideBySlug(currentSlug);
  const candidates = GUIDE_ARTICLES.filter((article) => article.slug !== currentSlug);
  const curatedSlugs = GUIDE_CLUSTER_LINKS[currentSlug] ?? [];
  const curated = curatedSlugs
    .filter((slug) => slug !== currentSlug)
    .map((slug) => getGuideBySlug(slug))
    .filter((article): article is GuideArticle => Boolean(article));

  const seen = new Set(curated.map((article) => article.slug));
  const fallback = candidates.filter((article) => !seen.has(article.slug));

  if (!current) {
    return [...curated, ...fallback].slice(0, limit);
  }

  const sameCategory = fallback.filter((article) => article.category === current.category);
  const others = fallback.filter((article) => article.category !== current.category);
  return [...curated, ...sameCategory, ...others].slice(0, limit);
}
