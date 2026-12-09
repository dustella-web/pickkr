import type { GuideArticle } from './guides';
import {
  DAISO_BEAUTY_SOURCE,
  KOREA_TAX_REFUND_SOURCE,
  LOTTE_DFS_BEAUTY_SOURCE,
  MFDS_COSMETICS_SOURCE,
  OLIVE_YOUNG_GLOBAL_SOURCE,
} from './guide-sources';

export const GUIDE_ARTICLES_PART4: GuideArticle[] = [
  {
    slug: 'olive-young-korea-best-sellers-and-big-sale-guide',
    publishedAt: '2026-11-14',
    updatedAt: '2026-12-10',
    sources: [OLIVE_YOUNG_GLOBAL_SOURCE, KOREA_TAX_REFUND_SOURCE, LOTTE_DFS_BEAUTY_SOURCE],
    category: 'Shopping Guide',
    readingMinutes: 4,
    title: {
      en: 'Olive Young Korea Sale Guide & Smart Price Strategy',
      ja: 'オリーブヤング韓国のセール攻略＆お得に買う価格比較ガイド',
      'zh-CN': '韩国 Olive Young 大促时间、必买榜单与避坑省钱指南',
      'zh-TW': '韓國 Olive Young 大促檔期、熱銷榜單與聰明比價攻略',
    },
    summary: {
      en: 'Learn when Olive Young Big Sales happen in March, June, September, and December, which award-winning skincare sets to prioritize, and when Lotte Duty Free or DAISO wins on price.',
      ja: '年4回（3・6・9・12月）のオリヤンビッグセールの特徴や1+1企画セットの選び方、ロッテ免税店・ダイソーとの使い分けを旅行者向けに解説します。',
      'zh-CN': '解析 Olive Young 每年 3、6、9、12 月季末大促节奏、获奖双支企划套组选购要点，以及如何对比免税店与大创避免多花钱。',
      'zh-TW': '解析 Olive Young 每年 3、6、9、12 月大促節奏、Award 雙支企劃套組挑選心法，以及與樂天免稅店、大創的跨通路比價原則。',
    },
    keyTakeaways: {
      en: [
        'Target the first seven days of March, June, September, and December for quarterly Olive Young Big Sales featuring 1+1 duo boxes and app-linked coupons.',
        'Look for Olive Young Awards gold stickers combined with “기획” (Special Value Set) packaging to score bonus travel minis or refill pouches.',
        'Carry your physical passport on receipts over 15,000 KRW per transaction to claim instant VAT tax refunds directly at flagship registers.',
        'Always cross-check prestige serums on Lotte Duty Free and 5,000 KRW starter sizes at DAISO before paying full road-shop retail price.',
      ],
      ja: [
        '年4回（3月・6月・9月・12月初旬）開催される「オリヤンセール」期間中は、人気スキンケアの1+1や増量企画セットが充実する。',
        '店頭POPの「어워즈(Awards)」と「기획(限定企画セット)」表記を目印にすれば、同価格で本品＋ミニサイズやリフィル付きを選びやすい。',
        '1会計15,000ウォン以上の買い物ではレジで原本パスポートを提示すると、店舗によってその場で免税差し引き価格が適用される。',
        'デパコス級美容液はロッテ免税店、お試しサイズやパフ等はダイソーと比較してから購入すると総額を抑えられる。',
      ],
      'zh-CN': [
        '每年 3、6、9、12 月初为期约一周的季度“Big Sale”折扣力度最大，常见 1+1 双支装及限时满减优惠。',
        '选购时认准货架金色“Awards 获奖榜”标签与“기획（企划限定套组）”，往往同价加赠正装替换芯或中样。',
        '单笔消费满 15,000 韩元在大型门店结账出示实体护照原件，可享即时免除税款（以现场核定净额为准）。',
        '中高端精华与防晒对比乐天免税店套组，平价体验装与化妆工具先看大创，三通路组合最省预算。',
      ],
      'zh-TW': [
        '鎖定每年 3、6、9、12 月初約七天的「Olive Young Big Sale」，雙支增量包與限定滿額折優惠最齊全。',
        '認明貨架上的「Awards 獲獎標章」與「기획（企劃限定組）」字樣，常見同價格直接加贈補充包或旅行中樣。',
        '單筆消費滿 15,000 韓元並出示實體護照，可在指定旗艦店收銀台直接辦理現場退稅減免。',
        '高單價專櫃或醫美精華務必與樂天免稅店比價，小容量試用或美妝工具則可先逛大創壓低總預算。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'Olive Young vs. Lotte Duty Free vs. DAISO for Travelers',
        ja: 'オリーブヤング・ロッテ免税店・ダイソーの旅行者向け比較',
        'zh-CN': 'Olive Young、乐天免税店与韩国大创购买策略对比',
        'zh-TW': 'Olive Young、樂天免稅店與韓國大創選購策略比較',
      },
      columns: {
        en: ['Feature', 'Olive Young Korea', 'Lotte Duty Free', 'DAISO Korea'],
        ja: ['比較項目', 'オリーブヤング韓国', 'ロッテ免税店', '韓国ダイソー'],
        'zh-CN': ['对比维度', 'Olive Young 门店', '乐天免税店', '韩国大创'],
        'zh-TW': ['比較項目', 'Olive Young 門市', '樂天免稅店', '韓國大創'],
      },
      rows: {
        en: [
          ['Typical Basket Range', '8,000–55,000 KRW (value sets & masks)', '$18–$95 USD (multi-pack prestige duos)', '1,000–5,000 KRW (trial sizes & tools)'],
          ['Discount Peak', 'Mar / Jun / Sep / Dec Big Sales + 1+1 sets', 'Year-round member tier & pre-order USD promos', 'Fixed low everyday retail prices'],
          ['Tax Perk Requirement', 'Passport instant refund >= 15,000 KRW', 'Duty-free net pricing upfront; airport pickup', 'Eligible >= 15,000 KRW at global-tax branches'],
          ['Best Category Focus', 'Trendy dermocosmetics, pads, tints, sunscreens', 'High-price luxury serums, multi-pack creams', 'Sponges, brushes, PDRN/Reedle 1-week pouches'],
        ],
        ja: [
          ['主な価格帯', '8,000〜55,000ウォン（企画セット・シートマスク）', '$18〜$95 USD（デパコス2個セット等）', '1,000〜5,000ウォン（お試し・ツール）'],
          ['狙い目の時期', '3・6・9・12月のビッグセール＆1+1企画', 'オンライン事前予約クーポン＆会員ランク割', '通年固定のプチプラ価格'],
          ['免税の扱い', '15,000ウォン以上でパスポート即時還付対応店あり', '最初から免税価格（出国時に空港で受取）', '免税対象大型店では15,000ウォン以上で対象'],
          ['得意なカテゴリー', '最新ドクターズコスメ、トナーパッド、UV、リップ', '高価格帯アンプル、人気保湿クリーム大容量セット', 'スポンジ・ブラシ、小容量お試しスキンケア'],
        ],
        'zh-CN': [
          ['常见价格带', '8,000–55,000 韩元（获奖企划与面膜）', '18–95 美元（免税双瓶大容量）', '1,000–5,000 韩元（小样与化妆工具）'],
          ['省钱高峰期', '3/6/9/12 月大促及月底周末 1+1', '线上会员折上折与离境前满额立减', '全年固定均一亲民价'],
          ['免退税方式', '满 15,000 韩元起支持门店即时退税或机场退税', '结账即享免税价，机场隔离区提货', '部分核心商圈大店满 15,000 韩元可退税'],
          ['最值得买品类', '当季热卖湿敷棉片、彩妆唇釉、热门防晒', '高单价抗老精华与屏障修护面霜组合', '洗脸扑、粉刷及一周装试用小袋'],
        ],
        'zh-TW': [
          ['常見價格帶', '8,000～55,000 韓元（企劃套組與面膜）', '18～95 美元（專櫃雙瓶大容量）', '1,000～5,000 韓元（體驗裝與工具）'],
          ['優惠高峰期', '3/6/9/12 月大促及雙支 1+1 限定檔期', '線上預購等級折扣與滿額券疊加', '全年固定超平價定價'],
          ['免退稅方式', '滿 15,000 韓元於旗艦門市現場護照退稅', '線上已折免稅價，出境時機場領取', '觀光區大型門市滿 15,000 韓元可辦退稅'],
          ['最值得買品類', '最新醫美爽膚棉片、唇彩、輕透防曬', '高單價精華液與修護乳霜多件組', '美妝蛋、刷具、單週試用包'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. Understanding Olive Young’s Seasonal Rhythm',
          body: 'Olive Young anchors street-level K-Beauty shopping across Seoul, Busan, and Jeju, carrying hundreds of indie skincare, dermocosmetic, and makeup labels. Unlike fixed-price variety chains, Olive Young prices fluctuate dynamically across weekly brand spotlights and four marquee “Ollyoung Sale” (올영세일) windows held during the first week of March, June, September, and December. Shopping inside a Big Sale window routinely cuts effective unit costs by 20% to 45% through bundled refills or Buy-One-Get-One (1+1) duo cartons.',
        },
        {
          heading: '2. How to Spot Value Using Shelf Tags & Korean Labels',
          body: 'Do not judge shelf value solely by the bright red percent-off badge. Scan boxes printed with “기획” (gi-hoek, special value kit) or topped with Olive Young Awards emblems. A single 50ml serum priced near 28,000 KRW often ships inside a boxed set containing an extra 30ml refill bottle or 10 sheet masks for the exact same sticker price. When testing cushions or lip tints inside crowded Myeongdong or Hongdae flagships, photograph the Korean barcode label before comparing online duty-free bundles on PickKR.',
        },
        {
          heading: '3. Tax Refund Mechanics Inside Tourist Flagships',
          body: 'Flagship Olive Young stores in Myeongdong Town, Hongdae Main, Seongsu N, and Gangnam feature dedicated tax-free registers. Presenting an original physical passport (no photocopies) when a single receipt hits 15,000 KRW or more deducts estimated VAT right at checkout. Because total instant tax-refund allowances are capped per passport stay in Korea under national rules (15,000–999,999 KRW per purchase, aggregate stay cap up to 5,000,000 KRW), reserve instant cash register space for bulky road-shop hauls rather than small single lip balms.',
        },
        {
          heading: '4. When Lotte Duty Free or DAISO Beats Olive Young',
          body: 'Even during seasonal promos, Olive Young is rarely the cheapest checkout for high-ticket skincare or $1–$4 travel essentials. Dual-bottle luxury emulsions, MISSHA Time Revolution ampoules, and high-grammage barrier creams routinely drop 25%–40% lower on Lotte Duty Free with airport pickup—keeping heavy liquids out of your checked suitcase until departure. Meanwhile, silicone cleansing brushes, cotton swabs, and 1-week trial sachets cost 3,000–5,000 KRW flat at DAISO year-round.',
        },
        {
          heading: '5. A Calm 3-Stop Itinerary for Seoul Shoppers',
          body: 'Build your shopping flow backward from weight and budget: pre-order heavy gift sets on Lotte Duty Free 48 hours before flying out, browse Olive Young Global-favorite Myeongdong or Seongsu branches exclusively for trendy toner pads, SPF tubes, and exclusive duo kits, and finish at a multi-floor DAISO (Myeongdong Station Exit 1 or Hongdae Exit 8) for tools, sheet masks, and under-5,000 KRW souvenirs.',
        },
      ],
      ja: [
        {
          heading: '1. 年4回の「オリヤンセール」と価格変動の仕組み',
          body: '韓国全土に展開するオリーブヤングは、最新ドクターズコスメやトレンドメイクの宝庫です。固定価格のダイソーとは異なり、毎週のブランド特価に加えて3・6・9・12月初旬の大型セール期間中は人気アイテムが20〜45%近い実質割引や1+1企画で並びます。渡韓日程が近い場合は、通常週よりも「1+1」「増量」ラベル付きセットを狙うのが賢明です。',
        },
        {
          heading: '2. 棚タグ「기획（企画）」とアワード表記の見分け方',
          body: '割引率の赤札だけでなく、商品名に書かれた「기획（企画セット）」や「어워즈（Awards受賞）」をチェックしましょう。単品と同じ28,000ウォン前後でも、箱入り企画セットならリフィル（つめかえ用）やミニアンプルが同梱されているケースが多く、1mlあたりの単価が大幅に下がります。',
        },
        {
          heading: '3. 明洞・弘大・聖水フラッグシップでの即時免税手続き',
          body: '明洞タウン店や弘大本店、聖水などの外国人旅行者が多い店舗では、1会計15,000ウォン以上で原本パスポートを提示すればレジで即時免税（パスポート上限ルールあり）を受けられます。写真やコピーでは受付できないため、必ずパスポート原本を持ち歩きましょう。',
        },
        {
          heading: '4. ロッテ免税店・ダイソーとのかしこい買い分け',
          body: '35,000ウォンを超える高機能クリームや2本セットの美容液は、出国前受取のロッテ免税店の方が割安になりやすいです。一方、パフやブラシ、3,000〜5,000ウォンの小容量セラムお試しはダイソーが通年お得です。オリーブヤングは新作パッドや日焼け止め、現地限定企画セットに絞るのが効率的です。',
        },
        {
          heading: '5. 失敗しないソウル3店舗ルートの組み方',
          body: '重いギフトセット類は出国48時間前までにロッテ免税店オンラインで予約して空港受取に回し、街歩きのついでにオリーブヤングで企画セットとカラーメイクを確保、最後に明洞駅や弘大の大型ダイソーで小物とバラマキ用マスクを揃えると荷物の重さと出費を両立できます。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 掌握 Olive Young 一年四度的“Big Sale”节奏',
          body: 'Olive Young 汇集数百个韩国护肤、院线修护与彩妆品牌，门店价格随品牌周促及每年 3、6、9、12 月初的大型“Ollyoung Sale”大幅波动。相比日常单瓶购买，大促期或周末限定常出现买一送一（1+1）或加量企划装，实际折算单价可省下两成至四成以上。',
        },
        {
          heading: '2. 看懂货架“기획”企划标与获奖榜签',
          body: '不要只看红色降价标，箱体印刷有“기획（企划限定组）”或金色“Awards”奖章的盒装往往才是最划算的选择：许多 28,000 韩元左右的人气精华会直接同价附带替换芯、迷你面霜或同款小样，性价比远高于裸瓶正装。',
        },
        {
          heading: '3. 核心商圈门店的即时退税与限额注意',
          body: '明洞旗舰店、弘大主店与圣水门店均设外籍旅客退税专柜。单笔消费满 15,000 韩元时在结账出示本人实体护照（不接受照片或复印件）即可直接按免税后金额支付；需留意整趟行程在韩即时退税累计额度有国家规定上限，零散小额小物不建议分开刷卡占用额度。',
        },
        {
          heading: '4. 什么时候该转去乐天免税店或韩国大创',
          body: '单价较高的抗老安瓶、面霜双瓶组或品牌护肤礼盒，乐天免税店搭配线上会员折扣往往比门店更便宜，还能离境直接在机场隔离区提货不占托运重量；至于粉扑刷具、一次性洁面巾或 5,000 韩元体验装，大创全年均一价几乎无人能敌。',
        },
        {
          heading: '5. 旅途中最高效的三站式买单路线',
          body: '出发前 48 小时先上乐天免税店锁好重瓶礼盒与大瓶乳液，在首尔逛街时把 Olive Young 预算集中放在当季湿敷棉片、唇彩和获奖防晒企划套组，返程前再去明洞或弘大大型大创补齐化妆工具与平价伴手礼。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 掌握 Olive Young 每年四季「Big Sale」折扣節奏',
          body: 'Olive Young 是造訪韓國必逛的美妝連鎖據點，不同於固定均價的大創，門市折扣會在品牌週與每年 3、6、9、12 月初的大型特賣檔期達到高峰。鎖定 1+1 雙支包或加大增量盒，往往能以遠低於平日的單價入手熱銷品。',
        },
        {
          heading: '2. 認明貨架上的「기획」企劃標與 Awards 獲獎標章',
          body: '逛門市時別只盯著紅底折扣貼紙，記得優先找印有「기획（企劃限定組）」與金色「Awards」得獎貼紙的外盒。同價位常見加贈補充瓶、迷你旅行乳霜或面膜片，換算每毫升單價經常比單買正貨更省。',
        },
        {
          heading: '3. 觀光區旗艦店的現場護照即時退稅提醒',
          body: '明洞旗艦店、弘大與聖水主要門市結帳櫃檯皆提供滿 15,000 韓元即時退稅服務。務必攜帶「實體護照正本」（照片與影本皆不可受理），並留意單次與入境期間總累計消費金額皆受韓國官方免稅規範限制。',
        },
        {
          heading: '4. 何時該優先選擇樂天免稅店或韓國大創',
          body: '遇到高單價修護乳霜、精華雙瓶大包裝時，樂天免稅店線上預購加上機場離境取貨經常比藥妝店更省空間與費用；而刷具、粉撲與 3,000～5,000 韓元的入門小容量保養品則交給大創全年買單最划算。',
        },
        {
          heading: '5. 兼顧荷包與行李限重的首爾三站採購法',
          body: '建議離境前 48 小時先在樂天免稅店預訂大瓶裝保養禮盒，在 Olive Young 專攻最新棉片、防曬與話題限定套組，最後於明洞或弘大大創一站掃齊伴手禮與旅行分裝工具。',
        },
      ],
    },
  },
  {
    slug: 'best-korean-sunscreens-to-buy-in-korea',
    publishedAt: '2026-11-11',
    updatedAt: '2026-12-10',
    sources: [MFDS_COSMETICS_SOURCE, LOTTE_DFS_BEAUTY_SOURCE, OLIVE_YOUNG_GLOBAL_SOURCE],
    category: 'Product Review',
    readingMinutes: 4,
    title: {
      en: 'Best Korean Sunscreens to Buy in Korea: SPF Trio Guide',
      ja: '韓国で買うべき最新日焼け止めガイド：化粧下地兼用の軽いSPF選び',
      'zh-CN': '2026 韩国防晒霜选购清单：清爽成膜与妆前不搓泥热门款对比',
      'zh-TW': '2026 韓國防曬乳購買攻略：水感成膜、敏感肌物理款與免稅雙支組',
    },
    summary: {
      en: 'Compare Seoul’s best chemical, mineral, and hybrid SPF50+ PA++++ sunscreens—from birch-juice lotions and mugwort essences to sun sticks—and find where to buy 1+1 multi-packs.',
      ja: '韓国特有の軽い使用感で人気のSPF50+ PA++++日焼け止め（白樺水分タイプ・シカ/ヨモギ鎮静・サンスティック）を比較し、1+1セットがお得な購入先を解説します。',
      'zh-CN': '盘点韩国本地热销的 SPF50+ PA++++ 轻薄化学、物理与物化结合防晒，拆解桦树汁、艾草舒缓及便携防晒棒适用肤质与买二送一攻略。',
      'zh-TW': '評比首爾熱銷 SPF50+ PA++++ 韓系輕盈防曬乳、敏感肌物理款與補擦防曬棒，告訴您如何挑選不泛白不搓泥的組合與免稅優惠。',
    },
    keyTakeaways: {
      en: [
        'Prioritize Korean-formulated SPF50+ PA++++ sunscreens registered under MFDS functional standards for ultra-light emulsion textures without heavy white cast.',
        'Match texture to skin type: birch or rice chemical fluids for normal-dry skin, non-nano mineral zinc formulas for reactive skin, and matte sticks for mid-day reapplication.',
        'Stock up on Twin-Pack (1+1) 50ml boxes at Olive Young or multi-pack bundles on Lotte Duty Free—keep opened tubes under 100ml in carry-on liquids.',
        'Avoid mixing heavy silicone primers immediately over high-alcohol gel SPFs to stop mid-morning pilling under cushion foundations.',
      ],
      ja: [
        '韓国MFDSの機能性化粧品認証を受けた現地処方SPF50+ PA++++品は、白浮きしにくく美容液のような軽い塗り心地が魅力。',
        '肌質別に「白樺・米由来の水分UV（乾燥〜普通肌）」「ノンケミカル亜鉛タイプ（敏感肌）」「皮脂吸着サンスティック（脂性肌・塗り直し）」を選ぶ。',
        '韓国店頭の1+1企画箱や免税店の3本〜4本セットでまとめ買いしつつ、機内持ち込み用に100ml以下のチューブであることを確認する。',
        'シリコン下地と高粘度の水分UVを急いで重ねるとモロモロが出やすいため、2〜3分なじませてからクッションファンデを乗せる。',
      ],
      'zh-CN': [
        '认准包装标注符合韩国 MFDS 认证的 SPF50+ PA++++ 原版防晒，水感乳液成膜轻薄且不易留白痕。',
        '按肤质对号入座：干皮与混干选桦树汁/大米水润化学防晒，敏肌选纯氧化锌温和物理款，油皮补涂配哑光防晒棒。',
        '药妆店常备 50ml 1+1 双支套盒，免税店主打家庭多支装；单支普遍在 50ml 以内，可按机场液体规定装入透明袋随身携带。',
        '涂完水感防晒后静候 2–3 分钟成膜再拍气垫，可明显减少与妆前乳打架搓泥的尴尬情况。',
      ],
      'zh-TW': [
        '挑選具備韓國 MFDS 機能認證標章的 SPF50+ PA++++ 原裝版本，水潤延展性極佳且不悶黏、不泛灰白。',
        '依膚質精準配對：乾肌與混合肌選樺木汁／稻米水感化學防曬，敏弱肌選無奈米氧化鋅純物理款，出油或補擦搭配粉霧防曬棒。',
        '無論是藥妝店常見 50ml 1+1 雙支禮盒或免稅店多入組，單瓶容量多低於 100ml，皆容易收納於隨身透明夾鏈袋中。',
        '防曬推勻後稍微等待 2 分鐘成膜再按壓氣墊粉餅，就能大幅減少夏季起屑搓泥問題。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'Korean Sunscreen Formats Compared by Filter Type & Finish',
        ja: '韓国人気日焼け止めタイプ別比較（紫外線吸収剤・散乱剤・スティック）',
        'zh-CN': '韩系主流防晒类型、质地成膜与适用场景对比表',
        'zh-TW': '韓系主流防曬劑型、成膜膚感與旅行適用場合比較',
      },
      columns: {
        en: ['SPF Format', 'Key Filter & Soothing Botanicals', 'Finish Under Cushion', 'Best Buying Channel'],
        ja: ['タイプ', '主なUV防御＆鎮静成分', 'クッションファンデとの相性', 'おすすめの購入先'],
        'zh-CN': ['防晒剂型', '主流过滤体系与舒缓植萃', '跟妆贴合表现', '高性价比渠道'],
        'zh-TW': ['防曬類型', '核心防曬劑與舒緩成分', '妝前貼合度', '推薦購買通路'],
      },
      rows: {
        en: [
          ['Watery Essence (Chemical)', 'Modern organic UV filters + Birch sap / Rice', 'Dewy primer feel; zero white cast', 'Olive Young 1+1 sets / Lotte DFS multi-packs'],
          ['Cica Tone-Up (Hybrid)', 'Organic + Mineral + Centella / Panthenol', 'Sheer peach-beige brightening blur', 'MISSHA / Road Shops & Lotte DFS'],
          ['Non-Nano Mineral Lotion', 'Zinc Oxide + Mugwort / Madecassoside', 'Soft satin; safe for post-clinic skin', 'Olive Young / Duty-Free'],
          ['Matte Pocket Sun Stick', 'Soft wax matrix + Silica / Green Tea', 'Zero-shine touch-up over powder/cushion', 'Olive Young / DAISO 5,000 KRW travel mini'],
        ],
        ja: [
          ['水分エッセンス（ケミカル）', '有機系フィルター＋白樺樹液・米エキス等', 'ツヤ感のある下地風・白浮きなし', 'オリーブヤング1+1／ロッテ免税店複数セット'],
          ['シカ・トーンアップ（混合）', '吸収剤＋散乱剤＋ツボクサ・パンテノール', '自然な血色補正・毛穴ふんわりカバー', 'MISSHA直営店／ロッテ免税店'],
          ['ノンケミカル（酸化亜鉛中心）', '酸化亜鉛＋ヨモギ・マデカッソシド', '落ち着いたセミマット・肌荒れ時にも', 'オリーブヤング／免税店'],
          ['サラサラ日焼け止めスティック', 'ワックス基盤＋シリカ・緑茶エキス', 'メイクの上からもテカリ防止・手が汚れない', 'オリーブヤング／ダイソー5,000ウォンミニ'],
        ],
        'zh-CN': [
          ['水感精华乳（纯化学）', '新型温和防晒剂 + 桦树汁 / 大米 / B5', '宛若水润保湿面霜，完全隐形', 'Olive Young 1+1 盒装 / 乐天免税店多支装'],
          ['积雪草润色防晒（物化结合）', '复合防晒剂 + 积雪草 / 烟酰胺', '自带柔和提亮修饰，可单涂出门', 'MISSHA 专卖店 / 乐天免税店'],
          ['温和纯物理防晒乳', '非纳米氧化锌 + 艾草 / 羟基积雪草苷', '清透柔焦哑光，医美或换季首选', 'Olive Young / 免税店'],
          ['控油便携防晒棒', '丝滑硅石基质 + 绿茶舒缓精萃', 'T 区定妆补涂不破坏底妆且不粘手', 'Olive Young / 大创 5,000 韩元便携款'],
        ],
        'zh-TW': [
          ['水潤精華防曬（化學性）', '新型輕薄濾劑＋樺木汁／稻米／維他命 B5', '如同保濕妝前乳，零泛白零油感', 'Olive Young 1+1 套盒／樂天免稅店多入組'],
          ['積雪草潤色防曬（物化混合）', '複合紫外線濾劑＋積雪草／泛醇', '自然粉嫩提亮，偽素顏防曬首選', 'MISSHA 門市／樂天免稅店'],
          ['非奈米純物理防曬乳', '氧化鋅＋艾草／積雪草苷', '微霧柔焦、適合極敏肌或雷射術後', 'Olive Young／免稅店'],
          ['清爽控油防曬棒', '絲滑吸附微粒＋綠茶修護精華', '戶外隨時補擦 T 字部位不溶妝不沾手', 'Olive Young／大創 5,000 韓元旅行款'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. Why Travelers Prioritize Original Korean SPF Formulations',
          body: 'Sunscreens sold domestically inside South Korea are regulated as functional cosmetics (기능성 화장품) by the Ministry of Food and Drug Safety (MFDS) and rely on next-generation broad-spectrum UV filters such as Uvinul A Plus, Uvinul T 150, Tinosorb S, and diethylamino hydroxybenzoyl hexyl benzoate paired with soothing skincare humectants. Unlike older heavy beach blocks that rely on greasy petroleum bases and leave gray chalky streaks across deeper skin tones, Korean daily SPF50+ PA++++ sunscreens feel like hydrating serums—doubling effortlessly as a luminous makeup base before applying cushion foundation in Seoul’s dry winters or humid summers.',
        },
        {
          heading: '2. Watery Essence Sunscreens vs. Tone-Up Hybrid Creams',
          body: 'Watery chemical essences formulated with Gangwon birch sap, Yeoju rice extract, glycerin, or niacinamide absorb cleanly into both dry and combination skin without pilling or tackiness, making them top repurchases at both Olive Young and Lotte Duty Free. Because these fluid emulsions spread thinly at a full two-finger dose, travelers stay more consistent with morning coverage during long walking itineraries across Bukchon and Seongsu. If you want mild complexion evening on brisk sightseeing mornings without wearing foundation, pick a hybrid cica or peach-beige tone-up sunscreen from MISSHA or road-shop skincare lines to gently blur pores and neutralize sallowness.',
        },
        {
          heading: '3. Safe Mineral Options for Sensitive or Post-Procedure Skin',
          body: 'Many visitors book facial laser, skin booster, Aqua Peel, or microneedling spa treatments in Gangnam or Myeongdong and require low-irritation UV protection immediately afterward while the stratum corneum barrier recovers. Pure non-nano Zinc Oxide mineral formulas enriched with Centella asiatica, madecassoside, allantoin, or heartleaf extract skip synthetic fragrance and drying denatured alcohol while minimizing eye-stinging and sweat run-off during outdoor walks. Keep an eye on Korean packaging cues such as “논나노 무기자차” (non-nano mineral) versus “유기자차” (chemical organic) or “혼합자차” (hybrid) right on front shelf labels.',
        },
        {
          heading: '4. Twin-Pack (1+1) Arbitrage & Mini Sun Sticks',
          body: 'Korean stores rarely discount flagship 50ml tubes permanently below official retail list price; instead, brands package two full-size 50ml tubes—or a 50ml bottle plus a 20ml travel cleanser—inside a “1+1 기획” promo sleeve costing roughly 1.3 times a single tube. On Lotte Duty Free, three-pack and four-pack family boxes reduce unit cost even further while staying untouched until departure airport pickup. For handbags and transit days, pack solid pocket sun sticks (including popular 5,000 KRW matte mini sticks sold at DAISO Korea) that slide over cushions cleanly without messing up your fingers or eating into liquid allowances.',
        },
        {
          heading: '5. Preventing Pilling & Packing Multi-Packs Through Security',
          body: 'If sunscreen ever rolls into tiny flakes beneath concealer or foundation, cut back sticky carbomer-heavy gel serums underneath and allow three full minutes for sunscreen film formation before blending base makeup. Check the tube size before clearing Incheon Airport security: virtually all individual Korean facial sunscreens weigh 40ml to 50ml (around 1.35 to 1.7 fl oz), well inside the 100ml single-container cap. You can place one open tube in your clear 1-liter carry-on pouch for flight touch-ups while keeping sealed multi-packs packed inside checked luggage.',
        },
      ],
      ja: [
        {
          heading: '1. 韓国国内版の「機能性化粧品」日焼け止めが選ばれる理由',
          body: '韓国国内で流通する日焼け止めは食品医薬品安全処（MFDS）の機能性化粧品基準に基づき、きしみ感や白浮きを抑えた次世代フィルターと美容保湿成分を両立しています。海用の重いクリームとは異なり、スキンケア乳液のように軽く伸びるため、そのまま化粧下地としてクッションファンデを重ねられるのが人気の理由です。',
        },
        {
          heading: '2. 水分エッセンス派 vs シカ・トーンアップ兼用派の選び方',
          body: '白樺樹液や米エキス配合のケミカル水分UVは、重ねてもベタつかず肌色を問わず自然になじむためリピーターが多いジャンルです。一方、ノーファンデで軽く肌悩みをぼかしたい旅行日の朝には、ツボクサ（シカ）やヨモギ配合のトーンアップUVがくすみを払って便利です。',
        },
        {
          heading: '3. 美容医療後やゆらぎ肌向けのノンケミカル処方',
          body: '江南や明洞でレーザーや肌管理を受けた後の旅行者は、酸化亜鉛ベースで無香料・エッセンシャルオイルフリーの純物理タイプ（ノンケミカル）を選ぶと目がしみにくく安心です。マデカッソシド配合の鎮静処方なら乾燥や赤みが出やすい時でも快適に保護できます。',
        },
        {
          heading: '4. 1+1企画セット＆機内液体制限に引っかからないサンスティック',
          body: '韓国の店頭では単品値下げよりも「1+1（本品2本入り）」で実質半額近くになる企画パックが主流です。また固形タイプのサンスティック（ダイソーの5,000ウォン帯ミニ版も人気）なら機内持ち込み液体物（100ml制限）の枠を使わずに日中の塗り直しが可能です。',
        },
        {
          heading: '5. ベースメイクとのモロモロ防止＆パッキングのコツ',
          body: '朝に水分ジェルを塗りすぎると日焼け止めとファンデが混ざってモロモロが出やすくなります。スキンケア後2〜3分置き、UVを均等に伸ばしてからベースを重ねるのが綺麗に仕上がるコツです。40〜50mlチューブなら1リットル透明袋にも余裕で収まります。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 为什么游客都爱在韩国本地囤“原版韩系防晒”',
          body: '韩国本土药妆与免税渠道销售的防晒需经韩国食品医药品安全处（MFDS）功能性防晒备案，采用成膜轻透的新型广谱防晒剂与高比例植萃保湿基质。涂抹体感接近清爽保湿乳液，几乎没有油膜感或泛白感，直接兼任早八出门的妆前乳也毫无负担。',
        },
        {
          heading: '2. 水感化学防晒 vs 积雪草提亮防晒怎么选',
          body: '日常通勤、偏好素颜透亮感的人群首选桦树汁、稻米水感化学防晒，轻薄隐形不假白，在 Olive Young 与乐天免税店常年稳居回购前排；若清晨急着出行想顺便匀亮肤色，可选用带温和润色微粒的积雪草或艾草物化结合防晒，一步省下隔离步骤。',
        },
        {
          heading: '3. 首尔医美项目后与极敏肌专用温和物理款',
          body: '不少旅客会专程去江南、明洞体验水光或光电皮肤管理，术后数日急需零刺激防晒护体。此时请锁定纯非纳米氧化锌体系、无香精、无酒精的高耐受纯物理防晒乳，同时规避熏眼与泛红风险。',
        },
        {
          heading: '4. 利用 1+1 双支套组与不占液体限额的防晒棒',
          body: '韩系防晒较少单支五折降价，反而全年流行“50ml + 50ml 企划盒”变相省预算。此外不妨备上一支固体防晒棒（大创也常推出 5,000 韩元平价随身款），无需占用随身 100ml 液体额度，逛街补涂不花妆也不用洗手。',
        },
        {
          heading: '5. 防晒防搓泥小技巧与登机行李打包注意',
          body: '如果涂完防晒拍气垫总起屑，建议先减少叠涂高粘稠卡波姆凝胶精华，并在涂防晒后等待两三分钟让成膜剂稳定再上妆。主流单支正装大多仅 40ml–50ml，不仅轻松放入登机透明袋，买多盒套组直接封箱托运也极为轻便。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 韓國本地原裝「機能性防曬」究竟贏在哪裡',
          body: '韓國境內上架的防曬均須通過食品醫藥品安全處（MFDS）機能性標準檢驗，常結合新型廣譜紫外線濾劑與保養級舒緩植萃。最大優勢在於如輕乳液般一抹化水、不咬皮膚且零泛白，上臉後可直接作為氣墊粉餅的妝前保濕打底。',
        },
        {
          heading: '2. 水感化學防曬 vs 積雪草潤色防曬挑選對照',
          body: '偏好無妝感或深淺膚色都想零色差的人，選購樺木汁、稻米萃取的水感化學防曬最穩妥；若希望早上趕景點能順便自然提亮氣色、模糊毛孔，則推薦選擇積雪草或艾草舒緩潤色款，一瓶兼顧防護與素顏霜效果。',
        },
        {
          heading: '3. 醫美微整術後或極敏肌的純物理防曬守則',
          body: '不少旅客會在首爾安排雷射或肌膚護理療程，術後皮膚屏障脆弱時建議選購非奈米氧化鋅配方、無香精無酒精的純物理防曬乳，兼顧高防護與溫和親膚，白天戶外走動也比較不怕流汗熏眼。',
        },
        {
          heading: '4. 聰明鎖定 1+1 雙入盒與不佔液體額度的防曬棒',
          body: '韓國藥妝最常推出 50ml+50ml 雙支組或免稅多入箱，平均單支價格通常比單買優惠兩至三成以上；搭配固體防曬棒（大創 5,000 韓元平價款也很熱門），登機完全不佔 100ml 液體袋配額，補擦也不沾手。',
        },
        {
          heading: '5. 避免妝前起屑搓泥與隨身登機收納訣竅',
          body: '若防曬總容易與底妝打架搓泥，記得簡化前序濃稠凝膠保養，並靜待防曬均勻成膜約兩到三分鐘後再輕拍氣墊。多數單支韓系臉部防曬容量為 40～50ml，不論單支隨身帶上飛機或整盒放進託運行李都相當省空間。',
        },
      ],
    },
  },
  {
    slug: 'vt-reedle-shot-daiso-vs-olive-young',
    publishedAt: '2026-11-09',
    updatedAt: '2026-12-10',
    sources: [DAISO_BEAUTY_SOURCE, OLIVE_YOUNG_GLOBAL_SOURCE, LOTTE_DFS_BEAUTY_SOURCE],
    category: 'Ingredient Guide',
    readingMinutes: 4,
    title: {
      en: 'VT Reedle Shot Guide: DAISO vs. Olive Young Strengths',
      ja: 'VT リードルショット徹底比較：ダイソー3,000ウォン版とオリヤン通常版の違い',
      'zh-CN': 'VT 微晶精华怎么买：韩国大创平价袋装与 Olive Young 正装全对比',
      'zh-TW': 'VT 老虎微晶精華攻略：韓國大創袋裝試用與 Olive Young 正貨強度比較',
    },
    summary: {
      en: 'Compare DAISO’s 3,000–5,000 KRW 6-stick Reedle Shot pouches against full 50ml Olive Young bottles, decode 100/300/700 spicule strengths, and build a safe traveler routine.',
      ja: 'ダイソー限定VTリードルショット（50/100/300/500の使い切りパウチ）とオリーブヤング通常ボトル50mlのコスパ・成分・選び方を解説します。',
      'zh-CN': '实测对比韩国大创 3,000 韩元 VT 微晶 6 支便携袋装与 Olive Young 50ml 正装性价比，详解 50/100/300/700 强度分级与敏感肌用法。',
      'zh-TW': '詳細比對韓國大創 3,000 韓元 VT 微晶 6 入體驗條與 Olive Young 50ml 正貨差異，教你秒懂 50/100/300/700 強度挑選與術後避雷守則。',
    },
    keyTakeaways: {
      en: [
        'Test skin tolerance cheaply first with 3,000 KRW (6 x 2ml = 12ml) DAISO pouch packs before buying a 30,000+ KRW full 50ml bottle.',
        'Decode strength numbers by frequency: Reedle Shot 100 works nightly as Step Zero, 300 goes every 3 days, and 700 is reserved for once-weekly intensive smoothing.',
        'Expect a brief prickly tingle upon gentle pressing—never rub harshly, pair with hyaluronic or Cica soothing moisture right after, and skip exfoliating acids on the same night.',
        'Switch to 50ml Olive Young duo sets or Lotte Duty Free bundles once you know your preferred strength and line (original Cica, Collagen, Vita-Light, or PDRN).',
      ],
      ja: [
        'まずはダイソーの3,000ウォン（2ml×6包＝計12ml）小分けパウチで肌の相性を試し、合えば50ml現品へ移行するのが最も失敗しない方法。',
        '番号は使用頻度の目安：100は毎日の導入美容液、300は3日に1回、700は週1回のスペシャルケア用として段階的に選ぶ。',
        '塗布時は擦らず手のひらで軽くプレスしてチクチク感を確認し、直後にヒアルロン酸やシカ保湿を重ねてピーリング類・美顔器との併用を避ける。',
        '自分に合う濃度（基本シカ・コラーゲン・ビタ・PDRN等）が定まったら、オリーブヤング企画セットや免税店で大容量を買うとさらに割安。',
      ],
      'zh-CN': [
        '首次尝试优先去大创买 3,000 韩元 6 条便携装（共 12ml），低成本确认耐受后再去药妆店入正装，大幅降低踩雷风险。',
        '数字代表微针密度与频率：50/100 适合晚间日常第一步打底，300 约三天一次，700 仅限每周一次高阶角质平滑。',
        '上脸有轻微酥麻针感属于正常物理体感，只需轻按吸收后立即补足透明质酸或积雪草保湿，并避开同晚叠加酸类与家用美容仪。',
        '测出最适合自己的系列（经典积雪草、胶原、维 C 亮肤或 PDRN）后，回头在 Olive Young 企划装或免税店买大瓶最省成本。',
      ],
      'zh-TW': [
        '新手建議先買韓國大創 3,000 韓元（2ml×6 條，共 12ml）體驗袋裝測試臉部耐受度，確認適應再入手 50ml 正貨最穩妥。',
        '瓶身數字對應使用週期：50／100 作為日常晚間洗臉後第一步，300 約每三天用一次，700 則建議每週最多一次集中煥膚。',
        '輕拍時有微刺感屬自然現象，切忌反覆搓揉，之後立即補上積雪草或神經醯胺保濕乳，並與高濃度酸類或美容儀錯開使用。',
        '鎖定命定系列（原版積雪草、膠原、維他或 PDRN）後，再到 Olive Young 搶購 1+1 企劃包或免稅店大瓶組合換算最超值。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'VT Reedle Shot Options: DAISO Travel Sticks vs. Olive Young Flagship Bottles',
        ja: 'VTリードルショット 購入チャネル＆強度別の比較表',
        'zh-CN': 'VT 微晶精华不同通道版本与强度梯度对比',
        'zh-TW': 'VT 微晶精華各通路規格與微針強度分級比較',
      },
      columns: {
        en: ['Version / Channel', 'Pack Size & Price Tier', 'Ideal Frequency', 'Traveler Recommendation'],
        ja: ['製品バージョン／販路', '容量・価格帯目安', '推奨ペース', '旅行者への選び方'],
        'zh-CN': ['版本与渠道', '容量及常见价格', '建议使用频率', '旅客购买建议'],
        'zh-TW': ['版本與通路', '包裝容量與價位帶', '建議使用頻率', '旅途選購心法'],
      },
      rows: {
        en: [
          ['DAISO S1/S2 Pouches (50 / 100 / 300)', '6 x 2ml sticks (12ml) · ~3,000–5,000 KRW', 'Test 100 nightly / 300 every 3 nights', 'Hygienic TSA-friendly sticks; great souvenir stash'],
          ['Olive Young Mild 50 / Classic 100 Bottle', '50ml pump · ~28,000–34,000 KRW', 'Daily Step Zero (evening preferred)', 'Go-to everyday booster if skin tolerates spicules well'],
          ['Olive Young / DFS 300 & 700 Bottles', '30ml–50ml · ~38,000–56,000 KRW', 'Every 3 days (300) / Weekly (700)', 'Targeted pore texture refinement; start slow after flights'],
          ['DAISO Targeted Lines (Collagen / PDRN)', '6 x 2ml pouch · ~3,000–5,000 KRW', 'Evening alternating with barrier cream', 'Zero-commitment way to try trendy actives under $4'],
        ],
        ja: [
          ['ダイソー小分けパウチ（50 / 100 / 300等）', '2ml×6包（計12ml）・約3,000〜5,000ウォン', '100は毎日／300は3日に1回お試し', '衛生的で機内OK、お土産や肌テストに最適'],
          ['オリヤン 50・100 フルボトル', '50mlポンプ・約28,000〜34,000ウォン', '毎晩の洗顔直後（ステップ0）', 'チクチク感に慣れた後の継続本品として'],
          ['オリヤン・免税店 300・700 ボトル', '30〜50ml・約38,000〜56,000ウォン', '300は3日おき／700は週1回', '毛穴やキメの集中ケア向け（帰国後からが安心）'],
          ['ダイソー限定（コラーゲン／PDRN等）', '2ml×6包・約3,000〜5,000ウォン', '夜のみ、高保湿クリームと併用', '4ドル以下で話題成分を気軽に試せる'],
        ],
        'zh-CN': [
          ['大创 6 条装体验袋（50/100/300）', '2ml × 6 条共 12ml · 约 3,000–5,000 韩元', '100 晚间试涂 / 300 隔三日测敏', '卫生轻便免托运，送闺蜜或自用试敏首选'],
          ['Olive Young 温和 50 / 经典 100 正装', '50ml 泵瓶 · 约 28,000–34,000 韩元', '每日晚间洁面后第一步促吸收', '确认皮肤耐受后回购大瓶企划更实惠'],
          ['Olive Young / 免税店 300 & 700 加强版', '30–50ml 泵瓶 · 约 38,000–56,000 韩元', '300 三天一次 / 700 每周一次', '适合耐受健康肌重点平滑鼻翼毛孔纹理'],
          ['大创联动版（胶原 / PDRN / 维 C 等）', '2ml × 6 条 · 约 3,000–5,000 韩元', '夜间搭配神经酰胺修护霜交替用', '不到 4 美元无痛体验热门护肤新概念'],
        ],
        'zh-TW': [
          ['大創 6 入體驗條（50/100/300 等）', '2ml × 6 條共 12ml · 約 3,000～5,000 韓元', '100 夜間試擦／300 隔三天測試', '衛生封口不佔液體限額，新手試錯成本最低'],
          ['Olive Young 溫和 50 / 原版 100 正貨', '50ml 壓瓶 · 約 28,000～34,000 韓元', '每晚洗臉後第一步導入精華', '確定耐受且無刺激泛紅後回購禮盒組'],
          ['Olive Young / 免稅店 300 & 700 進階版', '30～50ml · 約 38,000～56,000 韓元', '300 每三天一次／700 每週一次', '適合老手針對粗大毛孔與肌理重點調理'],
          ['大創聯名延伸款（膠原／PDRN／維他）', '2ml × 6 條 · 約 3,000～5,000 韓元', '夜間搭配高保濕修護乳霜交替使用', '約百元台幣出頭就能無痛追到韓國最新潮流'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. What Makes Reedle Shot So Viral Across DAISO & Olive Young?',
          body: 'VT Cosmetics turned micro-spicule technology—hydrolyzed sponge spicules coated with soothing Centella asiatica extract (Cica Reedle)—into one of Korea’s biggest beauty sensations. Rather than staying exclusive to high-end skincare boutiques, VT launched pocket-sized 6-stick packs at DAISO Korea alongside full 50ml bottles at Olive Young and duty-free counters, allowing first-time visitors to test micro-channel absorption for under $4.',
        },
        {
          heading: '2. DAISO 6-Stick Pouches vs. Olive Young 50ml Bottles on Cost & Formula',
          body: 'Inside flagship DAISO Korea stores across Myeongdong, Hongdae, and Gangnam, 6 x 2ml packets (12ml total) retail for roughly 3,000 KRW (about 250 KRW per ml)—making four DAISO packs match a full-size 48ml–50ml bottle in usable volume while remaining individually sealed and hygienic for sterile hotel travel and weekend flights. Note that DAISO exclusively carries S1/S2 portable pouch assortments—including original Cica 50/100/300 plus 5,000 KRW Collagen, Vita-Light, and PDRN Reedle Shot companions—while Olive Young and Lotte Duty Free bottles add convenient airless pumps, higher-strength 700/1000 editions, and bundled sheet masks or mini Reedle creams inside seasonal 1+1 sets.',
        },
        {
          heading: '3. Decoding Strength Tiers: 50, 100, 300, and 700',
          body: 'Strength numbers printed prominently on every sleeve indicate spicule concentration and recommended recovery spacing. Mild Reedle Shot 50 and classic Reedle Shot 100 fit calm nightly “Step Zero” application right after towel-drying so watery toners, hyaluronic serums, and panthenol ampoules soak in evenly without pilling. Reedle Shot 300 steps up spicule intensity for nose-and-cheek pore texture refinement every three evenings, whereas concentrated 700 packs intense spicule density best kept strictly to once a week after your skin barrier proves calm and resilient.',
        },
        {
          heading: '4. Proper Technique & Combinations to Avoid While Traveling',
          body: 'Always apply Reedle Shot directly to clean, dry skin with gentle pressing palms instead of rubbing back and forth. Follow promptly with hydrating panthenol, ceramide, or PDRN moisture—never mix high-dose AHAs, BHAs, retinoids, LED masks, or sonic cleansing devices during the same evening. Wait at least two weeks after recent Seoul dermatology laser sessions before reintroducing micro-spicules.',
        },
        {
          heading: '5. How to Stock Up Smartly Before Flying Home',
          body: 'Grab one or two DAISO 100 or PDRN trial pouches on your very first evening in Seoul so you can check overnight skin comfort in your hotel room. If your skin wakes up smooth and un-irritated, use Olive Young Big Sale sets or your departure Lotte Duty Free order to pick up full 50ml pumps and travel-friendly collagen hydrogel masks as companion steps.',
        },
      ],
      ja: [
        {
          heading: '1. ダイソーとオリヤン両方で大ヒットした「リードルショット」とは',
          body: 'VTコスメティックスが展開する天然マイクロニードル（ツボクサエキス配合の美容針成分「CICA REEDLE」）は、角質層まで潤いの道筋を作る導入美容液として韓国土産の大定番となりました。現品ボトルだけでなく、ダイソー専売の使い切り6包パウチが3,000〜5,000ウォンで登場したことで旅行者にも一気に広まりました。',
        },
        {
          heading: '2. ダイソー小分け版とオリヤン50ml現品のコスパ＆違い',
          body: 'ダイソーのパウチ版は2ml×6包（計12ml）で3,000ウォン前後と手頃で、毎回清潔に開封できるため短期旅行の携帯にも向いています。一方、オリーブヤングや免税店の50mlボトルはプッシュ式で使いやすく、高濃度の700番やクリーム・マスク付きの企画セットなど選択肢が豊富です。',
        },
        {
          heading: '3. 失敗しない強度番号（50 / 100 / 300 / 700）の選び方',
          body: '番号が上がるほど美容針の含有量が増えます。初めての方や乾燥しがちな旅先は50または100を夜の洗顔直後（ステップ0）に。肌にハリや毛穴の凹凸感を集中ケアしたい中級者は300を3日おきに使い、700は健康な肌状態で週1回のスペシャルケアに留めるのが基本ルールです。',
        },
        {
          heading: '4. 旅行中に守るべき塗り方とNG組み合わせ',
          body: '乾いた洗顔後の肌に指先で優しくプレスするように広げ、ゴシゴシ摩擦を与えないのがポイントです。直後にヒアルロン酸やセラミドの保湿をしっかり入れましょう。AHA・BHA・レチノール・LED美顔器との同日併用や、韓国でのレーザー美容施術直後の使用は控えてください。',
        },
        {
          heading: '5. 韓国旅行で賢くまとめ買いするタイミング',
          body: 'ソウル到着初日にダイソーで100番のパウチを購入してホテルで1〜2晩試せば、肌に合わないリスクを最小化できます。心地よく使えたら帰国前にオリーブヤングの企画セットやロッテ免税店で現品ボトルやコラーゲンマスクを追加するのが最も賢い買い方です。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 为什么 VT 微晶精华在韩国大创与 Olive Young 双双卖爆',
          body: 'VT 将天然海绵微针包裹积雪草舒缓精萃的“CICA REEDLE”技术做到极低门槛：既有 Olive Young 与免税店主力售卖的 50ml 泵压正装，也针对韩国大创专门推出 3,000–5,000 韩元的 6 条装铝箔小包装，让各国旅客花不到四美元就能安心尝鲜。',
        },
        {
          heading: '2. 大创袋装体验条与 Olive Young 正装瓶的核心差异',
          body: '大创 2ml × 6 条（共 12ml）每支独立充氮封口，卫生且单次用量精确，非常适合飞行转机与带给亲友作为平价尝鲜伴手礼；而 Olive Young 与免税店正装提供完整防回流按压泵，还拥有更高梯度的 700 加强版及加赠棉片面膜的企划套组。',
        },
        {
          heading: '3. 快速读懂微晶强度梯度：50、100、300 与 700',
          body: '瓶身数字越大，微针密集度与间隔周期越长。温和型 50 与经典型 100 适合皮肤耐受正常的人作为夜间洗脸后“第 0 步”每天使用；300 建议每隔三天使用一次平滑毛孔质感；而高能型 700 仅推荐给角质健康者作每周一次强效调理。',
        },
        {
          heading: '4. 旅途中避踩泛红红线的正确手法与禁忌',
          body: '涂抹时用指腹轻轻按压贴合皮肤即可，不要来回大力揉搓，并第一时间接续玻尿酸、B5 或神经酰胺面霜锁水。使用当晚务必停用高浓度果酸、水杨酸、A 醇及导入仪；若刚做过首尔光电皮肤管理，至少间隔两周再恢复使用。',
        },
        {
          heading: '5. 最稳妥的首尔试用与囤货动线',
          body: '建议刚到韩国第一晚先在大创花三千韩元拿一袋 100 型或 PDRN 联动款在酒店试两晚。如果第二天上妆服帖且无任何刺痒泛红，临行前再去 Olive Young 蹲折扣企划盒或在免税店打包大容量正装。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. VT 微晶精華為何同時稱霸大創與 Olive Young 榜單',
          body: 'VT 將積雪草包覆天然海綿微針的「CICA REEDLE」吸收導入技術做到親民普及：不僅在 Olive Young 與免稅店販售 50ml 壓頭正裝，更針對韓國大創開發 3,000～5,000 韓元的 6 入體驗條，大幅降低觀光客試錯成本。',
        },
        {
          heading: '2. 韓國大創袋裝試用與 Olive Young 正貨優缺點對照',
          body: '大創每袋含 2ml × 6 條（合計 12ml），單條鋁箔封口乾淨衛生又好分送姊妹伴手禮；Olive Young 與免稅店正貨則搭載真空按壓瓶身，不僅選擇涵蓋最高濃度 700 號，大促時也常附贈面膜或小容量保濕霜。',
        },
        {
          heading: '3. 迅速判別微針強度數字：50、100、300 與 700',
          body: '數字代表微針濃度與建議間隔天數。50（溫和款）與 100（經典款）可作為每晚洗臉後第 0 步驟幫助後續保濕吸收；300 建議每隔三天使用一次強化細緻感；700 密度極高，僅建議健康耐受肌每週使用一次即可。',
        },
        {
          heading: '4. 正確輕拍手法與旅途中不可同晚疊加的保養品',
          body: '潔顏擦乾臉部後取適量「輕輕按壓」幫助導入，切記不要過度畫圈摩擦，接著馬上補擦玻尿酸或神經醯胺修護乳霜舒緩。同一晚請避免搭配高濃度果酸、水楊酸、A 醇與家用美容儀，剛做完醫美雷射者請至少休養兩週再啟用。',
        },
        {
          heading: '5. 初訪首爾最零風險的「先試後囤」策略',
          body: '抵達首爾頭兩天先去大創花 3,000 韓元買一包 100 號或聯名款回飯店試擦兩晚；確認早晨皮膚透亮滑嫩、上妝不反黑或泛紅，回國前再去 Olive Young 或免稅店掃貨雙瓶正裝禮盒剛剛好。',
        },
      ],
    },
  },
];
