import type { GuideArticle } from './guides';
import {
  INCHEON_DUTY_FREE_SOURCE,
  INCHEON_TAX_REFUND_SOURCE,
  INCHEON_TRANSFER_SOURCE,
  KOREA_TAX_REFUND_SOURCE,
} from './guide-sources';

export const GUIDE_ARTICLES_PART1: GuideArticle[] = [
  {
    slug: 'seoul-beauty-districts-myeongdong-hongdae-seongsu',
    publishedAt: '2026-11-08',
    updatedAt: '2026-11-30',
    sources: [KOREA_TAX_REFUND_SOURCE],
    category: 'Travel Guide',
    readingMinutes: 4,
    title: {
      en: 'Seoul K-Beauty Shopping Districts: Myeongdong vs. Hongdae vs. Seongsu',
      ja: 'ソウル韓国コスメ買い物エリア比較：明洞・弘大・聖水（ソンス）どこに行くべき？',
      'zh-CN': '首尔美妆购物商圈全对比：明洞、弘大与圣水洞怎么选？',
      'zh-TW': '首爾美妝購物商圈全對比：明洞、弘大與聖水洞怎麼逛？',
    },
    summary: {
      en: 'Choose the right Seoul neighborhood for your beauty haul—from duty-free giants in Myeongdong to trendy indie pop-ups in Seongsu.',
      ja: '明洞の大型店・免税店、弘大のプチプラ店、聖水のトレンドポップアップまで目的別のおすすめエリアを案内します。',
      'zh-CN': '从明洞大型免税旗舰店、弘大平价美妆街到圣水洞独立品牌快闪店，帮你按行程高效扫货。',
      'zh-TW': '從明洞大型免稅旗艦店、弘大平價美妝街到聖水洞獨立品牌快閃店，幫你按行程高效掃貨。',
    },
    keyTakeaways: {
      en: [
        'Anchor gift runs and duty-free browsing in Myeongdong between 10:30 AM and 2:00 PM before tour groups pack the main street.',
        'Visit Seongsu-dong Tuesday through Thursday afternoons to explore indie fragrance bars and pop-ups without weekend queues.',
        'Save Hongdae for evening shopping after 7:00 PM—its beauty stores and DAISO branches stay open until 10:30–11:00 PM near the AREX airport line.',
        'Keep your physical passport handy across all three districts to ask participating stores for immediate VAT refunds on 15,000 to under 1,000,000 KRW receipts.',
      ],
      ja: [
        '明洞は団体客が増える前の10:30〜14:00に回ると、ダイソー12階建て店や路面店の人気在庫が見つけやすい。',
        '聖水洞のポップアップや体験型ショップは、週末の待ち時間を避けて火〜木曜日の午後に訪れるのが快適。',
        '弘大は22:30〜23:00頃まで営業する店舗が多く、空港鉄道AREX利用時の夜ショッピングに最適。',
        'どのエリアでも1回15,000ウォン以上・1,000,000ウォン未満の会計で即時還付を受けられるようパスポート原本を携帯する。',
      ],
      'zh-CN': [
        '明洞建议安排在上午 10:30 至 14:00 逛店，避开傍晚旅行团高峰并抢先挑选大创补货单品。',
        '圣水洞适合周二至周四下午前往，错开周末快闪店长队，从容体验独立香氛与定制试色吧。',
        '弘大周边门店营业至 22:30–23:00 且直通机场快线 AREX，适合安排在晚餐后的夜间采购。',
        '无论前往哪个商圈，都随身携带护照原件，以便在参与门店单笔满 15,000 韩元且低于 1,000,000 韩元时确认即时退税。',
      ],
      'zh-TW': [
        '明洞推薦於上午 10:30 至 14:00 造訪，避開傍晚人潮並趁大創補貨後搶先挑選熱門單品。',
        '聖水洞建議安排週二至週四下午前往，省去週末快閃店排隊時間，悠閒體驗小眾香氛與試妝。',
        '弘大商圈多數門市營業至 22:30～23:00 且直達機場快線 AREX，最適合晚餐後夜逛補貨。',
        '三個商圈皆建議隨身攜帶護照正本，於合作門市單筆滿 15,000 韓元且低於 1,000,000 韓元時確認即時退稅資格。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'Seoul K-Beauty Districts Compared',
        ja: 'ソウル3大コスメ買い物エリア比較表',
        'zh-CN': '首尔三大美妆商圈对比表',
        'zh-TW': '首爾三大美妝商圈比較表',
      },
      columns: {
        en: ['District & Subway', 'Best Hours', 'Store Mix', 'Ideal Shopper'],
        ja: ['エリア・最寄り駅', 'おすすめの時間帯', '店舗の特徴', '向いている旅行者'],
        'zh-CN': ['商圈与地铁站', '最佳逛街时段', '店铺类型特点', '最适合人群'],
        'zh-TW': ['商圈與捷運站', '最佳逛街時段', '門市型態特色', '最適合旅客'],
      },
      rows: {
        en: [
          ['Myeongdong (Line 4 Myeongdong / Line 2 Euljiro 1-ga)', '10:30 AM – 2:00 PM', 'Lotte Duty Free Main, 12-floor DAISO, multilingual flagships', 'First-time visitors & bulk gift buyers'],
          ['Seongsu-dong (Line 2 Seongsu)', 'Tue–Thu 1:00 PM – 4:00 PM', 'Indie skincare labs, scent bars, limited pop-ups', 'Repeat visitors & niche fragrance fans'],
          ['Hongdae (Line 2 / AREX Hongik Univ.)', '7:00 PM – 10:30 PM', 'Late-night trend shops, budget tools, sheet mask bundles', 'Night owls & budget-conscious travelers'],
        ],
        ja: [
          ['明洞（4号線 明洞駅 / 2号線 乙支路入口駅）', '10:30〜14:00', 'ロッテ免税店本店、12階建てダイソー、多言語旗艦店', '初訪韓・お土産まとめ買い派'],
          ['聖水（2号線 聖水駅）', '火〜木 13:00〜16:00', '新興スキンケア旗艦店、香水バー、限定ポップアップ', 'リピーター・最新トレンド＆香り重視派'],
          ['弘大（2号線・空港鉄道 弘大入口駅）', '19:00〜22:30', '深夜営業のプチプラ店、トレンド彩りコスメ、マスク', '日中観光派・高コスパ重視の旅行者'],
        ],
        'zh-CN': [
          ['明洞（4号线明洞站 / 2号线乙支路入口站）', '10:30 – 14:00', '乐天免税店总店、12层大创、多语言品牌旗舰店', '首次赴韩与集中采买伴手礼旅客'],
          ['圣水洞（2号线圣水站）', '周二至周四 13:00 – 16:00', '新锐护肤概念店、调香馆、周末快闪店', '多次访韩与喜欢小众香氛体验旅客'],
          ['弘大（2号线 / 机场快线弘大入口站）', '19:00 – 22:30', '营业至深夜的美妆连锁、平价工具与趋势彩妆', '白天跑景点与高性价比夜逛旅客'],
        ],
        'zh-TW': [
          ['明洞（4號線明洞站 / 2號線乙支路入口站）', '10:30 – 14:00', '樂天免稅店總店、12層大創、多語系品牌旗艦店', '首次訪韓與大量採購伴手禮旅客'],
          ['聖水洞（2號線聖水站）', '週二至週四 13:00 – 16:00', '話題新銳保養概念店、香氛酒吧、限定快閃', '回訪旅客與偏好設計感小眾品牌者'],
          ['弘大（2號線 / 機場快線弘大入口站）', '19:00 – 22:30', '夜間營業美妝門市、平價刷具與潮流彩妝', '白天排滿景點與預算型夜逛旅客'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. Myeongdong: One-Stop Convenience & Multilingual Staff',
          body: 'Myeongdong remains the easiest hub for first-time visitors, with Lotte Duty Free Main Store, multi-story MISSHA and olive-toned brand flagships, and a 12-story DAISO branch all within a ten-minute walk. Almost every major storefront employs English-, Japanese-, and Mandarin-speaking staff and features Tax Free signage so you can confirm immediate passport refunds (on eligible receipts from 15,000 to under 1,000,000 KRW) right at checkout. Because competing stores sit side by side along the same pedestrian lanes, you can compare 1+1 promotions, complimentary sample pouches, and luggage-friendly wrapping within minutes.',
        },
        {
          heading: '2. Seongsu: Indie Flagships, Fragrance Bars & Pop-Ups',
          body: 'Often called the Brooklyn of Seoul, Seongsu-dong is packed with architectural flagship stores, customizable lip tint bars, hand-wash sinks for testing scented creams, and limited-edition weekend pop-ups. While steep bundle discounts are rarer than in Myeongdong, Seongsu excels for discovering emerging Korean skincare labs in calm, gallery-like interiors. Many pop-ups offer exclusive mini vials or canvas pouches when you reserve ahead or follow official channels, with single gifts typically priced between 15,000 and 45,000 KRW.',
        },
        {
          heading: '3. Hongdae: Late-Night Shopping & Budget Youth Picks',
          body: 'If your daytime itinerary is packed with palaces, Hanok villages, or day tours, Hongdae is the smartest neighborhood for beauty shopping after dinner. Cosmetic boutiques and DAISO outlets near Hongik University Station Exits 8 and 9 commonly stay open until 10:30 or 11:00 PM, stocking fast-moving lip tints, 1,000–3,000 KRW makeup puffs, lash fixers, and affordable sheet-mask multi-packs. Because the district connects directly to Incheon Airport via the AREX line and offers plenty of station coin lockers, it also doubles as a stress-free base on your final evening.',
        },
        {
          heading: '4. Subway Transit & Best Time of Day to Visit Each Hub',
          body: 'Visit Myeongdong via Line 4 (Myeongdong Station) or Line 2 (Euljiro 1-ga) between 10:30 AM and 2:00 PM before tour groups crowd the lanes and popular DAISO beauty shelves empty out. Ride Line 2 to Seongsu Station on weekday afternoons (Tuesday through Thursday, 1:00–4:00 PM) to skip 40-minute weekend pop-up lines, and wear comfortable sneakers since Seongsu boutiques are spread across side alleys—note that smaller indie studios sometimes close on Mondays. Save Hongdae for 7:00 PM onward when street performances and late-night retail are at their liveliest.',
        },
        {
          heading: '5. Neighborhood Matching by Traveler Profile',
          body: 'First-time visitors buying gifts for family and coworkers should anchor their haul in Myeongdong for multilingual staff, immediate tax-free checkout, and downtown duty-free counter access. Repeat Seoul travelers hunting aesthetic hand creams or emerging labs will enjoy Seongsu most, while night-owl shoppers can split a three-day itinerary cleanly: pick up travel masks in Hongdae on night one, browse Seongsu pop-ups on afternoon two, and finalize duty-free sets and gifts in Myeongdong before packing.',
        },
      ],
      ja: [
        {
          heading: '1. 明洞：免税店と大型フラッグシップが集結する王道エリア',
          body: 'ロッテ免税店本店や12階建ての大型ダイソー、ミシャ・オリーブヤングの旗艦店が徒歩10分圏内に密集しており、初めての韓国旅行でも迷わず効率よく買い回れます。日本語対応スタッフや、パスポート原本の提示で条件を満たす会計（1回15,000ウォン以上・1,000,000ウォン未満）に即時還付を受けられる対象店舗が多く、1,000〜5,000ウォンのプチプラ雑貨から数万ウォンの機能性美容液まで、同じ通りで価格やおまけのサンプル数、1+1企画を比較しながら選べるのが最大のメリットです。さらに明洞駅近くの主要路面店では、購入金額に応じたシートマスクの無料進呈やスーツケースに詰めやすい化粧水パウチの特典も充実しており、短時間で大量のギフトを揃える際に重宝します。また瓶入りアイテムには緩衝材を二重に巻いてくれる店舗も多く、持ち帰り時の破損対策も万全です。',
        },
        {
          heading: '2. 聖水（ソンス）：最新トレンド発信地＆体験型ショップ',
          body: '聖水洞には感度の高い新興ブランドの路面店や期間限定ポップアップストアが次々とオープンしています。明洞のような派手な割引イベントは少なめですが、落ち着いたギャラリー風空間でじっくりテスターを試せたり、カスタムリップやキーリング作り、肌診断に基づいたサンプル処方などの体験が楽しめたりします。SNSフォローや事前予約で限定ミニサイズやオリジナルポーチがもらえる企画も多く、15,000〜45,000ウォン前後の洗練されたギフト探しにも最適です。石鹸やハンドクリームなど香りが主役のアイテムは、店内の洗い場や試香カードで実際の香り立ちを確かめながら選べるため失敗がありません。限定パッケージは午前中に売り切れることもあるので早めの訪問が安心です。',
        },
        {
          heading: '3. 弘大（ホンデ）：夜遅くまで開いている高コスパエリア',
          body: '日中は景福宮などの観光やカフェ巡りで忙しい方には、夜22時半〜23時頃まで営業している店舗が多い弘大入口駅8〜9番出口周辺がおすすめです。若者向けのトレンド彩りコスメや500〜3,000ウォンの高コスパパフ・ブラシ類、1枚1,000ウォン台から買える大容量シートマスクセットが豊富に揃っており、夕食のサムギョプサル後の散歩がてら気軽に立ち寄れるうえ、多くの店舗で15,000ウォン以上の即時免税にも対応しています。学生街らしく試供品コーナーやプチプラ新作の入れ替わりが非常に速く、10,000ウォン以下のリップティントやアイグリッターを複数色まとめて試したい時にも便利です。駅直結の大型店なら雨が降っても濡れずに買い物ができます。',
        },
        {
          heading: '4. 混雑を避けるベストな時間帯と地下鉄アクセス',
          body: '地下鉄4号線明洞駅・2号線乙支路入口駅直結の明洞は、団体客が増える夕方前、午前10時半〜14時頃に回るとダイソーの品出し直後で人気VTリードルショット等も在庫が潤沢です。2号線聖水駅エリアは週末のポップアップ入場待ちが40分超えになるため火〜木曜日の13〜16時が狙い目。仁川空港から空港鉄道（AREX）直結の弘大は19時以降の夜ショッピングと相性が良く、駅構内のコインロッカーも活用できて便利です。また聖水は店舗間の距離がやや広く舗装路を歩くため歩きやすいスニーカーが必須で、雨天時は明洞の地下ショッピング街や百貨店連結通路を活用すると快適に移動できます。さらに聖水では月曜定休の小規模ショップもあるため事前の営業確認が安心です。',
        },
        {
          heading: '5. 目的別エリア選びの結論',
          body: '家族や職場向けのお土産や定番スキンケアをまとめ買いしたい初心者には、多言語対応と即時免税・免税店受け取りが揃う明洞が最も効率的です。流行のニッチ香水や日本未上陸スキンケア、店舗限定ノベルティを楽しみたいリピーターなら聖水洞、夜遅くまでリーズナブルにトレンドメイクや消耗品を探したい方は弘大を選ぶと限られた滞在時間でも満足度の高い買い物になります。2泊3日以上の日程なら、初日の夜に弘大で旅先用のシートマスクを調達し、2日目の昼に聖水で限定品を探し、最終日前に明洞で免税ギフトを仕上げる回り方が最も無駄がありません。どのエリアでも即時免税用にパスポート原本を忘れず携帯しましょう。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 明洞：免税店与旗舰店一站式扫货中心',
          body: '乐天免税店总店、12层大型大创以及谜尚、Olive Young 等品牌旗舰店步行十分钟内均可到达，配备中文导购，许多参与门店也支持凭护照原件在单笔满 15,000 韩元且低于 1,000,000 韩元时办理即时退税（结账前请向店员确认门店是否参与），最适合首次赴韩或行程紧凑的游客。在明洞主街步行几分钟就能横向对比不同门店的买一送一活动、满额赠小样数量以及 1,000–5,000 韩元平价美妆工具，一次买齐日常护肤与免税礼盒最为省心。此外不少明洞专卖店还支持支付宝或微信跨境满减立减券，且店员会贴心把玻璃瓶精华包上多层防震气泡膜，直接拎回酒店装箱非常方便；如果买了太多大瓶护肤品，主街周边也有多处自助快递点可直接寄回国内，彻底解放双手继续逛街。主街两侧每隔百米就有换钱所，临时补换韩元现金也很顺手，逛累了还能顺便在街头小吃摊补充体力。',
        },
        {
          heading: '2. 圣水洞：小众潮牌快闪与沉浸式试妆空间',
          body: '圣水洞聚集了众多韩国新锐美妆概念店、香氛体验馆与周末限定快闪店，门店装修颇具艺术画廊质感。虽然直接打折的力度不如明洞频繁，但非常适合挖掘尚未大规模进入海外市场的小众护肤与彩妆品牌，例如定制唇釉挂件、调香试闻吧以及肤质测试仪体验项目。许多快闪店只需现场扫码关注官方账号，就能获赠限定帆布包或旅行装中样，单品价位多在 15,000–45,000 韩元之间。像洗手液、护手霜这类重香氛单品，在店内洗漱台试用后再买也更不容易买错味道；不过部分热门联名色号或限量礼盒常常在午后售罄，建议把最想买的品牌排在第一站。不少旗舰店二楼还设有咖啡露台或打卡装置，逛累了也能就地歇脚，顺便整理刚拿到的赠品和购物小票，顺便把重物寄存在店外寄存柜里继续轻松逛。',
        },
        {
          heading: '3. 弘大：营业至深夜的平价彩妆与伴手礼天堂',
          body: '如果白天安排了景福宫、南山塔或近郊一日游，晚上吃完烤肉后正好可以逛弘大入口站 8、9 号出口周边的美妆街。这里不少连锁美妆店和大型大创营业至晚上 10 点半甚至 11 点，主打性价比极高的气垫粉扑、睫毛打底膏、平价眉笔和单片折合仅数元人民币的联名面膜。多数门店同样支持护照现场退税，非常适合学生党与喜欢夜逛的自由行旅客。因为紧邻大学商圈，这里的新品唇釉试色架更新极快，花一万韩元出头就能挑到最新季的氛围感彩妆单品；而且临近深夜闭店前人流减少，试色照镜子也不用跟别人挤在一起，逛起来非常轻松自在。街口还有多家 24 小时便利店和药妆小铺，临时买卸妆湿巾、化妆棉或便携分装瓶也毫无压力，非常适合补齐旅途日用品。',
        },
        {
          heading: '4. 避开人潮的最佳逛街时段与交通贴士',
          body: '乘地铁 4 号线明洞站或 2 号线乙支路入口站前往明洞时，建议上午 10:30 至下午 2:00 逛街，此时大创热门货架刚补完货、热门精华小样充足且旅行团较少；乘 2 号线去圣水洞尽量安排在周二至周四下午 1 点至 4 点，避开周末快闪店动辄 40 分钟以上的长队；弘大入口站直通仁川机场快线（AREX），站内行李寄存柜充足，安排在晚上 7 点后扫货最从容。需要留意圣水洞各品牌店分布在不同巷弄间，步行距离较远，建议穿舒适运动鞋并避开周一公休小店；如果遇到首尔下雨或寒流天气，优先选择有地下通道连通的明洞百货与免税店区域会更省体力，还能顺道在地下街淘到平价美妆发夹与旅行收纳化妆包，不用担心淋雨受冻。',
        },
        {
          heading: '5. 按旅行需求直接对号入座的商圈总结',
          body: '第一次去首尔、需要给亲友同事买大量正装精华、面霜与免税店礼盒，首选明洞效率最高；已经去过多次、想淘小众香氛、新锐实验室品牌和打卡限定快闪店的游客，圣水洞最能带来新鲜感；预算有限、白天行程排满且住在机场线沿线的自由行旅客，把采购重心放在弘大夜逛街区就能轻松买齐日常美妆与伴手礼。如果行程超过三天，不妨第一晚先去弘大补齐平价面膜与粉扑，次日下午去圣水逛快闪，临走前一天在明洞集中下单免税礼盒，既不走回头路又能把三个商圈的优势全部吃透，记得全程随身带好护照原件以备随时退税，结账时顺便确认小票上的退税明细是否已自动扣减，这样回程打包才不会手忙脚乱，也能把预算花在最值得的单品上，顺带多留出时间品尝街边美食。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 明洞：免稅店與旗艦店一站式掃貨首選',
          body: '樂天免稅店總店、12 層大型大創與各大品牌專賣店步行十分鐘內即可串聯逛完，多數門市提供中文服務，許多合作門市亦支援單筆滿 15,000 韓元且低於 1,000,000 韓元時憑護照正本辦理現場即時退稅（結帳前請向店員確認適用資格），最適合首次訪韓或時間有限的旅客。在同一條商圈內就能輕鬆比價並確認買一送一檔期、滿額贈試用包與 1,000～5,000 韓元的平價美妝小物，採購效率與選擇完整度都是全首爾最高。此外多數明洞門市支援行動支付海外折價券，店員也會主動替玻璃瓶保養品包上厚實氣泡紙，帶回飯店裝箱十分安心；若戰利品過重，主街周邊也有不少國際快遞寄送點，買完就能直接寄回台灣繼續輕鬆逛街。主街巷口還聚集多家匯率不錯的民間換錢所，臨時補換韓元現鈔也很方便，逛累了還能順道品嚐街邊小吃補充體力。',
        },
        {
          heading: '2. 聖水洞：話題新銳品牌概念店與限定快閃',
          body: '聖水洞聚集許多風格鮮明的韓國新興保養、香氛與彩妝概念店，週末常舉辦限時快閃活動，店裝宛如設計展間。這裡雖然較少見大舉折扣，但能優先試用最新上市單品與客製化唇彩鑰匙圈、肌膚檢測等體驗服務，掃碼追蹤官方帳號還經常附贈質感帆布袋或迷你旅行組，單品價格多落在 15,000～45,000 韓元區間，非常適合喜歡挖掘小眾好物的旅人。像護手霜與香氛沐浴露等講究氣味的品項，都能在店內洗手台實際試洗試聞再決定是否入手；不過熱門聯名限量色號常常在下午提前售罄，建議把最想搶購的品牌排在抵達聖水後的第一站。部分旗艦店樓上還設有咖啡露台，逛累了也能坐下來休息拍美照，順手整理戰利品與收據，再輕鬆往下一個巷弄品牌前進。',
        },
        {
          heading: '3. 弘大：夜間逛街首選與平價彩妝寶庫',
          body: '若白天行程排滿觀光景點與咖啡廳巡禮，夜晚就非常適合安排在弘大入口站 8、9 號出口周邊採買美妝。許多連鎖彩妝店與大創門市營業至深夜 10 點半至 11 點，貨架上滿滿都是高 CP 值氣墊粉撲、睫毛膏、平價修容與大容量面膜組。多數店家同樣支援護照現場退稅，非常適合預算型旅客與學生族群一邊吃宵夜一邊補齊伴手禮。因為鄰近大學生活圈，開架彩妝試色台更新速度極快，用一萬韓元出頭就能買到當季最熱門的唇釉與眼影亮片；加上接近打烊前一小時人潮明顯變少，挑色試妝不必人擠人，逛起來格外悠閒自在。周邊還有許多 24 小時營業的便利商店與小舖，臨時補買卸妝棉、化妝棉或旅行分裝瓶都很容易，適合隨時補強旅途備品，也能順道逛逛街頭表演感受夜生活氛圍。',
        },
        {
          heading: '4. 避開排隊人潮的黃金時段與交通建議',
          body: '搭地鐵 4 號線明洞站或 2 號線乙支路入口站前往明洞，建議安排在上午 10 點半至下午 2 點之間造訪，熱門大創貨架剛補貨完畢且人潮較少；前往 2 號線聖水洞則建議挑選週二至週四下午 1 點至 4 點，可省去週末快閃店動輒 40 分鐘的排隊時間；弘大入口站直通仁川機場快線（AREX）且置物櫃多，最適合晚上 7 點後輕鬆夜逛掃貨。另外聖水洞品牌門市分散在各條巷弄間，建議穿著好走的球鞋並留意部分小店週一公休；若遇上下雨天或寒流低溫，改走有地下連通道相接的明洞百貨與地下街商圈會輕鬆許多，還能順道在地下街採購平價旅行化妝包、髮飾與各式美妝小配件，完全不必擔心日曬雨淋，提著戰利品搭地鐵回飯店也更方便省力，行程銜接十分順暢，也不會白跑一趟。',
        },
        {
          heading: '5. 依照旅遊型態快速決定主攻商圈',
          body: '首次訪韓且採買清單包含免稅專櫃禮盒、高機能精華與多份親友伴手禮，鎖定明洞退稅與中文導購最便利；喜歡探索新品牌香氛、高顏值包裝與快閃限定贈品的回訪旅客，聖水洞絕對值得安排半日慢逛；偏好平價彩妝工具、白天專心跑景點且晚上想順道採買的夜貓子旅客，則可直接把戰場放在弘大商圈。若旅遊天數有三天以上，第一晚先在弘大買齊平價面膜，隔天下午去聖水逛快閃，最後一天再到明洞採購免稅禮盒最有效率，既不走回頭路又能把三個商圈的強項一次收齊，全程也別忘了隨身攜帶護照正本方便退稅，結帳後記得核對收據上的退稅折抵金額是否正確無誤，讓整趟美妝採買更省心，也能把旅遊預算精準花在最值得入手的明星單品上，滿載而歸又省荷包，買得更盡興、逛得更從容。',
        },
      ],
    },
  },
  {
    slug: 'korea-duty-free-and-tax-refund-tips',
    publishedAt: '2026-11-07',
    updatedAt: '2026-11-30',
    sources: [KOREA_TAX_REFUND_SOURCE, INCHEON_TAX_REFUND_SOURCE, INCHEON_DUTY_FREE_SOURCE, INCHEON_TRANSFER_SOURCE],
    category: 'Travel Guide',
    readingMinutes: 4,
    title: {
      en: 'How Tax-Free & Duty-Free K-Beauty Shopping Works in Korea',
      ja: '韓国コスメの免税（タックスリファンド）と空港受け取り完全ガイド',
      'zh-CN': '韩国买美妆退税与免税店机场提货全流程指南',
      'zh-TW': '韓國買美妝退稅與免稅店機場提貨全流程指南',
    },
    summary: {
      en: 'Use your passport at a participating shop, check the instant-refund limits, and plan airport pickup around any transfer screening.',
      ja: '対象店での即時還付の条件、出国時の免税品受け取り、乗り継ぎ空港での液体物の注意点をまとめました。',
      'zh-CN': '了解参与门店的即时退税条件、出境时的机场免税提货流程，以及转机时携带液体要核对的规定。',
      'zh-TW': '了解合作門市的即時退稅條件、出境時的機場免稅品取貨方式，以及轉機攜帶液體前要查的規定。',
    },
    keyTakeaways: {
      en: [
        'Immediate in-store tax refunds apply at participating shops for a single receipt of at least KRW 15,000 and under KRW 1,000,000, up to KRW 5,000,000 total per stay.',
        'If a single receipt reaches KRW 1,000,000 or a shop does not deduct VAT at the counter, ask for a tax-free voucher and claim at airport kiosks with unused items.',
        'Book online duty-free cosmetics using your exact passport name and departure flight details, and verify your terminal pickup desk well before boarding.',
        'If you have a connecting flight, confirm transfer liquid rules with your airline before buying large duty-free liquids, even inside sealed STEB bags.',
      ],
      ja: [
        '対象店舗の即時還付は1回の会計が15,000ウォン以上・1,000,000ウォン未満、滞在中の合計対象購入額5,000,000ウォン以下が条件。',
        '1回の会計が1,000,000ウォン以上の場合や店頭即時還付非対応店では、還付書類を受け取って空港で手続きする（未使用品とパスポート提示が必要になる場合あり）。',
        'オンライン免税店はパスポートどおりの氏名と出発便情報を入力し、搭乗前に引換券で受取カウンターと出発ターミナルを確認する。',
        '乗り継ぎ便がある場合は、不正開封防止袋（STEB）に入っていても経由地で液体が認められないことがあるため事前に航空会社へ確認する。',
      ],
      'zh-CN': [
        '参与门店的即时退税适用于单笔满 15,000 韩元且低于 1,000,000 韩元的交易，同一次停留累计上限为 5,000,000 韩元。',
        '若单笔达到 1,000,000 韩元或门店不支持收银台直退，请索取退税凭证并在离境时按要求携未使用商品前往机场办理。',
        '线上免税店下单务必按护照和机票填写姓名及航班号，出发前确认提货凭证上注明的航站楼与柜台位置。',
        '如有中转航班，购买大容量液体免税品前请先向航司确认中转安检规定，并全程保持防拆密封袋完好不拆封。',
      ],
      'zh-TW': [
        '合作門市的即時退稅適用於單筆滿 15,000 韓元且低於 1,000,000 韓元的交易，單次停留累計上限為 5,000,000 韓元。',
        '若單筆達 1,000,000 韓元或店家僅提供退稅單，請於結帳時索取憑證並保留未開封商品至機場依指示辦理退稅。',
        '預訂機場取貨免稅品時須與護照及訂位紀錄完全一致，出發前請核對取貨憑證上的航廈與取貨櫃檯。',
        '若有轉機行程，購買大容量免稅液體前請先向航空公司確認轉機安檢規定，並全程維持防拆密封袋完整不拆封。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'Immediate Refund vs. Airport Refund vs. Duty-Free Pickup',
        ja: '即時還付・空港還付・免税店受け取りの比較',
        'zh-CN': '门店即时退税、机场退税与免税店提货对比',
        'zh-TW': '門市即時退稅、機場退稅與免稅店取貨比較',
      },
      columns: {
        en: ['Method', 'Eligible Spend', 'Documents Needed', 'Where Items Travel'],
        ja: ['方式', '対象金額の条件', '必要なもの', '商品の持ち運び'],
        'zh-CN': ['方式', '消费金额要求', '所需凭证', '商品携带方式'],
        'zh-TW': ['方式', '消費金額條件', '所需證件與憑證', '商品攜帶方式'],
      },
      rows: {
        en: [
          ['In-Store Immediate Refund', 'KRW 15,000 to <1,000,000 (max KRW 5,000,000/stay)', 'Physical passport at checkout', 'Pack >100 mL liquids in checked bag'],
          ['Airport / Post-Checkout Refund', 'Eligible Tax Free voucher receipts (incl. >=KRW 1,000,000)', 'Passport, tax-free voucher, unused items if inspected', 'Checked bag (tell check-in staff) or cabin if <=100 mL'],
          ['Duty-Free Airport Pickup', 'No KRW 15,000 minimum; priced in USD', 'Passport, boarding pass, exchange voucher', 'Collected airside in sealed STEB bag'],
        ],
        ja: [
          ['店頭での即時還付', '1回15,000〜1,000,000ウォン未満（滞在計5,000,000ウォン迄）', '会計時のパスポート原本', '100mL超の液体は受託手荷物へ'],
          ['空港での還付手続き', 'Tax Free書類発行分（1,000,000ウォン以上含む）', 'パスポート、還付書類、未開封・未使用商品', '受託時はチェックイン時に申告／100mL以下は機内も可'],
          ['免税店の空港受取', '最低額条件なし・USD建て免税価格', 'パスポート、搭乗券、引換券', '出国後の制限エリアでSTEB密封袋にて受取'],
        ],
        'zh-CN': [
          ['门店即时退税', '单笔 15,000 至低于 1,000,000 韩元（停留累计 5,000,000 韩元上限）', '结账时出示护照原件', '>100mL 液体须放入托运行李'],
          ['机场退税手续', '门店开具退税单的交易（含单笔 >=1,000,000 韩元）', '护照、退税单、未开封未使用商品', '托运品需值机时申报；<=100mL 可随身'],
          ['免税店机场提货', '无 15,000 韩元门槛，美元免税价', '护照、登机牌、提货凭证', '出境安检后在隔离区领取防拆密封袋'],
        ],
        'zh-TW': [
          ['門市即時退稅', '單筆 15,000 至低於 1,000,000 韓元（停留累計上限 5,000,000 韓元）', '結帳時出示護照正本', '>100mL 液體須放入託運行李'],
          ['機場退稅手續', '開立退稅憑證之消費（含單筆 >=1,000,000 韓元）', '護照、退稅憑證、未開封未使用商品', '託運品須報到時告知；<=100mL 可隨身'],
          ['免稅店機場取貨', '無 15,000 韓元門檻，美元免稅價', '護照、登機證、取貨憑證', '出境後於管制區領取防拆密封袋'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. Check Whether the Store Offers an Immediate Refund',
          body: 'At a participating store, ask before paying whether your purchase qualifies for an immediate tax refund. Show your physical passport so the cashier can check eligibility and process the deduction on the spot, then confirm the amount deducted on your receipt and keep it accessible. A general Tax Free sign may also mean the shop participates in the voucher system rather than deducting tax at the register—in that case, keep the issued refund slip and itemized receipt together so you can complete processing before leaving Korea.',
        },
        {
          heading: '2. Reserve Duty-Free Cosmetics for Airport Pickup',
          body: 'When you order from a Korean duty-free store for departure pickup, enter your passport number, full name, and flight details exactly as shown on your booking. Review your order confirmation to verify the pickup desk location and order cutoff deadline, which is typically several hours before departure. At the airport, keep your exchange voucher, physical passport, and boarding pass ready, and inspect your bag at the pickup counter so any missing unit or damaged box can be reported to staff immediately.',
        },
        {
          heading: '3. Choose a Pickup Plan for Your Departure Terminal',
          body: 'Check the terminal and pickup counter on your voucher before heading to the airport, as Incheon Terminal 1, Terminal 2, and Concourse gates operate separate pickup desks. If your flight time or carrier changes, contact the duty-free retailer promptly to confirm how to amend your pickup record. When comparing a duty-free gift set against a street-shop promotion, count full-size bottles and total milliliters separately from bonus sample sachets so your unit-price comparison stays accurate.',
        },
        {
          heading: '4. Know the Instant Refund Caps and the Airport Alternative',
          body: 'At participating street shops, an immediate refund requires a single transaction of at least KRW 15,000 and under KRW 1,000,000, and eligible purchases using immediate refunds may total up to KRW 5,000,000 during your trip. A KRW 1,000,000 purchase hits the single-transaction cutoff and cannot be deducted immediately at the register. Ask the store for a refund voucher instead if you are using the airport process, and keep your passport, voucher, and unused, unopened items accessible until any required customs inspection is finished.',
        },
        {
          heading: '5. Check Transfer Rules Before Buying Large Liquids',
          body: 'Check every transfer airport’s security screening rules with your airline before ordering full-size toners, essences, or cleansing oils for airside pickup. Keep duty-free liquids inside their original tamper-evident bag (STEB) with the receipt clearly visible inside, and leave the seal completely unopened throughout any connecting flights. Because screening policies differ by country and airport, even an intact sealed bag can be refused at a transfer checkpoint, so also check whether your ticket permits re-checking luggage mid-journey or requires keeping liquids under 100 mL.',
        },
      ],
      ja: [
        {
          heading: '1. 会計前に即時還付の対応を確認する',
          body: '買い物の前に、店頭のTax Free表示を目印に即時還付を利用できるか店員に確認します。対象店舗ではパスポートを提示して条件を確認してもらい、会計時に実際の還付額を確認しましょう。Tax Freeの表示があっても、後で還付を受けるための書類を発行する方式の店舗もあります。会計後はレシートと還付書類を一緒に保管しておくと、出国時に提示しやすくなります。',
        },
        {
          heading: '2. 出国時に受け取る免税品を予約する',
          body: '空港受け取りの免税品を注文するときは、パスポートと予約情報のとおりに氏名やフライトを登録してください。注文確認書に記載されたカウンターで、搭乗前に商品を受け取ります。引換券とパスポート原本、搭乗券はすぐ提示できるようにしておきましょう。受け取ったら注文内容と照らし合わせ、違いがあればその場で係員に伝えてください。',
        },
        {
          heading: '3. 出発ターミナルに合わせて受け取りを計画する',
          body: '空港に向かう前に引換券の受取場所と出発ターミナルを照らし合わせましょう。フライトを変更した場合は、購入した免税店に連絡して受取先や注文情報の変更方法を確認してください。免税セットと街中で売られている単品のどちらが安いかを比べるときは、試供品と現品を分け、現品の本数と容量をそれぞれ確認すると適切に比較できます。',
        },
        {
          heading: '4. 即時還付の上限と空港での還付手続き',
          body: '対象店の即時還付は1回の会計が15,000ウォン以上、1,000,000ウォン未満で、滞在中の対象購入額は合計5,000,000ウォン以下です。たとえば1回の会計がちょうど1,000,000ウォンなら即時還付の対象外です。空港での還付を利用する場合は店舗で還付書類を受け取り、必要な税関確認が終わるまでパスポート、書類、未使用の商品を取り出せるようにしておきましょう。',
        },
        {
          heading: '5. 大容量の液体は乗り継ぎ規則を確認する',
          body: '大容量の化粧水や美容液を予約する前に、経由地の保安検査で免税品の液体が認められるか、航空会社に確認してください。免税品は購入時の不正開封防止袋にレシートと一緒に入れたまま、乗り継ぎ中も開封しないようにしましょう。経由地の規則によっては封が閉じていても持ち込めない場合があるため、手荷物に入れられる量と航空会社の手荷物条件も確認してください。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 结账前确认门店是否提供即时退税',
          body: '在参与退税的门店，付款前先询问能否直接在柜台办理，出示护照供店员核对资格，再确认本次结账实际扣减的金额。店铺贴有 Tax Free 标识，也可能采用先付款、之后凭退税凭证申请的方式。结账后请把购物小票和退税凭证留在同一个易取的位置。',
        },
        {
          heading: '2. 预订出境时在机场领取的免税商品',
          body: '预订出境提货的免税商品时，请按护照和行程单填写姓名及航班信息。查阅订单或提货凭证，确认出境后应前往哪个柜台，并在登机前完成提货。将提货凭证、护照原件和登机牌放在手边。在取货柜台核对商品数量和规格，如有差异请当场向工作人员提出。',
        },
        {
          heading: '3. 按出发航站楼安排提货',
          body: '出发前请核对提货凭证上的柜台与航站楼。如果航班变动，请联系免税店确认如何修改订单和提货安排。比较机场免税套装与市区单品时，可先区分正装和赠品，再核对正装的件数及总容量。若只需要一件，也要将套装的实际支出与购买单品的价格比较。',
        },
        {
          heading: '4. 即时退税上限与机场退税方案',
          body: '参与门店的即时退税要求单笔消费满 15,000 韩元且低于 1,000,000 韩元；同一次停留中，获即时退税的购物金额合计不超过 5,000,000 韩元。单笔刚好 1,000,000 韩元已达到上限，无法即时办理。选择机场退税时请在门店索取凭证，并将护照、凭证和未使用商品放在方便取出的位置，直至完成所需的海关查验。',
        },
        {
          heading: '5. 预订大容量液体前先确认转机规定',
          body: '购买大瓶爽肤水或精华前，请向航空公司确认中转机场是否允许相关免税液体通过安检。请保留防拆密封袋和袋内购物小票，转机期间避免拆封。各机场安检规定不同，即使密封完好，也可能在中转安检时无法通过。另请确认航空公司的随身行李额度。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 結帳前確認門市是否支援即時退稅',
          body: '在合作門市付款前先詢問能否直接在櫃檯辦理，出示護照供店員查驗資格，並確認本次結帳實際扣抵的金額。店家貼有 Tax Free 標誌，也可能採先付款、之後憑退稅憑證申請的方式。結帳後請把收據與退稅憑證放在同一個方便取用的位置。',
        },
        {
          heading: '2. 預訂出境時在機場領取的免稅品',
          body: '預訂出境取貨的免稅商品時，請按照護照和訂位紀錄填寫姓名及航班。核對訂單或取貨憑證上的櫃檯，並在登機前完成取貨。將取貨憑證、護照正本與登機證放在手邊。領貨時核對件數與商品規格，如有差異可當場向櫃檯反映。',
        },
        {
          heading: '3. 依出發航廈安排取貨',
          body: '前往機場前請對照取貨憑證上的櫃檯與出發航廈。若航班異動，請聯絡免稅店確認如何更新訂單及取貨安排。比較機場免稅套組與市區單品時，先區分正貨與贈品，再確認正貨件數及總容量。若只需要一件，同時比較購買套組與單品的實際支出。',
        },
        {
          heading: '4. 即時退稅上限與機場退稅方式',
          body: '合作門市的即時退稅適用於單筆滿 15,000 韓元且低於 1,000,000 韓元的交易，一次停留期間適用即時退稅的購物金額合計不得超過 5,000,000 韓元。單筆剛好 1,000,000 韓元已達上限，無法即時辦理。若改用機場退稅，請在門市索取憑證，並將護照、憑證及未使用商品放在方便取用的位置，直到完成所需的海關查驗。',
        },
        {
          heading: '5. 預訂大容量液體前先查轉機規定',
          body: '購入大瓶化妝水或精華液前，請向航空公司確認轉機機場是否允許該免稅液體通過安檢。保留原本的防拆密封袋與袋內收據，轉機期間也請避免拆封。各機場安檢規定不同，密封袋完整仍有可能無法通過轉機安檢。也請一併確認航空公司的隨身行李額度。',
        },
      ],
    },
  },
  {
    slug: 'missha-bestsellers-bb-cream-vs-artemisia',
    publishedAt: '2026-11-05',
    category: 'Product Review',
    readingMinutes: 2,
    title: {
      en: 'MISSHA Bestsellers Review: M Perfect Cover BB Cream vs. Artemisia Line',
      ja: 'MISSHA（ミシャ）定番名品レビュー：BBクリームRXとヨモギ鎮静ラインの実力',
      'zh-CN': '谜尚 MISSHA 热门系列测评：大红BB霜 RX 与艾草舒缓系列对比',
      'zh-TW': 'MISSHA 謎尚熱銷系列評測：完美 BB 霜 RX 與艾草舒緩系列比較',
    },
    summary: {
      en: 'Why MISSHA’s upgraded BB Cream RX and Ganghwa Artemisia skincare remain top picks for travelers seeking high coverage and calm skin.',
      ja: '長年愛されるミシャのBBクリームRXのカバー力と、敏感肌に人気のヨモギエッセンスの使用感を詳しくレビューします。',
      'zh-CN': '深度解析谜尚升级版大红BB霜 RX 的遮瑕持妆表现，以及强化岛艾草舒缓系列的适用肤质。',
      'zh-TW': '深度解析 MISSHA 升級版 BB 霜 RX 的遮瑕持妝表現，以及江華島艾草舒緩系列的適用膚質。',
    },
    sections: {
      en: [
        {
          heading: '1. M Perfect Cover BB Cream RX: Natural Coverage That Lasts',
          body: 'The upgraded RX version of MISSHA’s iconic red-tube BB cream balances 8-type hyaluronic acid hydration with strong blemish coverage. Shades #21 Light Beige and #23 Natural Beige neutralize redness without turning gray after six hours, making it a reliable all-in-one base for busy sightseeing days with SPF42 protection.',
        },
        {
          heading: '2. Time Revolution Artemisia Line: Pure Calm for Sensitive Skin',
          body: 'Harvested from Ganghwa Island and double-fermented in clay jars, MISSHA’s Artemisia Treatment Essence features a minimalist single-ingredient focus designed to cool heated, irritated skin. Travelers love soaking cotton pads with the essence at night after long walks in wind or dry indoor heating.',
        },
        {
          heading: '3. Where to Buy MISSHA at the Best Value in Seoul',
          body: 'Watch for MISSHA’s frequent 1+1 or 30–50% off member weeks at Myeongdong and Hongdae flagships, where you can test BB shades directly under bright store mirrors. If you are stocking up on multiple tubes for family or gifting, check both road-shop bundle packs and duty-free multi-packs before deciding.',
        },
        {
          heading: '4. Choosing Between #21 Light Beige and #23 Natural Beige',
          body: 'Because Korean base shades run slightly brighter than Western foundations, fair-to-light skin tones usually match #21 Light Beige, while light-medium or warm neutral complexions look most natural in #23 Natural Beige. Always blend a small swipe along your jawline rather than the back of your hand before buying multiple tubes.',
        },
        {
          heading: '5. How to Layer Artemisia Skincare Under BB Cream RX',
          body: 'For smooth, crease-free makeup on dry travel mornings, pat two thin layers of Artemisia Treatment Essence onto clean skin, seal with a lightweight gel moisturizer, and wait two minutes before tapping a pea-sized amount of BB Cream RX with a damp sponge. This keeps coverage fresh without caking around the nose.',
        },
      ],
      ja: [
        {
          heading: '1. M パーフェクトカバー BBクリーム RX：崩れにくさとツヤの両立',
          body: 'ミシャの象徴ともいえる赤パケBBクリームの進化版「RX」（50ml）は、8種のヒアルロン酸やコラーゲン、セラミド配合による保湿力と高いカバー力を両立しています。従来品で気になりやすかった灰み（グレー浮き）を抑えた調色に刷新されており、人気の21号・23号は時間が経ってもくすみにくいのが魅力です。SPF42・PA+++で紫外線対策も兼ねられるため、観光で長時間歩く日の時短ベースメイクに最適です。さらにチューブ先端が細く量を微調整しやすいため、持ち運び用の化粧ポーチに入れてお直し用として使う旅行者も多く見られます。少量でも伸びが良いため、1本で数か月持つコストパフォーマンスの良さも長年愛される理由で、日常使いにも重宝します。',
        },
        {
          heading: '2. タイムレボリューション ヨモギライン：ゆらぎ肌の集中鎮静',
          body: '韓国・江華島産のヨモギを甕で二重発酵させた「アルテミシア トリートメントエッセンス」（150ml）は、余計な成分を省いたシンプル処方で、長時間のフライトや日差しによる赤み・熱感を穏やかに整えてくれます。ホテルに戻った夜、コットンにたっぷり含ませて頬や額に5分ほどパックすると、冷房や外気による乾燥ダメージを素早くリセットでき、べたつかないので脂性肌〜混合肌にも使いやすい名品です。同じラインのアンプルやシートマスクと併用すれば、旅先の硬水や環境変化で敏感になった肌も翌朝にはふっくら落ち着きます。無印やドラッグストアで買える大判コットンを持参しておくと現地でのケアがさらに快適で、瓶が重いため最終日の免税店購入も便利です。',
        },
        {
          heading: '3. ミシャをお得に買うタイミングと直営店チェックのポイント',
          body: '明洞や弘大の直営路面店では、定価16,000〜18,000ウォン前後のBBクリームRXやヨモギエッセンスが1+1（1個買うと1個無料）や30〜50%オフになる会員セール・季節イベントが頻繁に開催されます。ロッテ免税店のマルチパックと路面店の1+1価格を比べつつ、店頭テスターで色味を確かめ、チューブ上部の刻印で使用期限（EXP）が十分先かも確認してからまとめ買いするのが賢い買い方です。15,000ウォン以上ならパスポート提示で即時免税も適用でき、購入額に応じた試供品パウチも旅行中のスキンケアに重宝します。なお週末は人気色21号の在庫が薄くなることがあるため、確実に揃えたい場合は午前中の来店が安心で、複数店舗を覗くのも手です。',
        },
        {
          heading: '4. 失敗しない21号・23号の色選びガイド',
          body: '韓国のベースメイクは日本の標準色より半トーン〜1トーンほど明るめに作られていることが多いため、色白〜明るい標準肌なら「21号 ライトベージュ」、健康的な標準肌や黄み寄りの肌・首元との境目を自然に見せたい方には「23号 ナチュラルベージュ」が馴染みやすい傾向があります。手の甲は顔より日焼けしていることが多いため、必ずフェイスラインに少量を伸ばし、5分ほど置いて馴染み具合を確認しましょう。もし21号と23号で迷った場合は、明るすぎると夕方白浮きしやすいため、首の色に近い23号を基準にハイライトで立体感を足す方法が失敗しにくいです。また2色購入して季節や日焼け具合で混ぜて調整する上級者も少なくなく、店外の自然光で確認するとより正確です。',
        },
        {
          heading: '5. ヨモギ化粧水×BBクリームRXの崩れにくい朝ルーティン',
          body: '冬の乾燥した朝でもヨレずに仕上げるには、まずヨモギエッセンスを2回に分けてハンドプレスでしっかり入れ込み、軽い水分クリームを薄く塗ってから2分ほど置いて表面を落ち着かせます。その後、パール粒大のBBクリームRXを水で濡らして固く絞ったスポンジで頬から外側へ薄く叩き込むと、厚塗り感や小鼻の毛穴落ちを防ぎつつ夕方まで均一なツヤ肌が続きます。最後にTゾーンやマスクが擦れる部分だけ透明なルースパウダーをブラシで軽くのせておけば、長時間の屋外観光でもテカリと色移りを最小限に抑えられます。メイク直しの際はミストを軽く吹きかけてティッシュオフしてから重ねると綺麗に復活し、写真映えも夕方までしっかり保てます。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 升级版大红BB霜 RX：高遮瑕与长效保湿兼备',
          body: '作为谜尚最具代表性的底妆单品，升级版 RX（50ml）在保留一贯高遮瑕力的同时，加入了 8 重玻尿酸、胶原蛋白与神经酰胺，上脸更加润泽服帖不易卡粉。相比老版更容易发灰的缺点，RX 版的 21 号与 23 号经过调色优化后，在室外暴走六小时也不易暗沉发灰，且自带 SPF42/PA+++ 防晒值，非常适合旅行早起 3 分钟快速完成出门底妆。加上细口软管设计能精准控制用量、放包里补妆也不漏液，一直是口碑常青树；而且延展性极佳，每次只需黄豆大小就能涂满全脸，一支 50ml 足够日常用上好几个月，综合性价比在同类底妆中非常突出。哪怕平时习惯用高端粉底液的人，也常备一支作为通勤或旅游便携底妆，实用性几乎无可替代，长期稳居销量榜前列。',
        },
        {
          heading: '2. 强化岛艾草舒缓系列：敏感泛红肌的维稳主力',
          body: '采用韩国江华岛三年陈艾草经陶罐二次自然发酵制成的艾草神仙水（150ml），配方极简温和，专门针对换季敏感、日晒泛红、空调房干燥与水油失衡。晚上回酒店后用化妆棉倒满精华水湿敷两颊五分钟，能迅速给发热泛红的皮肤降温舒缓，水感质地清爽不黏腻，混合肌与油敏肌在春夏季节使用也毫无闷痘负担。若叠加同系列艾草安瓶或贴片面膜使用，哪怕遇到异地水质偏硬导致的突发闭口，第二天也能平稳不少。由于瓶身采用磨砂玻璃质感较重，如果是乘廉航出行，建议在最后一天免税店提货或用气泡膜仔细包裹后再装箱，也可以顺便带几片艾草独立面膜在飞机上敷，下机时皮肤依然水润透亮，完全不惧干燥机舱，还能省下不少修护精华的用量，长途旅行尤其省心。',
        },
        {
          heading: '3. 首尔门店选购与优惠活动实用建议',
          body: '明洞和弘大的谜尚直营专卖店经常推出“买一送一（1+1）”或全场 5–7 折会员周活动，原价约 16,000–18,000 韩元的大红 BB 霜在折扣期入手性价比极高。下单前建议先对比街头门店 1+1 活动价与乐天免税店多支装套盒价格，并在结账前顺手检查管尾钢印的生产日期或到期日（EXP），同时别忘了出示护照办理门店即时退税。通常满额还会额外赠送不少片装精华与洁面小样，正好留着旅途换洗或分装携带；此外部分热门门店周末下午容易断货热门色号，若想一次性买齐多支送人，尽量挑工作日上午进店挑选。进店前也可以留意门口海报是否标明当月主打折扣或限定礼盒，避免错过隐藏满赠福利，把每分预算都花在刀刃上，还能顺手凑满额赠品带回家慢慢试用。',
        },
        {
          heading: '4. 21号与23号色号到底怎么选才不踩雷',
          body: '韩系底妆整体色调通常比欧美粉底偏白净半个色号，因此偏白皙、冷调一白或习惯提亮妆效的肤色适合选择 21 号亮肤色；自然黄皮、轻微痘印较多或追求与脖子零色差的女生更建议选 23 号自然色。试色时千万不要只涂在肤色偏深的手背上，建议点涂在脸颊与下颌线交界处，等待 5 分钟氧化后再看自然贴合度。如果在这两个色号之间犹豫不决，优先选接近脖子肤色的 23 号再局部提亮会比死白更自然；趁着 1+1 活动时也可以各带一支 21 号与 23 号，回家根据冬夏肤色变化按比例调和，上妆精准度更高。门店灯光通常偏冷白，试完后最好走到店门口自然光下再照一下镜子确认，这样才不会买错色号留遗憾，也能更放心一次囤够半年用量并送给闺蜜。',
        },
        {
          heading: '5. 艾草打底 + 大红BB霜的服帖妆前公式',
          body: '早起时间紧又怕卡粉起皮时，可以先用艾草精华水轻拍两遍充分软化角质层，再薄涂一层清爽型保湿凝霜并静待两分钟成膜；接着挤出黄豆大小的大红 BB 霜 RX，用打湿挤干的美妆蛋少量多次从面中向四周拍开。这套“水润打底+薄拍遮瑕”公式既能遮住泛红瑕疵，又能防止鼻翼、法令纹处积线斑驳。最后用散粉刷在容易出油的 T 区和鼻侧轻扫一层透明定妆粉，逛街一整天都不容易脱妆暗沉；到了傍晚若觉得鼻翼微脱妆，只需先喷一层保湿喷雾再用纸巾按压吸油，随后补拍极少量 BB 霜即可恢复清透感，拍照依然自然服帖不显假面，特别适合全天户外行程，新手也能轻松驾驭不失手，哪怕带妆逛到深夜也依然清透自然，早晚温差大也不易起皮浮粉，补妆省时又自然，出游拍照格外上镜，非常实用。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 升級版完美 BB 霜 RX：高遮瑕又不易暗沉發灰',
          body: 'MISSHA 最具代表性的紅管 BB 霜升級 RX 版（50ml）結合 8 重玻尿酸、膠原蛋白與神經醯胺保濕成分，具備高遮瑕力卻不會厚重卡粉。熱門色號 21 號與 23 號在調色上大幅改善舊款放久容易發灰暗沉的問題，並附帶 SPF42/PA+++ 防曬係數，對旅遊期間想快速完妝、減少瓶瓶罐罐的旅客來說非常實用。加上細口軟管設計好控制用量又耐摔不滲漏，塞進隨身化妝包補妝也相當方便；而且膏體延展性極佳，每次只需一顆黃豆大小就能推勻全臉，一條 50ml 可以使用好幾個月，性價比相當出色。就連平常習慣使用專櫃粉底液的人，也常會帶一條當作通勤或出國用的高機能底妝，實用性幾乎無可取代，回購率始終居高不下。',
        },
        {
          heading: '2. 江華島艾草舒緩系列：穩定泛紅與乾燥不適',
          body: '嚴選韓國江華島艾草並經陶甕雙重發酵的艾草神仙水（150ml），主打溫和單純配方，能有效安撫日曬泛紅、機艙乾燥與環境溫差引起的肌膚躁動。旅途中睡前以化妝棉局部濕敷兩頰五分鐘，即可迅速補水降溫並舒緩緊繃感，清爽水感質地就連混油肌在春夏使用也完全不覺得黏膩悶熱。若搭配同系列艾草安瓶或片狀面膜一起使用，就算換了水土引起短暫膚況不穩也能在隔天明顯回穩；不過因玻璃瓶身較有份量，若要放進託運行李，記得請店員多包幾層氣泡紙防撞，也可以順便入手幾片艾草獨立包裝面膜在長途搭機時敷用，下機時肌膚依然水潤穩定，完全不怕乾燥機艙考驗，同時幫後續保養提升吸收效率，早晚搭配使用更能維持柔嫩細緻的膚觸與穩定度，敏感肌也能安心。',
        },
        {
          heading: '3. 韓國門市入手時機與試色挑選技巧',
          body: '明洞與弘大直營門市常舉辦買一送一（1+1）或 5～7 折優惠檔期，原價約 16,000～18,000 韓元的 BB 霜 RX 趁活動帶兩條最划算。採買前可先比較街邊門市折扣與樂天免稅店多入組價格，結帳前記得確認軟管尾端鋼印的有效期限（EXP），並出示護照正本辦理單筆滿 15,000 韓元現場退稅。門市店員通常還會依消費金額加贈多包潔面與精華試用包，拿來應付剩餘幾天的旅行過夜非常剛好；另外週末下午熱門色號偶爾會被掃空，想大量囤貨送人建議趁平日上午造訪門市，進店前也可先留意門口的當月促銷立牌確認優惠品項，才不會錯過隱藏版滿額贈禮與限定組合，讓整趟採買更加物超所值，省下的金額也能順便多帶幾片面膜送親友，滿載而歸又超划算。',
        },
        {
          heading: '4. 21 號與 23 號色號挑選與自然光對比建議',
          body: '韓系底妝通常較歐美系明亮半階，白皙膚色或習慣偏亮透妝感者適合 21 號亮膚色；自然黃肌、臉頰容易泛紅或希望完美銜接脖子色差的人則推薦 23 號自然色。現場試色時建議不要只抹在手背上，而是點在臉頰與下顎線交界處等候數分鐘，確認與脖頸過渡自然後再決定囤貨數量。若在兩個色號之間舉棋不定，選擇貼近頸部膚色的 23 號再搭配局部提亮，通常比盲選過白色號更耐看；趁著買一送一活動時也可以 21 號與 23 號各帶一條，依照冬夏膚色深淺彈性調色使用。由於店內燈光普遍偏白，試擦後走到門口自然光下再確認一次會更準確，避免買錯色號而閒置，帶回家天天都能安心派上用場，妝效更自然服貼不顯假白，輕鬆挑對色號不踩雷，出國送禮也很實用。',
        },
        {
          heading: '5. 艾草精華打底搭配 BB 霜 RX 的不卡粉上妝法',
          body: '早晨趕行程怕底妝起屑時，清潔後先以艾草神仙水輕拍兩層補水，擦上輕質保濕凝露靜待兩分鐘吸收成膜；接著取一顆黃豆大小的 BB 霜 RX，搭配微濕美妝蛋少量多次從臉頰中央向外拍開，就能輕鬆打造高遮瑕卻透氣服貼、鼻翼與眼下都不易卡紋的旅途底妝。完妝後只要用蜜粉刷於容易出油的 T 字部位輕掃一層透明蜜粉定妝，就能大幅延長在戶外走跳一整天的持妝度；傍晚若需要補妝，先用面紙輕壓吸除多餘油光再局部補拍一點點就會非常服貼，整天拍照都能維持自然乾淨的微光澤妝感，完全不顯厚重假面，新手也能輕鬆上手不失誤，從早逛到晚都不怕暗沉脫妝，即使長時間在外奔波也能保持好氣色與水潤光澤感，回購率超高，旅途補妝也超輕鬆，四季皆宜。',
        },
      ],
    },
  },
  {
    slug: 'lotte-duty-free-top-skincare-duo-sets',
    publishedAt: '2026-11-03',
    category: 'Product Review',
    readingMinutes: 2,
    title: {
      en: 'Top 5 Skincare Duo Sets at Lotte Duty Free Worth Buying in Korea',
      ja: 'ロッテ免税店で買うべきスキンケア・デュオセットTOP5',
      'zh-CN': '乐天免税店最值得入手的 5 款护肤双支装礼盒',
      'zh-TW': '樂天免稅店最值得入手的 5 款護膚雙入禮盒',
    },
    summary: {
      en: 'From AESTURA Atobarrier365 Cream Duo to Sulwhasoo First Care Serum VI, discover the best value sets in our weekly ranking.',
      ja: 'エストラのクリームデュオやソルファスの潤燥エッセンスなど、免税店ランキング上位のコスパ優秀セットを厳選しました。',
      'zh-CN': '从 AESTURA 保湿霜双支装到雪花秀第六代润燥精华双瓶装，盘点榜单中性价比最高的免税套盒。',
      'zh-TW': '從 AESTURA 保濕霜雙入組到雪花秀第六代潤燥精華雙瓶組，盤點榜單中性價比最高的免稅禮盒。',
    },
    sections: {
      en: [
        {
          heading: '1. Why Duo Sets Beat Single Bottles at Duty-Free',
          body: 'Duty-free skincare duo sets typically cut the per-milliliter cost by 25–35% compared to buying individual bottles at regular retail, while often bundling deluxe travel miniatures inside the box. Because sets come factory-sealed, they also make impressive gifts that look substantial without needing extra wrapping.',
        },
        {
          heading: '2. Ranking Highlights: AESTURA, Sulwhasoo & La Roche-Posay',
          body: 'Consistent top performers in Lotte Duty Free’s weekly ranking include the AESTURA Atobarrier365 Cream Duo for barrier repair, Sulwhasoo First Care Activating Serum VI 90ml Duo for anti-aging prep, and La Roche-Posay Cicaplast Baume B5+ Twin Pack. Rounding out the top five are Kiehl’s Ultra Facial Cream 125ml Duo and Torridens Dive-In Serum sets.',
        },
        {
          heading: '3. How to Stack Duty-Free Points & Card Discounts',
          body: 'Before finalizing your cart at Lotte Duty Free online, link your passport number early and collect daily member points, welcome coupons, and eligible overseas card promotions. Checking USD-to-home-currency rates on the morning of purchase ensures you lock in the lowest effective price before airport pickup.',
        },
        {
          heading: '4. Splitting Duo Boxes for Friends & Personal Use',
          body: 'One clever benefit of buying duo packs is flexibility: keep one full-size jar or serum bottle for your own vanity and gift the second factory-sealed unit to a sister, mother, or close friend. Even when split in half, each piece costs significantly less than buying a single unit back home.',
        },
        {
          heading: '5. Order Cutoff Deadlines Before Flying Out of Korea',
          body: 'Do not wait until you reach the airport departure gate to order online duty-free sets—most airlines and terminals enforce a cutoff window 3 to 5 hours prior to boarding depending on your carrier and brand warehouse. Placing your order the evening before departure keeps inventory locked and pickup stress-free.',
        },
      ],
      ja: [
        {
          heading: '1. 免税店で「デュオセット」が単品より圧倒的にお得な理由',
          body: 'ロッテ免税店限定の2本セット（デュオセット）は、韓国国内の定価で単品を2つ買う場合と比べて1mlあたりの単価が25〜35%ほど安くなるのが大きな魅力です。さらに化粧箱の中に20〜30ml程度のミニサイズやトラベルサンプルが同梱されていることも多く、自分用のストックとしてはもちろん、そのまま渡せる見栄えの良いギフトとしても高い満足度を得られます。特にガラス瓶の高級導入美容液や保湿クリームは単価が高いため、免税店のセット割引と付加価値税免除の相乗効果で数千円単位の差が出ることも珍しくありません。また空港の保安検査後に受け取るため、重い瓶を何日も持ち歩く負担もゼロになり旅行中の移動も快適で、破損リスクも減らせます。',
        },
        {
          heading: '2. ランキング常連の注目デュオ5選',
          body: '週間ランキングの上位定番は、バリアケアの「エストラ アトバリア365 クリーム デュオ」、導入美容液の王道「雪花秀 潤燥エッセンス 第6世代 90ml×2」、肌荒れ時の救世主「ラ ロッシュ ポゼ シカプラスト バーム B5+ ツインパック」の3強です。これに「キールズ クリーム UFC 125ml デュオ」と「トリデン ダイブインセラム」セットを加えた5選は在庫回転が速く、製造日の新しい商品が手に入りやすいのも強みです。いずれも年齢や肌質を問わず使いやすい定番処方なので、お土産選びで失敗したくない時にも安心してカートに入れられます。季節を問わず年中使える点もまとめ買いに向いており、リピーター率も高い定番の顔ぶれとして支持されています。',
        },
        {
          heading: '3. クーポンとポイント併用でさらに安く買うコツ',
          body: 'ロッテ免税店オンラインで購入する際は、事前にパスポート情報を登録し、会員ランク特典や毎日配布されるポイント、ブランド別クーポンをすべて取得してから決済画面へ進みましょう。カード会社の海外決済優待や即時割引が重なるタイミングを狙い、さらに注文当日の米ドル為替レート（USD基準決済と日本円・ウォン換算）を確認することで、実店舗より大幅に割安な価格で購入できます。人気セットはセール開始直後に一時品切れになることもあるため、旅行日程が決まったらお気に入り登録して価格推移をチェックしておくと確実です。特に出発3〜7日前は週末限定クーポンが出やすいので狙い目であり、複数回に分けて決済するのも有効で便利です。',
        },
        {
          heading: '4. 自分用とシェア用に分けやすいデュオ活用術',
          body: 'デュオセットは外箱の中に2本それぞれが個別の箱やシュリンク包装で保護されているケースが多いため、1本は自宅のスキンケア用に残し、もう1本を家族や親しい友人へのお土産として渡す使い方が人気です。1本あたりに換算すると日本国内の百貨店やバラエティショップで定価購入するより3割以上安くなることも珍しくなく、旅仲間と割り勘して購入するのもおすすめです。機内持ち込み用に外箱だけホテルで畳み、個別の内箱のまま持ち帰ればスーツケースや手提げ袋のスペースも圧迫しません。ただし乗り継ぎ便がある場合は免税密封袋を開封できないため、帰宅後に分けるのが鉄則であり、渡す相手に合わせてリボンやミニ袋を添えるのも素敵です。',
        },
        {
          heading: '5. オンライン注文の締め切り時間に注意',
          body: 'ロッテ免税店のオンライン予約は、利用する航空会社や出発空港（仁川第1・第2ターミナル・金浦など）、ブランド倉庫の所在地によって「搭乗時刻の3〜5時間前」など注文締め切り時間が細かく設定されています。空港へ向かう空港鉄道の中で慌てて注文しようとすると締め切りに間に合わないケースが多いため、帰国前日の夜までにホテルで決済と引換番号の保存を済ませておくのが鉄則です。万が一フライト時刻が変更された場合も、出発前にアプリ上で便名修正ができるか早めに確認しておくと空港受け取りがスムーズです。スクリーンショットで引換券を保存しておくと空港の電波状況に左右されず、提示も一瞬で終わり安心感が高まり、搭乗ゲートまで余裕を持って移動できるのでとても快適です。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 为什么免税店双支装礼盒比单瓶划算这么多',
          body: '免税店专供双支装（Duo Set）通常会在免税基础价上再给予套盒组合折扣，折算下来每毫升单价往往比普通零售专柜单瓶便宜 25%–35%，而且礼盒内经常额外附赠 15–30ml 的旅行装中样或同系列小样。整盒采用原厂独立塑封包装，既省去了单独包装礼品的麻烦，买来送长辈、上司或闺蜜也显得格外体面有分量。尤其是单价较高的抗老精华与大罐面霜，叠加免税与套盒优惠后，两瓶礼盒往往只比国内单瓶专柜价多出一小截；再加上全程机场隔离区提货，省去了旅行途中自己背重物和担心玻璃瓶摔碎的烦恼，性价比与便利度都拉满。哪怕只是为了自己长期回购，免税双支装也往往比百货大促更值得出手，算下来每次出游补货最划算，还能一次备足半年用量。',
        },
        {
          heading: '2. 榜单常青树：五大必看双支装礼盒清单',
          body: '乐天免税店每周热销榜前五常客包括：修护屏障的 AESTURA 365 舒缓保湿霜双支装、抗初老打底经典雪花秀第六代润燥精华 90ml 双瓶装、急救退红的理肤泉 B5+ 修护霜双支装，以及科颜氏高保湿面霜 125ml 双罐装与 Torriden 玻尿酸精华套盒。这些爆款销量大、库存周转极快，基本不用担心买到临期积压批次。此外这五款都属于不挑肤质的经典配方，用来给亲友代购或盲买送礼也极少出现踩雷情况；对于皮肤状态容易在秋冬干燥或换季时波动的旅客来说，提前囤好这几款经典套盒能稳稳覆盖一整年的基础护肤需求，出门前也不用临时现买高价小瓶装，早晚都能轻松维持稳定好肤况，口碑与复购率都极高。',
        },
        {
          heading: '3. 叠加积分与银行卡满减的实战省钱法',
          body: '在乐天免税店线上商城下单前，建议提前在账号中绑定护照与返程航班信息，并领全会员等级积分、每日签到现金积分以及品牌满减券。结账当天建议先查看美元实时汇率，再对比银联、VISA 或支付宝的境外满减立减活动，往往能在免税原价基础上再省出 10%–15% 的真金白银。因为热门双支装在周末或促销季偶尔会临时断货，建议出发前几天就先加入购物车观察价格并在低点锁单。尤其在出发前 3 到 7 天内常有周末限时加码红包，分批下单凑满减门槛有时比一口气全买更省钱；部分信用卡还提供免税店专属返现，结账前顺手报名就能多省一笔，买完记得核对实付明细与赠品是否已自动勾选，确认订单状态已显示备货中即可安心等待提货，操作非常简单直观，新手也能轻松买到低价。',
        },
        {
          heading: '4. 自用与闺蜜拼单拆分的灵活优势',
          body: '绝大多数免税店双支装礼盒内部都是两支拥有独立内盒或独立密封瓶身的正装产品，非常适合在回程前和同行旅伴一人拆一瓶平分，或者自己留一支当季主力使用、另一支拆出来作为伴手礼送给家人。均摊下来每支到手成本比国内专柜优惠得多，还能通过官方免税渠道确保正品来源。如果担心大礼盒占随身登机包空间，过完安检领货后在直飞航班落地家里再拆开分配，既不破坏密封又能轻松分装；如果同盒内附带了旅行装小样，正好可以在接下来的短途出差或健身房沐浴后随身携带。需要送给多位朋友时，拆开单支搭配精美小礼品袋也毫不失礼，预算控制起来非常灵活，还能避免买多闲置浪费，送礼自用两相宜，回购也毫无压力，性价比十分突出，省钱又体面，分装也格外省事，实用性拉满。',
        },
        {
          heading: '5. 线上免税店下单的截止时间提醒',
          body: '千万不要等到赶去机场的路上甚至过完安检才打开手机下单——根据品牌仓库所在地、出发航站楼以及所乘航空公司的不同，乐天免税店线上商城的截单时间通常设定在航班起飞前 3 到 5 小时不等。最稳妥的安排是在返程前一晚回到酒店整理好购物清单后统一付款锁库存，次日直接去机场提货。万一遇到航班改签或延误，也记得第一时间在订单页面核对是否需要同步修改航班号，避免影响柜台放货。同时建议把提货条形码截图保存进手机相册，这样即使机场内无线网络信号较弱也能顺畅扫码领货，大幅减少在提货台前翻找订单的时间，确保从容赶上登机，提货后也记得当场核对数量与外盒封膜是否完好无损，避免漏拿赠品或出现错漏情况，让整趟回程更顺利、买得更放心、提货更高效。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 免稅店雙入禮盒為何比單瓶更超值',
          body: '免稅店專賣的雙瓶組（Duo Set）在免稅價格基礎上通常還會提供組合折扣，換算下來每毫升單價常比專櫃單買省下 25%～35%，禮盒內還經常額外附贈同系列旅行小樣。由於外盒附有原廠封膜包裝且份量感十足，無論是買回家自己長期囤貨，或是直接當作伴手禮送給親友都非常體面大方。特別是高單價的抗老精華與大容量乳霜，在免稅與組合價雙重加持下，兩瓶組的價錢有時甚至只比台灣專櫃單瓶貴一點點；加上統一於機場管制區提貨，完全不用自己背著重物跑行程，也不用擔心玻璃瓶在託運時摔破，就算單純自用囤貨也比週年慶更划算，趁出國一次補齊最省荷包，還能輕鬆備足半年以上的日常保養用量，省時又划算，回購率極高，自用送禮都很體面。',
        },
        {
          heading: '2. 排行榜常勝軍：五大熱門雙入組精選',
          body: '每週熱銷榜單代表包括修護屏障的 AESTURA 每日保濕霜雙入組、經典前導精華雪花秀第六代潤燥養膚精華 90ml 雙瓶組、急救泛紅的理膚泉 B5+ 全面修復霜雙入組，以及契爾氏冰河醣蛋白保濕霜 125ml 雙罐組與 Torriden 玻尿酸保濕精華套組，這些熱門品項庫存流動快，商品新鮮度也有保障。這五款同時都是不挑年齡與膚質的長銷經典，用來送禮或替親友代買幾乎不會失手；對於換季或冬季容易乾燥缺水的人來說，趁旅途一次備齊這幾款基礎保養雙入組就能安心用上大半年，也能省下後續在國內補貨的時間與價差，早晚保養都更加穩定省心，回購口碑始終名列前茅，深受常飛韓國的旅客喜愛與推薦，盲買也不容易出錯。',
        },
        {
          heading: '3. 善用會員點數與信用卡折扣再省一筆',
          body: '於樂天免稅店線上預訂前，建議提早完成護照與航班資料綁定，並將會員等級點數、每日簽到回饋金與品牌專屬折價券領齊。結帳當天建議先確認美元即時匯率波動，再搭配指定國際信用卡或行動支付的海外滿額折抵活動，就能以比市區專櫃優惠許多的價格入手人氣保養組合。熱門雙入組在連假期間偶爾會暫時缺貨，出發前幾天就可先加入購物車鎖定折扣與庫存。尤其起飛前 3 至 7 天常會釋出週末限時加碼券，拆單湊滿額折抵有時比單筆全結還要划算；搭配銀行海外消費現金回饋活動，還能把入手成本再壓低一層，結帳前別忘了檢查優惠與滿額贈品是否已確實套用，確認訂單已進入備貨流程才不會錯失優惠，折扣力度非常可觀，越早預訂越安心、貨源也更齊全，還能省下比價時間。',
        },
        {
          heading: '4. 與親友分拆或各自留用的彈性搭配',
          body: '免稅雙入組禮盒裡多半內含兩瓶擁有獨立封膜或內盒的正貨商品，非常適合和同行旅伴一人拆一瓶平分預算，或是自己留一瓶日常早晚使用、另一瓶留作節日送禮備品。換算下來單瓶價格遠低於國內專櫃零售價，同時又能享有官方免稅通路的正品保障，實用性非常高。若搭直飛班機擔心手提袋空間不足，領貨後可直接整盒帶回台灣再拆封分送，兼顧方便與衛生；盒內若額外附贈迷你旅行瓶，剛好能留著下次國內輕旅行或健身房淋浴後隨身攜帶使用，拆成單瓶搭配小提袋送給不同同事也很體面，預算分配更有彈性，也不怕買太多囤到過期，送禮自用都能兼顧得宜，分裝攜帶也更加輕鬆便利，完全不浪費空間，拆封分享也超有面子、怎麼搭配都划算，回購率始終居高不下。',
        },
        {
          heading: '5. 線上下單截單時間與領貨提醒',
          body: '樂天免稅店線上商城依所搭乘的航空公司、出發航廈與品牌出貨倉庫不同，通常會在班機起飛前 3 至 5 小時停止收單，若太晚結帳很容易遇到熱門商品無法下單的情況。建議最遲於回國前一晚在飯店完成結帳並截圖保存提貨單號，搭機當天只要憑護照與登機證就能輕鬆領貨。若臨時遇到航班時間異動或改搭其他班次，也務必提早在系統內更新航班資訊以確保順利領取。事先將條碼截圖存在手機相簿裡，就算在機場櫃檯前網路訊號不穩也能秒速完成掃描領貨，完全不耽誤逛免稅店或登機時間，返程動線更加從容流暢，領貨後記得當場核對件數與外盒封膜是否完整無破損，確認無誤再安心前往登機門，避免遺漏任何贈品，整趟領貨體驗超順暢、返程更輕鬆省力，完全不必手忙腳亂。',
        },
      ],
    },
  },
  {
    slug: 'winter-barrier-creams-aestura-larocheposay-kiehls',
    publishedAt: '2026-11-01',
    category: 'Skin Concern',
    readingMinutes: 2,
    title: {
      en: 'Best Barrier Creams in Korea for Dry & Sensitive Skin (AESTURA vs. Cicaplast)',
      ja: '乾燥・敏感肌向け韓国人気バリアクリーム比較：エストラ vs シカプラスト',
      'zh-CN': '干敏肌必看：韩国热门修护面霜对比（AESTURA vs 理肤泉 B5 vs 科颜氏）',
      'zh-TW': '乾敏肌必看：韓國熱銷修護乳霜比較（AESTURA vs 理膚泉 B5 vs 契爾氏）',
    },
    summary: {
      en: 'Compare the textures, ceramide complexes, and prices of Korea’s bestselling winter moisturizers at Lotte Duty Free.',
      ja: '冬の乾燥対策に欠かせない韓国の人気保湿・バリアクリーム3種を、使用感と成分・免税店価格で比較します。',
      'zh-CN': '对比乐天免税店畅销的三大保湿修护面霜质地、神经酰胺配方与适用肤质，帮你选对冬季面霜。',
      'zh-TW': '比較樂天免稅店暢銷的三大保濕修護乳霜質地、神經醯胺配方與適用膚質，幫你選對冬季乳霜。',
    },
    sections: {
      en: [
        {
          heading: '1. AESTURA Atobarrier365 Cream: Derma-Grade Ceramide Capsules',
          body: 'Originally developed for Korean dermatology clinics, AESTURA uses visible lipid capsules packed with ceramides, cholesterol, and fatty acids that melt on contact with body warmth. It delivers long-lasting hydration without suffocating pores, making it the top everyday barrier cream for combination-to-dry skin in cold Seoul winters.',
        },
        {
          heading: '2. La Roche-Posay Cicaplast Baume B5+: SOS Redness Relief',
          body: 'With 5% panthenol and madecassoside, Cicaplast B5+ is thicker and richer than AESTURA, acting almost like a protective balm over flaky patches, windburned cheeks, or retinoid irritation. Many travelers use it as an overnight spot mask on dry areas rather than applying a heavy layer all over the T-zone.',
        },
        {
          heading: '3. Kiehl’s Ultra Facial Cream vs. Korean Options',
          body: 'Kiehl’s Ultra Facial Cream remains a duty-free bestseller in Korea thanks to its whipped, fast-absorbing squalane texture that layers effortlessly under sunscreen and cushion foundation. If you prefer a featherlight morning moisturizer, pair Kiehl’s during the day with AESTURA or Cicaplast at night.',
        },
        {
          heading: '4. Texture & Finish Comparison Under Makeup',
          body: 'Because AESTURA melts cleanly into a soft-satin finish, it rarely pills under silicone primers or cushion puffs. Cicaplast B5+, by contrast, leaves a slight white protective sheen if rubbed too fast, so warm a pea-sized dab between your fingertips before pressing it gently onto irritated skin only in the evening.',
        },
        {
          heading: '5. Quick Decision Rule Based on Skin Condition',
          body: 'Choose AESTURA Atobarrier365 Cream if you want one reliable daily barrier moisturizer from autumn through spring. Pick Cicaplast B5+ as a targeted SOS ointment when your barrier is actively stinging, flaking, or recovering from cold winds. Grab Kiehl’s Ultra Facial Cream if lightweight daytime comfort under makeup is your top priority.',
        },
      ],
      ja: [
        {
          heading: '1. エストラ アトバリア365 クリーム：毎日使えるセラミドカプセル',
          body: '韓国の皮膚科ケア発想から生まれたエストラ（80ml）は、セラミド・コレステロール・脂肪酸をバランス良く配合した目に見える高密度保湿カプセルが体温でとろける設計です。オリーブヤングの定番1位常連でありながらロッテ免税店では2本組デュオが割安に買えるのも魅力。重すぎず肌にぴたっと密着してうるおいを長時間キープできるため、乾燥肌だけでなく混合肌の冬用デイリークリームとしても高く評価されています。さらに無香料・低刺激処方でチューブタイプのため衛生的かつ旅行時のポーチにも収まりやすく、初めての韓国保湿クリームとしても選ばれています。塗った直後から肌のキメがふっくら整う感覚があり、冬の機内持ち込み用にも適した80mlサイズです。',
        },
        {
          heading: '2. ラ ロッシュ ポゼ シカプラスト バーム B5+：レスキュー用濃厚バーム',
          body: 'パンテノール5%とマデカッソシド、独自成分トリビオマを高配合したB5+（100ml）は、エストラよりもこっくりとした保護膜を作るテクスチャーが特徴です。ソウルの厳しい冷風による頬の赤みや、レチノール・ピーリング使用後の皮むけ部分を集中保護する夜のレスキュークリームとして非常に優秀で、Tゾーンを避けて乾燥が気になる箇所にだけ部分使いするとベタつきを抑えながらしっかり鎮静できます。100mlの大容量チューブは免税店のツインパックでまとめ買いすると1本あたりの価格が大きく下がり、家族でシェアする常備薬的な一本としても人気です。さらに子どもから大人まで使いやすい低刺激設計なので、冬場の乾燥によるかゆみ対策にも重宝します。',
        },
        {
          heading: '3. キールズ クリーム UFC との使い分けテクニック',
          body: 'ロッテ免税店で根強い人気を誇るキールズ クリーム UFC（50ml・125ml大容量デュオ）は、氷河由来の糖タンパクとスクワラン配合のみずみずしいホイップ質感で、朝のメイク前でもヨレにくいのが最大の強みです。日中の日焼け止めやクッションファンデーションの前には軽やかなキールズ、夜のバリア補修にはエストラやB5+と朝晩で役割を分けると、真冬の乾燥とメイク崩れを同時に防げます。特に暖房が効いた室内と氷点下の屋外を行き来する冬旅では、朝にキールズで水分を補給し夜にセラミド系で蓋をする二段構えが快適です。ジャー容器が重いため、旅行の荷物を減らしたい時は50mlサイズか免税店の空港受け取りを活用するのが賢明です。',
        },
        {
          heading: '4. テクスチャーとメイク前の馴染みやすさ比較',
          body: 'エストラは肌に伸ばすとカプセルが溶けてセミマット〜自然なツヤの中間に馴染むため、シリコン系プライマーやクッションパフと重ねてもモロモロ（カス）が出にくいのが長所です。一方B5+は密閉力が高く、急いで擦り込むと白残りしやすい性質があるため、朝ではなく夜のスキンケアの最後にパール1〜2粒分を手のひらで温めてから、赤みの気になる部分に優しくハンドプレスで密着させるのがコツです。もし乾燥がひどい日にB5+を朝使いたい場合は、極少量を乾燥部位だけに馴染ませて5分ほど置いてから下地を塗るとヨレにくくなります。キールズは塗布後1〜2分で表面がさらっと落ち着くため、忙しい朝でもすぐ日焼け止めに進めるのが強みです。',
        },
        {
          heading: '5. 今の肌状態に合わせた選び方まとめ',
          body: '秋〜春先まで朝晩問わず毎日使える万能なセラミド保湿クリームを1本選ぶなら「エストラ アトバリア365」、冷風や乾燥でヒリつき・皮むけが出ている緊急時の集中ケアには「シカプラスト B5+」、朝のメイクノリと軽い水分感を最優先するなら「キールズ クリーム UFC」を選ぶと失敗がありません。旅行中は免税店のデュオセットで夜用と朝用をまとめ買いしておくのも賢い選択です。自分の肌質が季節によって揺らぎやすい方は、普段使いのエストラに加えてレスキュー用のB5+を1本常備しておくと安心です。迷ったらまずはオリーブヤングの店頭テスターで手の甲に3種類を並べて伸ばし、5分後のベタつき具合や香りの有無を比べてみるのもおすすめで、肌馴染みの違いが一目で分かります。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. AESTURA 365 舒缓保湿霜：韩系院线级神经酰胺修护',
          body: '源自韩国皮肤科医院渠道的 AESTURA（80ml）最大的特色，就是乳霜中肉眼可见的高浓度脂质微囊，上脸接触体温后一抹即化，能精准补充接近人体皮脂结构的神经酰胺、胆固醇与脂肪酸。它在 Olive Young 单支售价约 3 万韩元出头，而在乐天免税店买双支装更划算；保湿续航极佳却不闷痘搓泥，无论干皮还是外油内干混合肌都能当作秋冬主力面霜早晚使用。加上无香精、低刺激的软管包装设计既卫生又方便塞进随身行李，是许多游客初试韩系修护霜的首选；而且 80ml 软管容量刚好低于 100ml 随身登机液体限制，带去长途飞行机舱内随时补涂保湿也非常方便，涂抹后皮肤立刻显得细腻柔软有弹性，长效锁水可达一整天。',
        },
        {
          heading: '2. 理肤泉 B5+ 全面修护霜：泛红蜕皮的厚敷急救膏',
          body: '升级版 B5+（100ml）含有 5% 高浓度泛醇、羟基积雪草苷以及复合益生元精粹，膏体明显比 AESTURA 更厚实丰润，涂抹后会在脆弱表皮形成一层温和的封闭保护膜。遇到首尔冬季干冷大风吹到两颊泛红刺痛，或者刷酸、做完医美项目后局部起皮时，非常适合当作夜间急救修护膏局部厚敷，油性肌建议避开出油较多的 T 区点涂即可。100ml 大支装在免税店买双支组合单价折合相当优惠，很适合作为家庭常备修护膏一起囤货；配方温和到连儿童干燥泛红或冬季手肘起皮都能安心涂抹，出差旅行带一支能解决多种皮肤小状况，堪称秋冬洗漱包里的定心丸，敷完一觉醒来泛红就会退去大半，修复力十分可靠，家里常备两支才安心。',
        },
        {
          heading: '3. 科颜氏高保湿面霜的早晚搭配策略',
          body: '科颜氏高保湿面霜在韩国免税店同样常年位居销量前列，125ml 大罐双支装性价比非常突出。它依靠冰川保护蛋白与角鲨烷带来如绵密鲜奶油般的清爽水润肤感，吸收速度极快，白天后续叠加化学防晒和气垫粉底完全不打架搓泥。预算充足时可以用科颜氏负责晨间妆前轻盈保湿，晚上换用 AESTURA 或 B5+ 集中修护皮肤屏障。尤其是冬天频繁进出暖气房与零下室外时，这种“早补水、晚锁水”的搭配比单靠一瓶厚面霜更舒适透气；不过由于 125ml 玻璃大罐自重较沉，建议直接选机场免税提货省得占行李箱重量，日常也可以顺手买一瓶 50ml 轻便装随身携带，方便随时补充水分，四季都能稳定派上用场，全家共用也很合适，送礼也很体面大方，实用度极高。',
        },
        {
          heading: '4. 上妆服帖度与肤感细节横评',
          body: 'AESTURA 的脂质微囊融化后会呈柔软的半哑光水润膜感，很少与硅感妆前乳或粉扑产生搓泥现象；相比之下，理肤泉 B5+ 封闭性强且富含氧化锌等舒缓成分，如果白天直接大面积揉搓上脸容易泛白卡粉，因此更推荐放到晚间护肤最后一步，先挤黄豆大小在指腹温热乳化，再轻轻按压在干燥泛红部位。如果极端干燥的日子白天也想用 B5+，建议只取米粒大小按压在起皮处并等待五分钟吸收后再上防晒。而科颜氏通常涂完一两分钟表面就会变成清爽微润感，赶时间出门时几乎不需要等待成膜就能直接抹防晒，底妆全天都不易斑驳卡纹，尤其适合需要快速出门的旅行早晨，上镜服帖度明显提升，补妆也更服帖自然不易浮粉，拍照效果更好，上妆体验非常省心又持久。',
        },
        {
          heading: '5. 一句话选品结论：按肤况对号入手',
          body: '想买一瓶从深秋用到开春、早晚都能稳定使用的全能屏障保湿霜，闭眼入 AESTURA 365 保湿霜最省心；遇到皮肤屏障受损、刺痛脱皮急需夜间厚敷镇静时，备一支理肤泉 B5+ 当急救备品；如果最看重白天快速吸收和妆前轻盈不黏腻的体验，免税店入手科颜氏高保湿面霜双罐装依然是最稳妥的决定。对于换季容易敏感的混合肌来说，日常主力用 AESTURA 搭配一支 B5+ 应急就是最安心的冬季组合；逛街时不妨先在 Olive Young 试抹在手背上感受五分钟后的吸收黏腻度，再决定线上免税下单哪一款，选对质地就能轻松度过干燥冬季，回程也不用再额外买其他乳霜，省钱又省心，预算分配也更合理实用，轻松养出稳定好肤质，秋冬护肤不再踩雷、四季都好用，早晚都能安心维稳。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. AESTURA 每日保濕霜：皮膚科等級神經醯胺微囊',
          body: '出身韓國皮膚科體系的 AESTURA（80ml）主打乳霜中肉眼可見的脂質保濕微囊，接觸膚溫後迅速融化吸收，能溫和補足與肌膚相近的神經醯胺、膽固醇與脂肪酸。在 Olive Young 單條定價約 3 萬韓元出頭，於樂天免稅店買雙入組更實惠；保濕續航力出色卻不易致痘或厚重黏膩，非常適合作為乾肌與混合肌在秋冬季節的日常主力乳霜。加上無香料、低敏的軟管包裝設計既衛生又好帶出國，是許多人入手韓系修護霜的首選；而且 80ml 容量剛好在 100ml 隨身登機液體限制內，長途飛行的乾燥機艙裡也能隨時拿出來補擦保濕，擦完後肌膚馬上呈現飽滿柔嫩的觸感，隔天上妝也更服貼不易卡粉，整天都不容易緊繃。',
        },
        {
          heading: '2. 理膚泉 B5+ 全面修復霜：泛紅脫皮急救厚敷神隊友',
          body: '蘊含 5% 維他命原 B5、積雪草苷與益生元複合成分的 B5+（100ml），質地明顯比 AESTURA 更加濃潤厚實，塗抹後就像在乾燥受損部位蓋上一層溫和保護膜。旅途中遇到首爾乾冷寒風吹拂導致兩頰泛紅、或局部乾燥脫皮時，睡前局部厚敷能大幅加速穩定修護，偏油肌建議避開容易出油的 T 字部位單點使用即可。100ml 大容量在免稅店購買雙入組換算單價非常划算，很適合當作全家日常常備的急救修護霜；溫和低刺激的配方就連冬季手肘乾裂或換季局部乾癢也能放心塗抹，實用度極高，是秋冬出國必備的安心備品，敷完睡醒就能明顯感覺膚況穩定許多，乾燥緊繃感一掃而空，家裡常備兩條最放心，敏感期也能安心度過，修護效果有感。',
        },
        {
          heading: '3. 搭配契爾氏冰河醣蛋白保濕霜的早晚分工法',
          body: '契爾氏高保濕霜憑藉冰河醣蛋白與角鯊烷的輕盈水潤質地，在韓國免稅店始終名列熱銷前茅，125ml 大容量雙罐組換算單價非常划算。因為它吸收快又不黏膩，白天妝前擦也不易與防曬乳或氣墊底妝打架。建議白天用契爾氏快速打底保濕，夜晚再交給 AESTURA 或 B5+ 進行深層修護，兼顧服貼妝感與穩定膚況。尤其冬季頻繁進出暖氣室內與冷風戶外時，這種早晚分流保養法能同時避免出油脫妝與乾燥緊繃；不過 125ml 雙罐組頗有重量，建議直接在機場免稅領貨最省託運額度，平時出遊也可搭配 50ml 輕巧罐裝方便攜帶，隨時幫雙頰補充水份，一年四季都能穩定派上用場，全家共用也很適合，出差旅行都很方便，完全不佔隨身空間。',
        },
        {
          heading: '4. 質地吸收度與後續上妝表現比較',
          body: 'AESTURA 推開後會轉為柔和不黏膩的緞面觸感，白天搭配防曬或粉撲拍打底妝也不易起屑；理膚泉 B5+ 則因修護封閉性強、膏體偏厚且推開後略帶微白保護層，直接上妝較容易卡粉或泛白，因此建議留到夜間保養最後一步，先取適量於指腹溫熱乳化後輕壓在泛紅乾燥區，吸收效果最好。若寒流來襲白天也想局部救急使用 B5+，只需取米粒大小按壓在脫皮處並等五分鐘吸收即可。至於契爾氏通常塗抹一兩分鐘就會呈現清爽柔嫩觸感，趕著出門化妝時幾乎不必等待成膜就能直接擦防曬，持妝表現更加穩定，特別適合早晨時間緊湊的旅人，整天下來都不易斑駁脫妝，補妝也更加輕鬆服貼又自然，上鏡妝感更持久，拍起照來也更透亮自然、不顯乾紋，早晚都好用。',
        },
        {
          heading: '5. 依照肌膚需求快速決定入手哪一款',
          body: '需要一罐從秋天用到春天、早晚都能安心擦的日常神經醯胺修護霜，首選 AESTURA 每日保濕霜最不挑膚質；若是皮膚正在泛紅刺痛或局部脫皮需要急救厚敷，必備理膚泉 B5+；若重視白天上妝前的輕盈水感打底與快速吸收，在免稅店帶走契爾氏冰河醣蛋白保濕霜雙罐組最為適合。對換季容易不穩定的混合肌而言，平常擦 AESTURA 再常備一條 B5+ 應急就是最實用的冬季組合；逛街時也可以先到 Olive Young 試用區把三款並排抹在手背上，觀察五分鐘後的吸收與黏膩度再下決定，挑對質地就能輕鬆養出穩定水光肌，回國後也不用再額外花錢補買其他乳霜，預算配置更聰明，日常保養更省心又有效率，冬季出遊也能維持水潤好膚況，買對一次用到春天，四季備著都安心。',
        },
      ],
    },
  },
];
