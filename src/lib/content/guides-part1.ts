import type { GuideArticle } from './guides';
import {
  INCHEON_DUTY_FREE_SOURCE,
  INCHEON_TAX_REFUND_SOURCE,
  INCHEON_TRANSFER_SOURCE,
  KOREA_TAX_REFUND_SOURCE,
  LOTTE_DFS_BEAUTY_SOURCE,
  MISSHA_SKINCARE_SOURCE,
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
    updatedAt: '2026-12-19',
    sources: [KOREA_TAX_REFUND_SOURCE, INCHEON_TAX_REFUND_SOURCE, INCHEON_DUTY_FREE_SOURCE, INCHEON_TRANSFER_SOURCE],
    category: 'Travel Guide',
    readingMinutes: 7,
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
        'Retail cosmetics and skincare purchases remain eligible for tourist VAT refunds in 2026, while VAT refunds for medical/aesthetic clinic procedures ended on December 31, 2025.',
      ],
      ja: [
        '対象店舗の即時還付は1回の会計が15,000ウォン以上・1,000,000ウォン未満、滞在中の合計対象購入額5,000,000ウォン以下が条件。',
        '1回の会計が1,000,000ウォン以上の場合や店頭即時還付非対応店では、還付書類を受け取って空港で手続きする（未使用品とパスポート提示が必要になる場合あり）。',
        'オンライン免税店はパスポートどおりの氏名と出発便情報を入力し、搭乗前に引換券で受取カウンターと出発ターミナルを確認する。',
        '乗り継ぎ便がある場合は、不正開封防止袋（STEB）に入っていても経由地で液体が認められないことがあるため事前に航空会社へ確認する。',
        '2026年も化粧品・スキンケアなどの小売購入は外国人VAT還付の対象ですが、美容医療・皮膚科施術のVAT還付は2025年12月31日をもって終了しました。',
      ],
      'zh-CN': [
        '参与门店的即时退税适用于单笔满 15,000 韩元且低于 1,000,000 韩元的交易，同一次停留累计上限为 5,000,000 韩元。',
        '若单笔达到 1,000,000 韩元或门店不支持收银台直退，请索取退税凭证并在离境时按要求携未使用商品前往机场办理。',
        '线上免税店下单务必按护照和机票填写姓名及航班号，出发前确认提货凭证上注明的航站楼与柜台位置。',
        '如有中转航班，购买大容量液体免税品前请先向航司确认中转安检规定，并全程保持防拆密封袋完好不拆封。',
        '2026 年起化妆品及护肤品零售消费仍适用旅客 VAT 退税，但医美与皮肤科诊疗项目的 VAT 退税已于 2025年12月31日 结束。',
      ],
      'zh-TW': [
        '合作門市的即時退稅適用於單筆滿 15,000 韓元且低於 1,000,000 韓元的交易，單次停留累計上限為 5,000,000 韓元。',
        '若單筆達 1,000,000 韓元或店家僅提供退稅單，請於結帳時索取憑證並保留未開封商品至機場依指示辦理退稅。',
        '預訂機場取貨免稅品時須與護照及訂位紀錄完全一致，出發前請核對取貨憑證上的航廈與取貨櫃檯。',
        '若有轉機行程，購買大容量免稅液體前請先向航空公司確認轉機安檢規定，並全程維持防拆密封袋完整不拆封。',
        '2026 年美妝保養品零售消費仍可辦理旅客 VAT 退稅，但醫美與皮膚科療程的 VAT 退稅已於 2025年12月31日 結束。',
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
          heading: '1. Understanding Korea’s Three Duty-Free and Tax-Free Purchase Paths',
          body: 'International visitors buying cosmetics in Seoul encounter three distinct tax-handling systems, and mixing them up costs both money and time at the airport. First, downtown and online duty-free stores such as Lotte Duty Free sell goods in USD completely free of Korean VAT and customs duties upfront, holding your sealed bags for pickup airside after departure security. Second, participating street-level retailers—including Olive Young tourist branches, MISSHA flagships, and department stores—support immediate tax deduction at checkout when you present your physical passport. Third, stores displaying a general Tax Free badge without register deduction issue paper or electronic refund slips that you validate through airport kiosks or customs counters before flying out.',
        },
        {
          heading: '2. Official 2026 Thresholds and Caps for Immediate Store Tax Refunds',
          body: 'Before counting on an instant discount at a Myeongdong, Hongdae, or Seongsu counter, verify that your receipt stays inside South Korea’s official immediate-refund window. Each individual transaction at a participating retailer must total at least KRW 15,000 and strictly under KRW 1,000,000, while your cumulative immediate-refund purchases across your entire trip cannot exceed KRW 5,000,000. Remember that hitting KRW 1,000,000 on the dot crosses out of instant register deduction and moves that basket into the standard airport refund workflow instead. Because Korea’s 10% VAT and local processing fees yield varying net deductions depending on total basket tier and refund operator, inspect the itemized receipt deduction before tapping your card rather than estimating a fixed flat percentage.',
        },
        {
          heading: '3. Immediate Store Deduction vs. Airport Voucher Processing for Heavy Liquids',
          body: 'If a single receipt reaches KRW 1,000,000, or if a neighborhood shop only issues a paper tax-refund slip, keep your unused cosmetic boxes sealed and accessible when arriving at Incheon or Gimpo Airport. Purchases exceeding 100 mL per bottle—such as 200 mL barrier lotions, glass toner packs, or cleansing oils—must travel inside your checked suitcase, not cabin bags. At Incheon Airport, visit the self-service tax-refund kiosk or customs desk to scan your slips before handing over checked luggage, notifying airline check-in staff if physical inspection of tax-free items is requested. Once checked baggage is accepted, collect cash KRW or card-refund confirmation inside the departure concourse beyond security.',
        },
        {
          heading: '4. Booking Online Duty-Free Cosmetics and Exact Cutoff Schedules',
          body: 'Shopping via Lotte Duty Free online or mobile before departure removes checked-luggage weight concerns because your purchases sit behind airport security until boarding day. Enter your given name, surname, passport number, and outbound flight code identically to your airline e-ticket—a middle-name mismatch or swapped digit can delay pickup counter verification. Most Korean online duty-free stores allow pre-orders up until several hours before departure depending on whether merchandise sits in bonded downtown stock or airport warehouses; lock in fragile glass ampoules and heavyweight multi-pack creams at least one full evening ahead so last-minute flight delays or app outages never interrupt checkout.',
        },
        {
          heading: '5. Terminal Pickup Logistics at Incheon T1, Concourse, T2, and Gimpo',
          body: 'Confirm both the airline terminal and the exact duty-free pickup desk number printed on your exchange voucher before departure morning. Incheon Terminal 1, the satellite Concourse gates (reachable only by automated shuttle train), Terminal 2, and Gimpo International Airport operate separate branded desks that close promptly prior to boarding. Plan to finish security and immigration 40 to 60 minutes before boarding begins so you can queue calmly, present your physical passport, boarding pass, and digital exchange barcode, and inspect every item inside your pickup bag while standing right at the counter so any missing duo box or shattered jar can be documented on the spot.',
        },
        {
          heading: '6. Connecting Flights and Sealed STEB Security Bag Restrictions',
          body: 'Nonstop passengers returning home face few liquid headaches with airside duty-free pickups, yet travelers flying through an intermediate hub—such as Tokyo, Taipei, Hong Kong, Singapore, or European gateways—must verify STEB rules in advance. Airport duty-free staff seal liquids above 100 mL inside a standardized Security Tamper-Evident Bag (STEB) alongside a clearly visible dated purchase receipt. Keep that bag completely unopened through every layover; breaking the adhesive strip even once for photography guarantees confiscation at transit security. Furthermore, certain connecting countries enforce strict transit screening exemptions or limit STEB acceptance based on issuing airport lists, so consult your airline before ordering oversized toners on a multi-leg itinerary.',
        },
        {
          heading: '7. Real Unit-Price Math: Duty-Free Sets vs. Road-Shop Tax-Refund Promos',
          body: 'To ensure every KRW or USD goes furthest, compare total usable volume rather than banner percentages alone. For example, a Lotte Duty Free twin pack containing two full 80 mL barrier creams paid in USD with member coupons often undercuts two individual street-shop tubes even after a road-shop instant passport deduction. Conversely, during a quarterly Olive Young seasonal sale or a MISSHA 1+1 event, a street bundle packing a full jar plus a full refill pouch can edge out airport duty-free pricing. Separate cardboard sample sachets from primary full-size milliliters in your head, always pay KRW terminals in local currency rather than dynamic home-currency conversion, and photograph every refund slip before packing.',
        },
        {
          heading: '8. Departure-Day Documents and Baggage Split Checklist',
          body: 'Run through a quick four-item departure checklist the night before your flight: keep your physical passport in an outer travel wallet because smartphone photos do not satisfy retail immediate-refund terminals or airport customs scanners; stash all street-bought liquids larger than 100 mL inside cushion bags in your checked luggage prior to terminal arrival unless an inspection counter specifically needs to view them first; hold paper tax-free vouchers, airline boarding passes, and duty-free pickup QR codes together in one zip folder; and keep duty-free bags sealed untouched until you clear your final arrival airport back home.',
        },
        {
          heading: '9. Common Airport Kiosk and Passport Cap Mistakes to Avoid',
          body: 'Three avoidable errors trip up departing beauty shoppers at Incheon and Gimpo every week. First, checking luggage before visiting the departure-hall tax-refund kiosk when holding oversized serum receipts blocks customs validation if an officer requests visual verification of unused bottles; always check customs status before dropping checked bags at the airline belt. Second, splitting an oversized purchase artificially inside one shop without realizing Korea tracks total stay limits per passport number can stall immediate deductions once your cumulative total approaches KRW 5,000,000 across Myeongdong and Seongsu receipts. Third, accidentally opening a Lotte Duty Free purchase receipt sticker or resealing a torn STEB bag at a cafe past Korean security renders the liquid ineligible for protected airside transit on connecting international sectors—wait until final home arrival before unboxing.',
        },
      ],
      ja: [
        {
          heading: '1. 韓国コスメ購入で押さえるべき3つの免税・還付ルート',
          body: '韓国でのショッピングには大きく3つの免税ルートがあり、違いを理解しておくと当日の空港で迷いません。第1にロッテ免税店などの事前免税はUSD建てで税金が最初から引かれており、出国審査後の制限エリアで受け取る仕組みです。第2に対象路面店（オリーブヤングやMISSHAなど）の「即時還付」はレジでパスポート原本を提示してその場で税額を差し引きます。第3に空港キオスク・税関確認を経て受け取る「事後還付書類方式」は、1回の会計が大きい場合やレジ即時還付非対応店で使われます。',
        },
        {
          heading: '2. 2026年公式基準：店頭即時還付の金額条件と上限ルール',
          body: '明洞・弘大・聖水などの対象店でレジ即時還付を受けるには、公式の金額条件を満たす必要があります。1回の会計が15,000ウォン以上・1,000,000ウォン未満であること、そして1回の韓国内滞在における即時還付対象購入の合計が5,000,000ウォン以下であることです。会計額がちょうど1,000,000ウォンに達すると店頭即時還付の対象外となり、空港での還付手続きへ切り替わります。還付手数料差引後の実質控除額は購入帯と代行事業者によって異なるため、レシートの控除額表示を会計時に確認してください。',
        },
        {
          heading: '3. 大容量液体（100mL超）と還付書類を扱う空港手順',
          body: '1会計が1,000,000ウォン以上になった場合や還付書類のみ受け取った場合は、未使用・未開封のまま商品を持参して仁川または金浦空港へ向かいます。100mLを超える化粧水やクレンジングは機内持ち込みができないため受託手荷物に入れる必要があります。空港では荷物を預ける前にキオスク端末や税関で書類登録を行い、現物確認が必要な場合はチェックイン係員に申告してから受託手荷物を預け、出国審査後に還付金を受け取ります。',
        },
        {
          heading: '4. オンライン免税店の予約入力と購入締切時間の注意点',
          body: 'ロッテ免税店オンラインで事前予約しておけば、重いガラス瓶を持ち歩く負担がなくなり受託手荷物の重量も節約できます。入力時はパスポート記載のスペル・パスポート番号・帰国便名を航空券どおり正確に登録してください。利用ターミナルや在庫倉庫によって出発数時間前〜前日まで締切時間が設定されているため、出発前夜までに決済を済ませておくと安心です。',
        },
        {
          heading: '5. 仁川T1・コンコース・T2・金浦空港の受取カウンター動線',
          body: '仁川空港は第1ターミナル（T1）、シャトルトレインで移動するコンコース（搭乗棟）、第2ターミナル（T2）で免税品受取デスクが完全に分かれています。出発前に引換券のデスク番号を確認し、保安検査後〜搭乗開始40〜60分前にはカウンターへ到着しておきましょう。受取時はパスポート・搭乗券・引換券を提示し、その場で本数やセット箱の破損がないか必ず中身を確認してください。',
        },
        {
          heading: '6. 乗り継ぎ便利用時のSTEB不正開封防止袋と保安検査ルール',
          body: '日本への直行便なら空港受取の免税品液体をそのまま持ち込めますが、第三国を経由して乗り継ぐ場合は要注意です。免税店では100mL超の液体をレシート視認可能な不正開封防止袋（STEB）に封入して渡しますが、経由地の保安検査ルールによってはSTEB袋が未開封でも没収対象となる場合があります。乗り継ぎ旅程では絶対に袋を開けず、事前に利用航空会社と経由空港の液体規定を確認してください。',
        },
        {
          heading: '7. 免税店デュオ vs 路面店セール＋即時還付の比較術',
          body: 'どちらがお得かは「総容量（mL）と最終決済通貨」で比べると明確です。エストラやソルファスなどの保湿クリーム2本組はロッテ免税店のUSD会員割引＋クーポンが有利になりやすく、一方でオリーブヤングの限定企画セットやMISSHAの1+1セールはパスポート即時還付を組み合わせることで同水準まで迫ることがあります。決済端末では外貨建て変換（DCC）を避け、現地通貨ウォン建て決済を選ぶのも手数料節約の基本です。',
        },
        {
          heading: '8. 出国前夜に確認したい書類・パッキング最終チェック',
          body: '出発前夜に4点を確認しましょう。①パスポート原本（写真やコピー不可）をすぐ取り出せる場所へ入れる、②100mL超の路面店購入コスメは受託手荷物用ジップ袋へまとめる、③紙の還付書類・引換券QRコード・搭乗券を1つのフォルダに揃える、④空港受取の免税品STEB袋は最終到着地に着くまで開封しないことです。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 先分清韩国购物退税与免税店购物的三大路径',
          body: '在首尔购买美妆通常涉及三种不同的免税结算模式：第一类是乐天免税店等线上及市区免税店，采用美元标价且已免除税费，商品会在出境安检后由机场隔离区柜台交付；第二类是参与即买即退的 Olive Young、MISSHA 等线下门店，凭护照原件在收银台直接扣除税额；第三类则是门店开具退税单据，离境时在机场自助机与海关核验后再于退税柜台领款或退回银行卡。',
        },
        {
          heading: '2. 2026 年官方规则：门店即时退税的金额区间与停留累计上限',
          body: '前往明洞、弘大或圣水洞逛街时，务必确认消费金额落在官方即时退税范围之内：参与门店单笔订单须满 15,000 韩元且严格低于 1,000,000 韩元，同一趟在韩停留期间适用即时退税的总消费金额不得超过 5,000,000 韩元。一旦单笔金额刚好达到 1,000,000 韩元，收银台就无法现场扣税，必须改走机场退税单流程。由于不同消费档位与退税运营商的手续费结构有差异，结算后请以小票实际扣减净额为准。',
        },
        {
          heading: '3. 大于 100mL 液体商品的退税核验与托运顺序',
          body: '若某张小票金额达到 1,000,000 韩元以上，或你逛的门店只开具传统退税凭证，请保持商品未开封、未使用状态带到仁川或金浦机场。所有单瓶容量超过 100mL 的爽肤水、卸妆油或大罐面霜不能随身带进客舱，必须在办理行李托运前先完成自助退税机扫描及所需海关查验，并主动告知值机柜台有退税物品需核对后再交付托运，进入隔离区后再前往退税窗口完成领款。',
        },
        {
          heading: '4. 线上预订机场提货免税品的填写核对与截单时间',
          body: '通过乐天免税店官网或 App 提前下单，能把沉重的玻璃精华和礼盒留到机场隔离区提货，彻底释放托运行李重量。下单时姓名拼音、护照号与回程航班号必须与机票完全一致，任何字符误差都可能影响柜台核验发放。各地门店与机场仓库针对不同航站楼设有明确截单时间（通常为起飞前数小时），建议最迟在回国前一天晚间锁单付款，以免临近起飞因航班信息变更或网络波动错过截止窗口。',
        },
        {
          heading: '5. 仁川 T1、卫星厅（Concourse）、T2 与金浦机场取货动线',
          body: '仁川机场第一航站楼、需搭乘捷运接驳的登机楼卫星厅、第二航站楼以及金浦国际机场分别设有独立免税品提货点。抵达机场前请对照提货单确认对应柜台编号，安检出境后建议在登机前 40–60 分钟到达提货柜台排队。领取时请备妥护照原件、登机牌与提货二维码，并在柜台当面清点件数与玻璃瓶是否完好，发现漏装或破损可立即由工作人员记录处理。',
        },
        {
          heading: '6. 境外中转联程航班携带 STEB 防拆免税袋的重要提醒',
          body: '直飞回国旅客在机场提货后通常可直接登机，但如果在东京、台北、香港、新加坡或欧洲机场转机，购买大瓶液体前必须先向承运航司核对中转安检规定。韩国免税柜台会将超量液体封装进印有安全封条的 STEB 透明防拆袋并附入内含日期的小票。联程飞行途中千万不要拆开或破坏袋口封条；同时部分国家对中转免税袋的来源地也有白名单限制，跨航司中转尤须提前核实。',
        },
        {
          heading: '7. 怎么比更划算：免税双支装 vs 街头大促叠加即买即退',
          body: '真正精准比价要把重心放在每毫升正装净价上，而非单纯被促销百分比吸引。高保湿面霜和精粹双支装在乐天免税店叠加积分券后的单价常常领先街头；但如果碰上 Olive Young 季度大促赠送同款正装替换芯，或 MISSHA 门店举办买一送一再叠即买即退，街头门店反而可能胜出。刷外币卡结算时请务必选择以韩元原币扣款，避开 DCC 动态货币转换带来的额外汇兑成本。',
        },
        {
          heading: '8. 回国前夜必查的四项单据与打包收尾清单',
          body: '临行前一晚请花一分钟完成四步确认：第一，把实体护照放在顺手夹层，手机照片无法办理退税或提货核验；第二，街头购买的 100mL 以上水乳精华提前装入托运行李防撞袋（若须海关注检则留到检毕再封箱）；第三，将纸质退税单、登机牌与免税提货二维码集中收在同一个卡包；第四，免税柜台领取的 STEB 密封液体袋直到落地抵达最终目的地后再拆封。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 先搞懂韓國購物的三種免稅與退稅運作方式',
          body: '在首爾買美妝會遇到三套完全不同的免稅結帳路徑：第一種是以樂天免稅店為代表的預先免稅系統，直接以美元定價並於出境管制區內取貨；第二種是合作實體門市（如 Olive Young 觀光分店或 MISSHA 直營店）於收銀台刷護照正本直接扣抵的門市即時退稅；第三種則是由店家先開立紙本或電子退稅憑證，待旅客於離境當天至機場機台與海關查驗後再領取退稅金額。',
        },
        {
          heading: '2. 2026 年官方規定：門市即時退稅的金額門檻與停留上限',
          body: '在明洞、弘大或聖水洞逛街想享有現場扣抵，單筆交易金額須落於韓國官方規定區間內：單張收據至少滿 15,000 韓元且嚴格低於 1,000,000 韓元，同一趟入境停留期間的累計即時退稅消費總額不可超過 5,000,000 韓元。若單筆剛好達 1,000,000 韓元就會超出門市直退上限，須改開機場退稅憑證。因不同金額級距與退稅公司手續費不同，實際減免金額請以結帳收據顯示為準。',
        },
        {
          heading: '3. 超過 100mL 大瓶液體的機場退稅與託運先後順序',
          body: '遇到單筆超過百萬韓元或只開立退稅單的門市消費，請維持包裝完整與未開封狀態帶往仁川或金浦機場。凡容量超過 100mL 的化妝水、卸妝油與乳霜瓶罐均須放入託運行李，切記不可先拖運完才去掃描退稅單。請先至退稅機台或海關櫃檯完成登錄查驗，並在報到託運時提醒地勤有免稅查驗件，進入出境管制區後再領取現金或核對信用卡入帳紀錄。',
        },
        {
          heading: '4. 線上預訂機場免稅品的資料核對與截單時間',
          body: '透過樂天免稅店網站或 App 事先訂好重瓶精華與雙入禮盒，能讓商品留在出境後取貨，徹底省下託運重量與防摔煩惱。結帳務必核對英文姓名拼音、護照號碼與回程班機代碼與電子機票完全相符。因各航廈倉庫調撥規定不同，多數免稅店會在班機起飛前數小時停止下單，建議至少於回國前一晚完成結帳並截圖保留取貨憑證。',
        },
        {
          heading: '5. 仁川 T1、登機廊（Concourse）、T2 與金浦機場取貨實務',
          body: '仁川第一航廈、須搭接駁列車前往的登機廊衛星廳、第二航廈以及金浦機場各自設有獨立領貨櫃檯。建議過完安檢與證照查驗後，最晚於登機前 40～60 分鐘前往憑證註明的櫃檯號碼領貨。領取時出示護照正本、登機證與條碼，務必當場核對瓶數與外盒封膜是否齊全，若有短少或破損可立刻請櫃檯人員處理。',
        },
        {
          heading: '6. 轉機行程必讀：STEB 防拆保安袋與中轉安檢限制',
          body: '直飛返國旅客取貨後即可安心帶上飛機，但若回程須經第三地中轉（如東京、香港、新加坡或歐美機場），訂購大容量免稅液體前請務必先向航空公司確認中轉機場的安檢認可規定。免稅櫃檯會把超量液體封進附有明顯收據的 STEB 透明防拆保安袋內，整段轉機期間絕對不可撕開封條，否則在中轉安檢站極可能遭到沒收。',
        },
        {
          heading: '7. 精準比價實戰：免稅雙入組 vs 門市優惠加現場退稅',
          body: '比較兩邊誰更省時，請把注意力放在「正貨＋補充蕊總容量」的每毫升單價上。專櫃等級修護乳霜與抗老精華雙入組，在樂天免稅店搭配美元折扣與折價券通常極具價格優勢；但逢 Olive Young 季節檔期贈送同款補充瓶，或 MISSHA 舉辦買一送一活動再疊加現場護照退稅，街邊專賣店也可能追平甚至勝出。刷外國信用卡務必勾選韓元原幣計價，避免 DCC 動態匯率加價。',
        },
        {
          heading: '8. 出境前一晚的證件與行李分類確認清單',
          body: '收好行李箱前花一分鐘檢查這四點：第一，隨身攜帶實體護照正本（手機翻拍畫面無法辦理門市退稅或領取免稅品）；第二，市區購入超過 100mL 的瓶罐確實放入託運行李防漏袋內；第三，將紙本退稅單、登機證與取貨條碼收進同一個透明資料夾；第四，出境後領取的 STEB 密封免稅液體維持完好直到抵達最終家鄉機場再拆箱整理。',
        },
      ],
    },
  },
  {
    slug: 'missha-bestsellers-bb-cream-vs-artemisia',
    publishedAt: '2026-11-05',
    updatedAt: '2026-12-03',
    sources: [MISSHA_SKINCARE_SOURCE, KOREA_TAX_REFUND_SOURCE],
    category: 'Product Review',
    readingMinutes: 7,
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
    keyTakeaways: {
      en: [
        'Swatch BB Cream RX shades #21 Light Beige and #23 Natural Beige along your jawline and check them in daylight outside the store before buying multipacks.',
        'Use Ganghwa double-fermented Artemisia Calming Essence for heat or travel redness, and step up to Time Revolution Primestem100 (up to 55,000 KRW) for mature barrier bounce.',
        'Compare road-shop 1+1 promotions plus passport immediate tax refunds (15,000+ KRW) against Lotte Duty Free twin sets before deciding.',
        'Pack glass Artemisia bottles carefully in checked luggage, while 50 mL BB Cream RX tubes comply easily with carry-on 100 mL liquid rules.',
      ],
      ja: [
        'BBクリームRXの21号・23号は手の甲ではなくフェイスラインに伸ばし、店頭外の自然光で馴染みを確認してからまとめ買いする。',
        '赤みやほてり鎮静には江華島産ヨモギエッセンス、ハリ・弾力ケアにはプライムステム100（最大55,000ウォン帯）と目的で使い分ける。',
        '明洞・弘大直営店の1+1セール＋即時還付（15,000ウォン〜）とロッテ免税店セットの1本あたり単価を必ず比較する。',
        '50mLのBBクリームRXは機内持ち込み可、150mLのガラス製ヨモギ化粧水は受託手荷物用として緩衝材で保護する。',
      ],
      'zh-CN': [
        '试色大红 BB 霜 RX 的 21 号与 23 号时请点涂在下颌线，并在店外自然光下观察 5 分钟后再决定囤货支数。',
        '晒后泛红敏感主打江华岛发酵艾草精华，熟龄抗初老与紧致护理则选择 Primestem100 系列（最高约 55,000 韩元档）。',
        '入手多支时对比直营门店 1+1 促销叠加即买即退（满 15,000 韩元）与免税店双支装实际单价。',
        '50mL 管装 BB 霜可直接随身登机，150mL 玻璃瓶艾草精华须裹好气泡膜放入托运行李。',
      ],
      'zh-TW': [
        '試色 BB 霜 RX #21 與 #23 時請塗抹於下顎線交界，並至店外自然光檢視五分鐘貼合度再決定採購數量。',
        '敏感泛紅舒緩首選江華島雙重發酵艾草精華，進階緊緻彈性保養則對應 Primestem100 系列（最高約 55,000 韓元價位）。',
        '大量購入前先對照直營門市 1+1 優惠加現場退稅（滿 15,000 韓元）與免稅店多入組每支均價。',
        '50mL 軟管 BB 霜可隨身登機，150mL 玻璃瓶裝艾草神仙水須妥善防撞並改放託運行李。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'MISSHA Bestsellers & BB Shade Chart (8,000–55,000 KRW)',
        ja: 'MISSHA 人気定番ラインナップ＆BB色選び早見表（8,000〜55,000ウォン）',
        'zh-CN': 'MISSHA 热销代表作与 BB 色号对照表（8,000–55,000 韩元）',
        'zh-TW': 'MISSHA 熱銷經典單品與 BB 色號對照表（8,000–55,000 韓元）',
      },
      columns: {
        en: ['Product / Shade', 'Undertone or Key Active', 'Finish / Texture', 'Best Skin Profile', 'Typical KRW Range'],
        ja: ['商品名・色番号', 'アンダートーン／主要成分', '仕上がり・質感', 'おすすめの肌悩み', '店頭目安価格'],
        'zh-CN': ['单品 / 色号', '色调或核心成分', '妆效 / 质地特征', '适合人群与场景', '常见韩元价位'],
        'zh-TW': ['單品 / 色號', '色調或核心成分', '妝效 / 質地表現', '適合膚況與場景', '常見韓元價位'],
      },
      rows: {
        en: [
          ['BB Cream RX #17 Bright Beige', 'Neutral-cool fair beige', 'Satin high-coverage cushion cream', 'Very fair or brightened Korean porcelain finish', '16,000–18,000 KRW (50 mL)'],
          ['BB Cream RX #21 Light Beige', 'Clear light beige (warm-neutral)', 'Satin balanced glow', 'Fair-to-light skin tones seeking radiant evening tone', '16,000–18,000 KRW (50 mL)'],
          ['BB Cream RX #23 Natural Beige', 'Muted natural yellow-beige', 'Satin skin-like blend', 'Light-medium tones or redness-prone cheeks', '16,000–18,000 KRW (50 mL)'],
          ['BB Cream RX #25 Warm Beige', 'Warm golden-sand beige', 'Smooth medium-full cream', 'Medium-tan skin avoiding gray cast', '16,000–18,000 KRW (50 mL)'],
          ['Artemisia Calming Essence', 'Ganghwa double-fermented mugwort', 'Watery cooling liquid', 'Flushed, sensitive, or heat-irritated skin', '28,000–38,000 KRW (150 mL)'],
          ['Time Revolution Primestem100', 'Angelica + barrier peptides', 'Rich elastic serum & cream', 'Mature dry skin targeting firmness', '38,000–55,000 KRW'],
        ],
        ja: [
          ['BBクリームRX 17号 ブライト', '明るいニュートラル〜クール寄り', 'セミツヤ・高カバークリーム', '色白肌・韓国風トーンアップ重視', '16,000〜18,000ウォン'],
          ['BBクリームRX 21号 ライト', '明るい標準ライトベージュ', '自然なツヤと均一カバー', '日本の標準〜やや色白の肌トーン', '16,000〜18,000ウォン'],
          ['BBクリームRX 23号 ナチュラル', '黄み寄りの落ち着いたベージュ', '素肌感ある密着仕上げ', '標準〜ヘルシー肌・赤み補正重視', '16,000〜18,000ウォン'],
          ['BBクリームRX 25号 ウォーム', '健康的なウォームサンド系', '白浮きしない伸び良い質感', '小麦肌・日焼け後の首元合わせ', '16,000〜18,000ウォン'],
          ['ヨモギ鎮静エッセンス', '江華島産二重発酵ヨモギエキス', 'シャバシャバ系クール化粧水', '乾燥・ほてり・敏感ゆらぎ肌', '28,000〜38,000ウォン'],
          ['プライムステム100 クリーム・目元', 'アンジェリカ根・バリアペプチド', '濃密ハリ密着タイプ', 'ハリ不足・エイジングケア重視', '38,000〜55,000ウォン'],
        ],
        'zh-CN': [
          ['大红 BB 霜 RX #17 亮白米', '偏冷白瓷浅米调', '奶油微光泽高遮瑕', '白皙一白肤色或喜欢明显提亮者', '16,000–18,000 韩元 (50mL)'],
          ['大红 BB 霜 RX #21 浅米色', '中性偏亮清透米调', '自然缎光均匀贴肤', '黄一白至二白大众提亮需求', '16,000–18,000 韩元 (50mL)'],
          ['大红 BB 霜 RX #23 自然米色', '自然黄调中浅米色', '融肤度极佳不假面', '自然肤色或想遮盖两颊红血丝', '16,000–18,000 韩元 (50mL)'],
          ['大红 BB 霜 RX #25 暖小麦色', '暖金色健康米调', '顺滑服帖零灰感', '健康小麦肤色或脖子偏深人群', '16,000–18,000 韩元 (50mL)'],
          ['强化岛艾草舒缓精华水', '双重发酵纯艾草精粹', '清爽舒缓水感质地', '泛红发热肌与换季维稳护肤', '28,000–38,000 韩元 (150mL)'],
          ['Time Revolution Primestem100', '当归植萃与弹力肽复合物', '润泽高弹面霜/眼霜', '熟龄干皮抗皱与下颌线紧致', '38,000–55,000 韩元'],
        ],
        'zh-TW': [
          ['BB 霜 RX #17 明亮米', '中性偏冷白皙色調', '緞光高遮瑕乳霜', '偏白肌膚或喜愛明顯韓系提亮者', '16,000–18,000 韓元 (50mL)'],
          ['BB 霜 RX #21 亮膚米', '清透自然淺米調', '自然微光服貼妝效', '亞洲一般白皙至自然偏白膚色', '16,000–18,000 韓元 (50mL)'],
          ['BB 霜 RX #23 自然米', '柔和自然暖黃調', '原生好皮低粉感', '自然健康膚色與臉頰泛紅修飾', '16,000–18,000 韓元 (50mL)'],
          ['BB 霜 RX #25 暖麥色', '暖金調健康砂色', '滑順延展不泛灰', '健康膚色或偏好自然陰影修飾者', '16,000–18,000 韓元 (50mL)'],
          ['艾草舒緩神仙水', '江華島雙重發酵艾草', '水感清爽降溫液態', '泛紅敏弱、冷熱溫差躁動肌', '28,000–38,000 韓元 (150mL)'],
          ['Time Revolution Primestem100', '歐當歸根與抗老胜肽', '濃厚彈力乳霜／眼霜', '熟齡乾燥肌拉提與彈性保養', '38,000–55,000 韓元'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. M Perfect Cover BB Cream RX: Natural Coverage That Still Dominates Ranks',
          body: 'Few Korean base products maintain a decade-long following like MISSHA’s signature red-tube M Perfect Cover BB Cream, and the upgraded RX version continues to anchor the brand’s Seoul #1 spot on weekly ranking charts. Formulated with an 8-type hyaluronic acid complex, collagen, and ceramides alongside built-in SPF42/PA+++ protection, RX bridges cushion-level radiance with reliable coverage over blemishes, redness, and post-acne marks. Earlier BB generations gained a reputation for oxidizing into an ashy gray undertone on medium skin after lunchtime; the RX reformulation shifts the pigment balance warmer and clearer so shades blend cleanly across a full eight-hour sightseeing day without creasing around smile lines.',
        },
        {
          heading: '2. Complete RX Shade-Matching Guide: #17, #21, #23, and #25 in Daylight',
          body: 'Because Korean base shades typically sit half a tone brighter than Western or North American foundation bottles, guessing your color online often produces a pale mask effect in outdoor photos. Fair or porcelain skin tones usually prefer #17 Bright Beige or #21 Light Beige, with #21 ranking as the universal bright neutral bestseller across Asia. Light-medium, warm, or redness-prone complexions generally achieve the cleanest jawline match in #23 Natural Beige, while golden or sun-kissed tones look most cohesive in #25 Warm Beige. When testing inside Myeongdong or Hongdae stores, dot #21 and #23 along your lower cheek—never the back of your tanned hand—step just outside the door for five minutes of daylight, and blend both edges before buying multiple gift tubes.',
        },
        {
          heading: '3. Ganghwa Artemisia Line: Double-Fermented Relief for Heated or Reactive Skin',
          body: 'On the skincare side of the store, MISSHA’s Time Revolution Artemisia Calming collection addresses one of the biggest travel skin complaints: sudden flushing, barrier tightness, and stress breakouts triggered by dry airplane air and changing local water. Harvested from coastal Ganghwa Island and naturally double-fermented first in warm environments and then inside breathable Korean clay jars, the Artemisia Treatment Essence delivers single-focus mugwort relief in an alcohol-free, lightweight watery texture. Travelers routinely keep a pack of thin cotton sheets at their hotel to soak two cheek compresses for five minutes at night, visibly cooling sun-exposed or windburned redness without heavy cream residue.',
        },
        {
          heading: '4. Stepping Up to Time Revolution Primestem100 and Chogongjin (Up to 55,000 KRW)',
          body: 'While Artemisia targets daily calming and BB Cream RX handles morning coverage in the 16,000–38,000 KRW tier, MISSHA’s store catalog reaches up to 55,000 KRW for its concentrated firming and anti-aging skincare lines. Standing out on weekly rankings are Time Revolution Primestem100 Eye Cream, Lifting Serum, and Cream, formulated with plant stem extracts and barrier lipids for mature or severely dehydrated skin, alongside the herbal Chogongjin Sulbon brightening range packaged as prestige gifting jars. Shoppers seeking high-performance Korean fermented skincare at roughly half department-store counter pricing often pair an Artemisia essence base with Primestem100 night cream.',
        },
        {
          heading: '5. MISSHA Road-Shop 1+1 Deals vs. Duty-Free Twin Packs',
          body: 'Scoring true value on MISSHA requires watching promotional calendars closely rather than paying full sticker price on day one. Official Myeongdong, Hongdae, and Seongsu brand stores rotate frequent 1+1 events, Black Friday weeks, and 30–50% seasonal markdowns where a 16,000–18,000 KRW BB Cream RX tube drops effectively in half when purchased in pairs—and tourist counters frequently include instant passport tax deduction on 15,000+ KRW receipts plus sample sachets. Check both tube crimps for expiration dates ending in 까지, and compare against Lotte Duty Free twin bundles online if stocking up on heavier 150 mL glass Artemisia bottles.',
        },
        {
          heading: '6. Exact AM Layering Protocol: Artemisia Essence Under BB Cream RX',
          body: 'Rushing heavy occlusive creams underneath BB Cream RX often causes makeup to slide off the T-zone by midday. Instead, use a structured three-step travel morning routine: press two thin palms of Artemisia Calming Essence into damp skin immediately after cleansing, seal lightly with a fast-absorbing gel cream or Primestem100 emulsion, and wait two full minutes for skincare to settle cleanly. Squeeze a single pea-sized drop of M Perfect Cover BB Cream RX onto the back of your hand and press it outward from the center of your face using a slightly damp makeup sponge, finishing with translucent powder strictly around the nose wings and under-eye crease.',
        },
        {
          heading: '7. Carry-On Packing Rules and Companion Product Checklist',
          body: 'MISSHA’s hero items divide naturally between cabin bags and checked luggage at Incheon Airport. Because M Perfect Cover BB Cream RX comes in a shatterproof 50 mL squeeze tube—and MISSHA’s bestselling Ultra Powerproof Thin Pen Liners and Thin Mascaras (ranging around 8,000–14,000 KRW) take almost zero space—your color cosmetics easily slip straight into your 1-liter carry-on liquid zip pouch. By contrast, full-size 150 mL glass Artemisia bottles and 200 mL Super Aqua Hyalron Toner Pad tubs exceed airport 100 mL carry-on thresholds, so wrap jars tightly inside thick sweater layers inside your checked bag or ask staff for padded foam sleeves at checkout.',
        },
        {
          heading: '8. Cushion vs. BB Cream RX: How Tourists Should Pick Inside MISSHA Stores',
          body: 'Shoppers browsing Seoul counters often debate between MISSHA Stay Cushion or Glow Cushion Light (featured in weekly rankings around 18,000–24,000 KRW) and the classic M Perfect Cover BB Cream RX tube. Choose a cushion compact when you want mirror-assisted midday touch-ups in cafes or after humid subway commutes and prefer lighter sheer-to-medium buildability. Pick the 50 mL BB Cream RX tube when maximizing coverage per dollar, packing light for week-long trips, or layering a moisturizing barrier base against chilly outdoor gusts—a single RX tube generally outlasts two liquid cushion sponges and never dries out inside carry-on bags.',
        },
        {
          heading: '9. Checking Batch Dates and Counter Samples Before You Leave',
          body: 'Before walking out of any Myeongdong or Hongdae MISSHA branch, inspect the crimped seam on squeeze tubes and printed base markings on glass bottles: 까지 marks the expiration deadline, while 제조 shows only when the cream left the factory floor. If grabbing 1+1 bundles for gifts six months from now, ask staff for fresher stock from rear drawers rather than warm display trays directly beneath storefront spotlights, and keep sample foils for your hotel evening routine.',
        },
      ],
      ja: [
        {
          heading: '1. M パーフェクトカバー BBクリーム RX：崩れにくさとツヤの両立',
          body: 'ミシャの象徴ともいえる赤パケBBクリームの進化版「RX」（50mL）は、8種のヒアルロン酸やコラーゲン、セラミド配合による保湿力と高いカバー力を両立しています。従来品で気になりやすかった灰み（グレー浮き）を抑えた調色に刷新されており、SPF42・PA+++で紫外線対策も兼ねられるため観光で長時間歩く日の時短ベースメイクに最適です。少量でも伸びが良くコストパフォーマンスが高いため、週間ランキングでも常にトップ常連となっています。',
        },
        {
          heading: '2. 失敗しない色選び：17号・21号・23号・25号を自然光で比較',
          body: '韓国のベースメイクは日本の標準色より半トーンほど明るく作られているため、オンライン写真だけで選ぶと白浮きしやすい点に注意が必要です。透明感重視の色白肌なら17号または21号ライトベージュ、標準〜健康的・赤みを自然に消したい肌なら23号ナチュラルベージュ、日焼け肌には25号ウォームベージュが馴染みます。明洞・弘大の店舗では手の甲ではなく必ずフェイスラインに21号と23号を並べて伸ばし、店先の自然光で5分後の馴染みを確認してから選びましょう。',
        },
        {
          heading: '3. 江華島産ヨモギライン：ほてり・敏感肌の集中鎮静ケア',
          body: '韓国・江華島産のヨモギを甕で二重発酵させた「アルテミシア トリートメントエッセンス」（150mL）は、アルコールフリーのシンプル処方で、長時間のフライトや日差し・空調による赤みや熱感を穏やかに整えます。ホテルに戻った夜、薄手コットンに含ませて頬に5分ほどパックすると乾燥ダメージを素早く落ち着かせることができ、脂性肌や混合肌にも使いやすい名品です。',
        },
        {
          heading: '4. プライムステム100・超拱辰シリーズ（〜55,000ウォン帯）の実力',
          body: 'ミシャはプチプラBBクリームだけでなく、最大55,000ウォン帯の高機能スキンケアも充実しています。週間ランキングでも上位に入る「タイムレボリューション プライムステム100」シリーズのセラム・クリーム・アイクリームは、ハリ不足や目元の乾燥に密着する本格処方で百貨店ブランド並みの手応えを半額近い価格で試せる点が支持されています。贈答用には韓国伝統成分配合の「超拱辰（チョゴンジン）」ラインも人気です。',
        },
        {
          heading: '5. 路面店の1+1セール＋即時免税 vs 免税店セットのお得な買い方',
          body: '明洞や弘大の直営路面店では1+1（1個買うと1個無料）や30〜50%オフの会員セールが頻繁に開催されます。定価16,000〜18,000ウォンのBBクリームRXも1+1期間なら実質半額になり、15,000ウォン以上かつ対象店ならパスポート提示でその場から即時還付を受けられるため非常に高コスパです。重い150mL瓶の化粧水はロッテ免税店セットの空港受取と比較しながら、チューブ上部の使用期限（까지）も忘れず確認してください。',
        },
        {
          heading: '6. ヨモギ化粧水×BBクリームRXの崩れにくい朝ルーティン',
          body: '忙しい朝でもヨレずに仕上げるには、まずヨモギエッセンスを2回に分けてハンドプレスで入れ込み、軽い水分クリームで整えてから2分ほど表面を落ち着かせます。その後、パール粒大のBBクリームRXを水を含ませて固く絞ったスポンジで頬から外側へ叩き込むと、小鼻落ちを防ぎながら夕方まで均一なツヤ肌が続きます。',
        },
        {
          heading: '7. 空港パッキング区分と8,000ウォン台の人気アイメイク品',
          body: 'BBクリームRXは50mLプラスチックチューブのため、1L透明袋に入れればそのまま機内持ち込みが可能です。あわせて人気のウルトラパワープルーフ ペンライナーや極細マスカラ（8,000〜14,000ウォン前後）も軽量で持ち帰りやすくお土産向き。反対に150mLガラス瓶のヨモギエッセンスやトナーパッド容器は100mL超となるため、必ず破損防止の衣類で包んで受託手荷物へ入れましょう。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 升级版大红 BB 霜 RX：兼顾高遮瑕与长效保湿的常青王牌',
          body: '作为谜尚最具代表性的底妆明星，升级版 RX（50mL）在保留遮瑕力的同时融合了 8 重玻尿酸、胶原蛋白与神经酰胺，并带有 SPF42/PA+++ 防晒指数。新版对色素配方进行了暖调净化优化，大幅改善旧款到了下午发灰暗沉的问题，外出暴走八小时仍能紧贴肌肤、不易在鼻翼卡粉，是周榜稳居前列的高性价比之选。',
        },
        {
          heading: '2. 21 号与 23 号色号怎么挑？#17 到 #25 日光试色指南',
          body: '韩系底妆整体比欧美专柜色号偏亮约半阶，切忌仅凭网上图片盲选过白色号。冷白一白肌适合 #17 亮白米或亚洲最畅销的 #21 浅米色；自然黄皮、脸颊带红血丝或追求零色差裸妆感更推荐 #23 自然米色；小麦肤色或偏深脖子则优先考虑 #25 暖小麦色。试色时务必涂在下颌线处，走出门店站在自然光下静候 5 分钟再决定屯几支。',
        },
        {
          heading: '3. 江华岛艾草舒缓系列：晒后泛红与机舱干燥急救主力',
          body: '如果来首尔逛街容易因冷热交替或机舱干燥出现双颊发烫泛红，江华岛三年陈艾草双重自然发酵制成的艾草精华水（150mL）是非常稳妥的选择。无酒精单一舒缓配方清爽水感，回酒店后浸湿化妆棉局部湿敷五分钟就能迅速降温安抚躁动肌，搭配艾草修护霜或贴片面膜连混油肌在春夏也能轻松驾驭。',
        },
        {
          heading: '4. 进阶抗初老优选：Primestem100 与超拱辰高端系列（最高 55,000 韩元）',
          body: '除了两万韩元档的明星底妆，谜尚线下门店还覆盖至 55,000 韩元价格档位的深度抗皱修护产品。榜单热卖的 Time Revolution Primestem100 紧致精华、面霜及眼霜主打植物干细胞精粹与屏障脂质补给，质地浓润弹滑却只有专柜品牌约半价成本；偏爱韩方高定礼盒送长辈的旅客也可留意超拱辰亮肤霜。',
        },
        {
          heading: '5. 街头专卖店 1+1 买赠与即买即退 vs 免税双支装比价',
          body: '原价约 16,000–18,000 韩元的大红 BB 霜 RX 在明洞或弘大直营店 1+1 促销周期间折算半价十分划算，若单笔满 15,000 韩元还可在支持门店直接刷护照即时退税，往往伴随丰富旅行小样赠送。入手前记得核对软管尾端“까지”截止效期，购买大瓶玻璃艾草水时也可顺手对比乐天免税店多支套盒总价。',
        },
        {
          heading: '6. 不卡粉不搓泥的晨间护肤 + BB 霜服帖上妆步骤',
          body: '早起赶行程怕底妆搓泥时，洁面后先用艾草精华水轻拍两遍充分补水软化角质，接着薄涂一层轻质保湿凝乳或 Primestem100 乳液并静待两分钟成膜。最后挤出黄豆大小 BB 霜 RX，用打湿挤干的美妆蛋从面中少量多次拍开，仅在易出油的 T 区和鼻翼轻扫透明散粉即可整天持久清透。',
        },
        {
          heading: '7. 随身登机与行李打包清单：顺带入手 8,000 韩元档极细眼妆',
          body: '50mL 软管包装的大红 BB 霜 RX 不仅耐摔而且刚好符合机场 100mL 以内随身液体规定，搭配同店 8,000–14,000 韩元档热销极细防水眼线液笔与纤长睫毛膏都可随身带走。唯有 150mL 磨砂玻璃瓶艾草精华水与超大容量玻尿酸爽肤棉罐必须用厚毛衣包裹防撞后放入托运行李。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 升級版完美 BB 霜 RX：兼具高遮瑕力與保濕續航的長紅冠軍',
          body: 'MISSHA 最具代表性的紅管完美 BB 霜升級 RX 版（50mL）融合 8 重玻尿酸、膠原蛋白與神經醯胺修護因子，同時配備 SPF42/PA+++ 日常防曬保護。配方經過暖淨調色改良，大幅降低舊版午後氧化暗沉發灰的困擾，戶外逛街八小時依然潤澤不卡紋，長期位居韓國周榜冠軍絕非偶然。',
        },
        {
          heading: '2. 拒絕盲買色差：#17、#21、#23 與 #25 自然光精準挑色法則',
          body: '韓系底妝通常較歐美系明亮半階，只看螢幕圖片很容易挑到太白的面具色號。極白瓷肌可選 #17 或 #21 亮膚米色，而 #21 是亞洲人氣最高的明亮中性調；一般自然黃肌、希望自然修飾雙頰泛紅與痘印則鎖定 #23 自然米色；健康小麥肌推薦 #25 暖麥色。進門市時務必點在下顎線交界，走到店外自然光觀察五分鐘後再下決定。',
        },
        {
          heading: '3. 江華島雙重發酵艾草系列：換季敏弱與冷熱躁動肌神隊友',
          body: '赴韓旅行常因長途乾燥機艙或溫差導致臉部泛紅發熱，MISSHA 江華島艾草神仙水（150mL）採無酒精極簡發酵配方，水感輕透好吸收。回飯店睡前倒在化妝棉上局部濕敷五分鐘就能迅速降溫安撫不適，油肌與混合肌在濕熱季節使用同樣零悶痘負擔。',
        },
        {
          heading: '4. 進階抗老與緊緻實力派：Primestem100 與超拱辰（最高 55,000 韓元）',
          body: '除了親民底妝，MISSHA 直營專櫃也提供延伸至 55,000 韓元價位的高機能保養。熱銷排行常見的 Time Revolution Primestem100 緊緻精華、乳霜與眼霜主打植萃再生與彈力屏障配方，只需百貨專櫃一半左右的預算即可入手；若想挑選質感體面的長輩禮盒，亦可關注韓方超拱辰修護乳霜。',
        },
        {
          heading: '5. 實體門市 1+1 促銷加退稅 vs 免稅雙入組的精明比價術',
          body: '明洞與弘大直營店經常推出買一送一或 5～7 折季節活動，原價約 16,000–18,000 韓元的 BB 霜 RX 趁活動一次帶兩條特別超值，且合作分店單筆滿 15,000 韓元刷護照即可享現場即時退稅與滿額試用包。結帳時務必檢查軟管尾端「까지」有效期限，購買大瓶玻璃艾草水也可順道對照免稅店多入組合價差。',
        },
        {
          heading: '6. 艾草打底搭配 BB 霜 RX：全日服貼不卡粉的上妝 SOP',
          body: '晨間趕著出門又擔心底妝起屑時，清潔後先拍上兩層艾草神仙水軟化表層，擦上清爽保濕凝乳或 Primestem100 乳液靜待兩分鐘成膜；隨後取一顆黃豆大小 BB 霜 RX，配合微濕美妝蛋從臉頰中央向外少量多次輕拍延展，僅於 T 字部位薄刷透明蜜粉定妝即可維持一整天微霧光澤。',
        },
        {
          heading: '7. 登機分類與伴手禮加購：順手帶齊 8,000 韓元檔超細眼妝神器',
          body: '50mL 軟管裝 BB 霜 RX 完全符合機場 100mL 手提液體上限，再加購門市暢銷 8,000～14,000 韓元級距的極細防水眼線液筆與纖長睫毛膏，全數可放隨身行李帶上飛機。唯有 150mL 厚玻璃瓶艾草神仙水與大容量玻尿酸爽膚棉片罐須以衣物包覆防撞後放入託運行李箱。',
        },
      ],
    },
  },
  {
    slug: 'lotte-duty-free-top-skincare-duo-sets',
    publishedAt: '2026-11-03',
    updatedAt: '2026-12-03',
    sources: [LOTTE_DFS_BEAUTY_SOURCE, INCHEON_DUTY_FREE_SOURCE],
    category: 'Product Review',
    readingMinutes: 4,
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
    keyTakeaways: {
      en: [
        'Compare total full-size milliliters inside duty-free duo boxes against street-shop 1+1 promotions rather than counting bonus cardboard sample tubes.',
        'Lock in passport numbers, daily Lotte Duty Free points, and eligible card coupons before midnight on the evening prior to your departure flight.',
        'Pick heavy glass serum duos such as Sulwhasoo First Care VI (90 mL x 2) for airside airport pickup so you save checked-baggage weight.',
        'Check international layover STEB liquid bag rules before ordering oversized toners or duo sets on connecting itineraries outside Korea.',
      ],
      ja: [
        '免税店デュオセットは試供品のオマケではなく「現品ボトルの総mL数」で路面店セールと単価を比較するのがコツ。',
        'パスポート番号・会員ポイント・カード優待クーポンは帰国前日の夜までに登録し、締切前にオンライン決済を完了する。',
        'ソルファス潤燥エッセンス第6世代（90mL×2）など重いガラス瓶セットは出国後受取にすると受託手荷物重量を節約できる。',
        '第三国での乗り継ぎ便がある場合は、STEB袋に入った免税品液体でも持ち込めるか事前に航空会社へ確認しておく。',
      ],
      'zh-CN': [
        '对比免税双支装与街头大促时，先按“正装总毫升数”换算每毫升净价，不被赠品小样数量误导。',
        '出发前提前绑定护照与航班号并领齐会员现金积分及支付立减券，最迟于离境前一晚锁单付款。',
        '雪花秀第六代润燥精华 90mL×2 等玻璃重瓶优先选择机场隔离区提货，彻底省下托运行李额度与防摔担忧。',
        '若有境外中转联程航班，购买大容量液体双支套盒前须提前确认中转安检的 STEB 密封袋认可规定。',
      ],
      'zh-TW': [
        '比對免稅雙入組與門市促銷時，先依「正貨總毫升數」換算每毫升單價，不因試用包數量混淆判斷。',
        '返程前請預先綁定護照與班機資訊並領齊會員點數與刷卡優惠券，最遲於起飛前一晚完成線上下單。',
        '雪花秀第六代潤燥精華 90mL×2 等沉重玻璃瓶優先選擇出境管制區領貨，大幅省去託運公斤數。',
        '若行程須經由第三地轉機，下單大容量液體雙入組前務必先查明中轉安檢的 STEB 保安袋規定。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'Top 5 Lotte Duty Free Skincare Duo & Multi-Pack Sets',
        ja: 'ロッテ免税店 定番スキンケア・デュオセット比較表',
        'zh-CN': '乐天免税店五大热门护肤双支装/组合对照表',
        'zh-TW': '樂天免稅店五大熱門護膚雙入／多入組比較表',
      },
      columns: {
        en: ['Duo / Multi-Pack Set', 'Volume / Count', 'Best Skin Goal', 'Duty-Free Pickup Advantage'],
        ja: ['セット名', '容量・入り数', '主なスキンケア目的', '空港免税受取のメリット'],
        'zh-CN': ['套盒名称', '正装容量 / 规格', '核心护肤诉求', '免税与提货优势'],
        'zh-TW': ['禮盒名稱', '正貨容量 / 規格', '核心保養目標', '免稅與領貨優勢'],
      },
      rows: {
        en: [
          ['Sulwhasoo First Care Serum VI Duo', '90 mL x 2 glass bottles', 'Pre-serum glow & barrier prep', 'Saves >600 g glass weight from hotel suitcase'],
          ['AESTURA Atobarrier365 Cream Twin', '80 mL x 2 tubes', 'Daily winter ceramide moisture', 'High per-mL savings + compact 80 mL tubes'],
          ['Kiehl’s Ultra Facial Cream Duo', '125 mL x 2 jars', 'Featherlight AM hydration', 'Substantial duty-free price gap vs. local retail'],
          ['La Roche-Posay Cicaplast B5+ Twin', '100 mL x 2 tubes', 'Windburn & sensitive SOS care', 'Lower twin unit cost + sealed shareable boxes'],
          ['AROCELL Collagen Mask Multi-Pack', '8–12 hydrogel sheets', 'Overnight plump hydration', 'Packed flat airside without crushing suitcase corners'],
        ],
        ja: [
          ['雪花秀 潤燥エッセンス 第6世代 デュオ', '90mL×2本（ガラス瓶）', '導入保湿・ツヤ・ハリ土台', '重いガラス瓶を保安検査後に受け取れる'],
          ['エストラ アトバリア365 クリーム デュオ', '80mL×2本', '冬の日常セラミド保湿', '1本単価を抑えつつ個別箱で分けやすい'],
          ['キールズ クリーム UFC デュオ', '125mL×2個', '朝用みずみずしい水分補給', '大容量ジャーの現地定価差が大きい'],
          ['ラ ロッシュ ポゼ B5+ ツイン', '100mL×2本', '赤み・乾燥の集中保護', 'まとめ買い割引＆個包装で家族とシェア可'],
          ['アロセル コラーゲンゲルマスクセット', '8〜12枚入セット', '睡眠中の集中ツヤパック', '折れずにフラットな状態で持ち帰れる'],
        ],
        'zh-CN': [
          ['雪花秀 第六代润燥精华双瓶装', '90mL × 2 玻璃瓶', '洁面后前导打底、去黄提亮', '免去沉重玻璃瓶占用托运额度与磕碰风险'],
          ['AESTURA 365 舒缓保湿霜双支装', '80mL × 2 软管', '日常神经酰胺长效修护维稳', '折合单支省幅大、附带独立内盒好拆送'],
          ['科颜氏 高保湿面霜双罐装', '125mL × 2 大罐', '晨间轻盈水润保湿不搓泥', '大容量双罐免税差价较常规专柜尤为明显'],
          ['理肤泉 B5+ 全面修护霜双支装', '100mL × 2 大支', '秋冬泛红起皮急救厚敷保护', '单支折算性价比高，家庭常备易分装'],
          ['AROCELL 胶原蛋白凝胶面膜多盒装', '8–12 片大盒装', '夜间深层补水与弹性提拉', '隔离区提货平整不易在托运箱中被压皱'],
        ],
        'zh-TW': [
          ['雪花秀 第六代潤燥養膚精華雙瓶組', '90mL × 2 玻璃瓶', '前導吸收打底與彈亮光澤', '省下沉重玻璃瓶託運重量與摔破風險'],
          ['AESTURA 365 每日保濕霜雙入組', '80mL × 2 軟管', '日常神經醯胺溫和修護鎖水', '單條均價大幅降低且附獨立內盒好分享'],
          ['契爾氏 冰河醣蛋白保濕霜雙罐組', '125mL × 2 大罐', '白天妝前輕爽水潤保濕', '大容量雙罐免稅價差較專櫃零售尤為突出'],
          ['理膚泉 B5+ 全面修復霜雙入組', '100mL × 2 大支', '冷風泛紅脫皮與敏弱肌急救', '雙入組攤提單價優、適合全家常備'],
          ['AROCELL 膠原蛋白水凝膠面膜組', '8–12 片大包裝', '夜間長效密集澎潤水光敷膜', '出境後取貨保持平整不遭行李箱擠壓變形'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. Why Duo Sets Beat Single Bottles at Duty-Free',
          body: 'Duty-free skincare duo sets typically cut the per-milliliter cost by 25–35% compared to buying individual bottles at regular domestic retail, while frequently bundling deluxe travel miniatures inside the presentation box. Because sets ship factory-sealed with two intact inner sleeves, they look substantial as prestige gifts for parents or partners without needing extra wrapping paper—and picking them up airside removes fragile glass weight from checked luggage.',
        },
        {
          heading: '2. Ranking Highlights: Sulwhasoo VI, AESTURA, and Cicaplast Twins',
          body: 'Consistent top performers in Lotte Duty Free’s weekly ranking include the AESTURA Atobarrier365 Cream Duo (80 mL x 2) for daily ceramide barrier repair, Sulwhasoo First Care Activating Serum VI 90 mL Duo for post-cleanse anti-aging prep, and La Roche-Posay Cicaplast Baume B5+ Twin Pack (100 mL x 2) for SOS winter redness relief. Rounding out the top five are Kiehl’s Ultra Facial Cream 125 mL Duo and AROCELL or Torriden multi-pack hydration sets.',
        },
        {
          heading: '3. How to Stack Member Points and Eligible Card Discounts',
          body: 'Before finalizing your cart at Lotte Duty Free online, link your exact passport number and departure flight early so you can collect daily login points, tier-linked coupons, and seasonal payment partner markdowns. Compare net USD checkout totals in your own card currency and pay directly rather than relying on dynamic terminal conversions, especially during holiday sale weeks when multi-pack icons turn scarce by Friday afternoon.',
        },
        {
          heading: '4. Splitting Duo Boxes for Friends While Protecting Packaging',
          body: 'One practical advantage of duty-free twin packs is easy split gifting: keep one factory-sealed full-size jar or tube on your own vanity and hand the second boxed unit to a sister, parent, or colleague back home. Even divided in half, unit prices stay comfortably lower than domestic department stores. Remember not to break any outer STEB security seal until reaching your final arrival airport if flying on a connecting ticket.',
        },
        {
          heading: '5. Comparing Duty-Free Twins Against Olive Young Seasonal Bundles',
          body: 'Do not buy blindly without a thirty-second unit check: while Lotte Duty Free dominates heavy prestige serums like Sulwhasoo and jumbo Kiehl’s jars, street chains such as Olive Young occasionally release seasonal award boxes containing one bottle plus a full refill pouch with immediate passport VAT refund at checkout. Count total full-size milliliters on both screens so every twin pack earns its spot in your airport pickup tote.',
        },
        {
          heading: '6. Order Cutoff Deadlines and Terminal Pickup Timing at Incheon',
          body: 'Do not wait until you board the AREX airport train to finalize online duty-free sets—most airlines and warehouses enforce a strict order cutoff 3 to 5 hours prior to departure depending on Terminal 1, Concourse, Terminal 2, or Gimpo departures. Finalize checkout the night before departure, screenshot your exchange QR voucher offline, clear immigration 50 minutes before boarding, and inspect every twin box at the pickup desk.',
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
    updatedAt: '2026-12-03',
    sources: [LOTTE_DFS_BEAUTY_SOURCE, INCHEON_DUTY_FREE_SOURCE],
    category: 'Skin Concern',
    readingMinutes: 7,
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
    keyTakeaways: {
      en: [
        'Use AESTURA Atobarrier365 Cream (80 mL) as your everyday ceramide moisturizer and carry it straight onto the plane under the 100 mL cabin liquid cap.',
        'Save La Roche-Posay Cicaplast Baume B5+ (100 mL) for evening windburn or flaky-patch recovery over compromised skin rather than heavy morning T-zone wear.',
        'Pair Kiehl’s Ultra Facial Cream during dry Seoul mornings under sunscreen and makeup, checking Lotte Duty Free 50 mL or 125 mL twin jars to cut unit cost.',
        'Compare Olive Young award refill bundles against Lotte Duty Free USD duo boxes on total milliliters rather than counting free bonus sample tubes.',
      ],
      ja: [
        '毎日のセラミド保湿にはエストラ アトバリア365（80mL）が最適で、100mL以下のため機内持ち込み用にもそのまま入れられる。',
        'ラ ロッシュ ポゼ B5+（100mL）は朝のTゾーン全体ではなく、夜の赤みや皮むけ部位への集中保護バームとして使うのが快適。',
        'キールズ クリーム UFCは朝のメイク前用として使い、免税店の50mLや125mLデュオセットと街中の価格を比べて選ぶ。',
        'オリーブヤングの限定企画セットと免税店デュオは、おまけの試供品ではなく現品＋リフィルの総mL単価で比較する。',
      ],
      'zh-CN': [
        '日常神经酰胺长效维稳首选 AESTURA 365（80mL 软管），刚好符合 100mL 以内随身登机规定，可直接带进干燥机舱补涂。',
        '理肤泉 B5+（100mL）更适合夜间在两颊泛红或脱皮处局部厚敷急救，早晨避开 T 区大面积揉搓以免防晒搓泥。',
        '白天化妆前优先选用吸收快的科颜氏高保湿霜，在乐天免税店对比 50mL 或 125mL 双罐装通常比单罐更具单价优势。',
        '将 Olive Young 企划套盒与免税店双支装按正装总毫升数折算对比，避免只看赠品小样数量做决定。',
      ],
      'zh-TW': [
        '日常神經醯胺穩膚首選 AESTURA 365 每日保濕霜（80mL 軟管），低於 100mL 限制可直接帶上飛機對抗機艙乾燥。',
        '理膚泉 B5+（100mL）封閉修復力高，留到夜間局部厚敷於泛紅或乾燥起屑處最服貼，避免白天大面積塗抹造成搓泥。',
        '白天妝前保濕搭配吸收迅速的契爾氏冰河醣蛋白霜，於樂天免稅店比對 50mL 與 125mL 雙入組往往能大幅壓低每毫升成本。',
        '跨通路比較時請將 Olive Young 獲獎禮盒與免稅店雙入組依正貨加補充蕊總容量精算，不盲看試用包贈品數量。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'Korea Winter Barrier Creams Comparison (Textures, Actives & Carry-On Rules)',
        ja: '韓国冬用バリアクリーム徹底比較（成分・質感・機内持ち込み可否）',
        'zh-CN': '韩国冬季热门修护面霜横评表（核心成分、妆效与登机限制）',
        'zh-TW': '韓國冬季熱銷修護乳霜比較表（核心成分、妝效與登機限制）',
      },
      columns: {
        en: ['Barrier Cream', 'Core Actives', 'Texture & Makeup Layering', 'Best Skin State', 'Best Channel & Carry-On Note'],
        ja: ['製品名・容量', '注目成分', '質感とメイク相性', 'おすすめの肌状態', '買い方と機内ルール'],
        'zh-CN': ['产品 / 常见规格', '核心修护成分', '肤感与上妆服帖度', '最佳适用肤况', '渠道与随身携带提示'],
        'zh-TW': ['產品 / 常見規格', '核心修護成分', '質地與妝前表現', '最佳適用膚況', '採購通路與登機提示'],
      },
      rows: {
        en: [
          ['AESTURA Atobarrier365 Cream (80 mL)', 'Ceramide, cholesterol, fatty acid capsules', 'Soft satin balm; layers cleanly under SPF', 'Daily dry or sensitive combination barrier care', 'Lotte Duty Free duo; 80 mL fits cabin 1 L zip bag'],
          ['La Roche-Posay Cicaplast B5+ (100 mL)', '5% panthenol, madecassoside, Tribioma', 'Thick protective ointment; spot-use at night', 'Windburn, retinoid flaking, red cheeks', 'Lotte Duty Free twin pack; 100 mL fits cabin bag cleanly'],
          ['Kiehl’s Ultra Facial Cream (50 / 125 mL)', 'Glacial glycoprotein, olive squalane', 'Whipped fast-absorbing lotion cream; no pilling', 'Dehydrated morning skin under cushions', 'Lotte Duty Free airside pickup (50 mL cabin / 125 mL airside)'],
          ['Illiyoon Ceramide Ato Cream (200 mL)', 'Encapsulated ceramides, ginseng water', 'Cushioning everyday body & face cream', 'Full-family dry winter budget barrier care', 'Olive Young street stores; 200 mL must go in checked bag'],
        ],
        ja: [
          ['エストラ アトバリア365（80mL）', 'セラミド・コレステロール・脂肪酸', '体温で溶けメイク前もヨレにくい', '通年の乾燥・インナードライ肌', 'ロッテ免税店2本組／80mLで機内持込可'],
          ['ラ ロッシュ ポゼ B5+（100mL）', 'パンテノール5%・マデカッソシド', '濃厚な保護膜・夜のスポット使用推奨', '冷風による赤み・レチノール皮むけ', '免税店ツイン／100mLちょうどで機内可'],
          ['キールズ クリーム UFC（50/125mL）', 'スクワラン・氷河性糖タンパク', '軽やかな水分感・下地と喧嘩しにくい', '朝のメイク崩れ防止・混合肌', '免税店受取が快適（125mLは出国後受取）'],
          ['イリユン セラミド アト（200mL）', 'セラミドカプセル・高麗人参水', '全身にも使える優しいしっとり感', '家族用・コスパ重視の冬保湿', 'オリーブヤング等／200mLは受託手荷物必須'],
        ],
        'zh-CN': [
          ['AESTURA 365 修护霜 (80mL)', '三重模拟皮脂微囊（神经酰胺/胆固醇/脂肪酸）', '半哑光融肤微膜，妆前极少搓泥', '干敏肌日常维稳与外油内干混合肌', '乐天免税双支装更省；80mL 可随身登机'],
          ['理肤泉 B5+ 全面修护霜 (100mL)', '5% 泛醇、羟基积雪草苷、益生元', '厚润封闭防护膜，夜间点涂按压', '冬风冻伤泛红、刷酸蜕皮急救', '免税双支装优惠大；刚好符合 100mL 登机线'],
          ['科颜氏 高保湿霜 (50/125mL)', '冰川保护蛋白、角鲨烷', '鲜奶油般迅速吸收，防晒不打架', '晨间赶时间快速妆前水润打底', '免税店提货最省重量（125mL 仅限托运或机上提）'],
          ['一理润 神经酰胺保湿霜 (200mL)', '植物胶囊神经酰胺、人参水精华', '温和延展易推开，脸部身体通用', '全家冬季日常大碗性价比屏障护理', 'Olive Young 线下多见；200mL 须放入托运'],
        ],
        'zh-TW': [
          ['AESTURA 365 每日保濕霜 (80mL)', '模擬皮脂微囊（神經醯胺／膽固醇／脂肪酸）', '絲滑緞面成膜，白天搭氣墊不搓泥', '乾敏肌全年穩膚與混油冬日主霜', '樂天免稅雙入最划算；80mL 可進機艙'],
          ['理膚泉 B5+ 全面修復霜 (100mL)', '5% 維他命原 B5、積雪草苷、益生元', '濃潤修護封膜，睡前局部按壓厚敷', '冷風刺痛泛紅、煥膚期起屑救急', '免稅雙入單價優；恰好壓在 100mL 登機規範內'],
          ['契爾氏 冰河醣蛋白霜 (50/125mL)', '冰河醣蛋白、橄欖角鯊烷', '水感輕乳霜速吸收，最襯底妝防曬', '乾燥早晨妝前打底與混偏油肌', '免稅店機場取貨最省力（125mL 不佔託運重）'],
          ['Illiyoon 溫和神經醯胺霜 (200mL)', '專利神經醯胺微囊、人參萃取', '柔和不黏膩，臉部身體一瓶搞定', '全家共用的高 CP 值冬季大容量保濕', 'Olive Young 等門市；200mL 須放託運'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. AESTURA Atobarrier365 Cream: Clinical Ceramides in Skin-Identical Ratios',
          body: 'Originally formulated exclusively for Korean dermatology clinics before crossing over into mainstream Olive Young and Lotte Duty Free bestseller charts, AESTURA Atobarrier365 Cream (80 mL) centers on patented visible lipid capsules suspended inside a calm, fragrance-free emulsion. Rather than overloading skin with heavy petroleum waxes, each micro-capsule combines ceramides, cholesterol, and free fatty acids in ratios calibrated to mimic the human stratum corneum, melting smoothly on fingertip warmth. That balanced lipid film delivers multi-hour relief for combination, sensitized, and dry-winter skin without suffocating pores along the nose or chin—making AESTURA the easiest all-weather daily barrier moisturizer to recommend first.',
        },
        {
          heading: '2. La Roche-Posay Cicaplast Baume B5+: Targeted SOS Recovery Balm',
          body: 'With 5% panthenol, madecassoside, zinc gluconate, and a prebiotic Tribioma complex, La Roche-Posay Cicaplast Baume B5+ (100 mL) works in a completely different weight class from AESTURA. Its dense balm texture builds a semi-occlusive shield over windburned cheeks, chafed nostrils, compromised barrier patches after retinoid nights, or raw cold irritation experienced outdoors in Seoul between December and February. Because high-occlusivity balms naturally sit thicker over sebum-heavy zones, oily-combination skin travelers usually get the cleanest results by reserving B5+ as an overnight spot compress strictly on dry perimeter zones rather than smoothing a heavy blanket over the forehead before morning sunscreen.',
        },
        {
          heading: '3. Kiehl’s Ultra Facial Cream vs. Illiyoon: Comparing Weightless AM Hydration & Budget Value',
          body: 'While AESTURA and Cicaplast dominate recovery routines, two adjacent favorites regularly sit alongside them in Korean ranking snapshots: Kiehl’s Ultra Facial Cream (50 mL or 125 mL) and Illiyoon Ceramide Ato Concentrate Cream (200 mL). Kiehl’s pairs glacial glycoprotein with olive-derived squalane in a whipped water-retaining cream that sinks cleanly inside two minutes, ensuring liquid sunscreens and BB cushions glide smoothly without pilling on rushed sightseeing mornings. Illiyoon—made under the same Korean parent conglomerate as AESTURA—packs encapsulated ceramides into generous 200 mL family tubes at low KRW shelf prices, serving cold-weather travelers who want a single affordable barrier lotion for face, neck, and wind-chapped hands.',
        },
        {
          heading: '4. Texture Test Under Korean Sunscreen and Cushion Foundation',
          body: 'Barrier creams fail most often not from poor hydration, but because incompatible silicones or waxes pill into gray eraser crumbs the moment you press a cushion puff or liquid SPF across your cheeks. AESTURA melts into a soft-satin seal within three minutes and pairs seamlessly with both chemical Korean sun fluids and MISSHA M Perfect Cover BB Cream RX. Kiehl’s disappears fastest of all three hero moisturizers, making it safest when you have zero waiting time before applying makeup. By contrast, Cicaplast B5+ leaves a temporary white mineral-soothing veil if rubbed briskly; warm a pea-sized dab between clean fingertips first, press gently only where skin is flaking, and let it settle five full minutes before daytime SPF.',
        },
        {
          heading: '5. The AM/PM Winter Split Routine for Flights and Freezing Seoul Walks',
          body: 'Traveling across pressurized aircraft cabins (often below 20% humidity) into Seoul winter winds puts far more stress on skin barriers than everyday home climates. Split your barrier routine by time of day rather than relying on one heavy jar morning and night: apply one quick layer of hydrating toner plus Kiehl’s Ultra Facial Cream or a thin AESTURA coat every morning before chemical sunscreen so makeup stays breathable indoors across heated cafes and subway cars. At night—and especially on flight-day evenings—apply calming essence followed by a generous coat of AESTURA across the full face, sealing visibly reddened cheeks or peeled corners around the nose with a thin dab of Cicaplast B5+.',
        },
        {
          heading: '6. Duty-Free Twin Packs vs. Olive Young Award Sets: Per-Milliliter Value',
          body: 'All three hero creams frequently appear in deep Lotte Duty Free promotional bundles alongside seasonal Olive Young award boxes, so verify net volume carefully before tapping checkout. On Lotte Duty Free online, twin 80 mL AESTURA tubes, twin 100 mL Cicaplast tubes, and jumbo 125 mL Kiehl’s duo jars routinely drop unit prices sharply via USD duty-free rates plus flight-linked coupon deductions—all delivered past immigration without adding weight to hotel suitcases. Meanwhile, Olive Young quarterly sales occasionally bundle one 80 mL AESTURA tube with an extra 30–80 mL refill plus passport instant tax deduction on 15,000+ KRW receipts. Compare total full-product milliliters rather than miniature giveaway cartons.',
        },
        {
          heading: '7. Carry-On 100 mL Limits and Quick Skin-State Selector',
          body: 'One hidden logistical win sets AESTURA and Cicaplast apart at Incheon airport screening: AESTURA’s standard 80 mL squeeze tube and Cicaplast’s 100 mL tube both sit inside international 100 mL (3.4 oz) carry-on liquid thresholds, letting light-packing travelers keep an unopened barrier shield right inside their 1-liter cabin zip bag (whereas 125 mL Kiehl’s jars and 200 mL Illiyoon tubs must go in checked bags or airside duty-free pickup). Pick AESTURA Atobarrier365 Cream as your single all-rounder daily moisturizer; add Cicaplast Baume B5+ as an emergency night balm for stinging winter windburn; and choose Kiehl’s Ultra Facial Cream if ultra-fast daytime makeup prep sits at the top of your checklist.',
        },
        {
          heading: '8. Lotion vs. Cream vs. Hydrogel: Pairing Barrier Creams With Travel Toners',
          body: 'Even the richest ceramide moisturizer underperforms if applied over bone-dry, stripped skin after an overnight flight. Before sealing your face with AESTURA Atobarrier365 Cream or Cicaplast B5+, flood dehydrated skin with one alcohol-free hydrating layer—such as low-molecular hyaluronic serum, Ganghwa Artemisia essence, or a chilled collagen hydrogel sheet mask—so moisture locks underneath the lipid barrier rather than sitting passively on top. If you wear active retinoids or exfoliating toner pads during winter trips, alternate treatment nights with simple soothing barrier-only nights using lukewarm water rinsing and ceramide cream alone to keep stinging or redness from compounding before departure.',
        },
        {
          heading: '9. Swatching Safely at Seoul Counters Without Irritating Sensitive Skin',
          body: 'When testing barrier creams inside heated Olive Young or Lotte counters, smear all three textures onto the inside of your clean wrist rather than testing unfamiliar counter jars straight onto flushed cheeks. Check after five minutes for lingering tackiness, shine, or fragrance sensitivity—remembering that true barrier repair formulas should calm tightness rapidly without tight waxiness or heavy perfume.',
        },
      ],
      ja: [
        {
          heading: '1. エストラ アトバリア365 クリーム：毎日使える皮膚科発セラミド保湿',
          body: '韓国の皮膚科ケア発想から生まれたエストラ（80mL）は、人間の皮脂構成に近いセラミド・コレステロール・脂肪酸を配合した目に見える保湿カプセルが体温でとろける設計です。重すぎるワックス膜を作らず、乾燥肌はもちろんインナードライの混合肌にも通年で使いやすく、メイク前にもモロモロが出にくい万能なデイリーバリアクリームとして圧倒的な支持を得ています。',
        },
        {
          heading: '2. ラ ロッシュ ポゼ シカプラスト バーム B5+：夜の集中SOS保護バーム',
          body: 'パンテノール5%とマデカッソシド、独自複合成分トリビオマを高配合したB5+（100mL）は、エストラよりもこっくりとした保護膜を形成するのが特徴です。ソウルの厳しい冷風による頬の赤みや、レチノール・ピーリング使用後の皮むけ箇所を保護する夜のレスキューケアとして優秀で、Tゾーンを避けて乾燥部位に部分使いすると心地よく使えます。',
        },
        {
          heading: '3. キールズ クリーム UFC & イリユンとの使い分けポイント',
          body: '免税店定番のキールズ クリーム UFC（50mL・125mL）はスクワラン配合のみずみずしい質感で塗布後すぐ日焼け止めやクッションファンデへ移れるため、忙しい朝の時短保湿に強みを発揮します。またエストラと同グループ発のイリユン セラミド アト クリーム（200mL）は、顔にも体にも惜しみなく使える大容量と手頃な価格でファミリー層から根強い人気を誇ります。',
        },
        {
          heading: '4. 日焼け止め・ファンデ前の馴染みやすさと白浮き防止テク',
          body: '保湿クリームの失敗で多いのが日焼け止めやクッションパフとの摩擦によるモロモロ（カス）発生です。エストラは3分ほどでセミマットな保湿膜へ落ち着くためBBクリームRXとも相性抜群。B5+は密閉力が高く擦ると白残りしやすいため、朝は控えめにするか夜の最後にパール粒分を手のひらで温めてからハンドプレスで優しく押さえるのが綺麗に使うコツです。',
        },
        {
          heading: '5. 乾燥機内と真冬のソウルを乗り切る朝晩スイッチ習慣',
          body: '機内の湿度20%前後の環境と暖房の効いた屋内・氷点下の屋外を行き来する冬旅では、朝と夜で重さを分けるのが快適です。朝は化粧水後にキールズまたは薄めのエストラで軽く水分を閉じ込め日焼け止めのヨレを防ぎ、夜やフライト日はエストラを顔全体に重ねたうえ、刺激を感じる小鼻や頬にB5+をポイント重ねして睡眠中に立て直します。',
        },
        {
          heading: '6. ロッテ免税店デュオ vs オリーブヤング限定セットの単価比較',
          body: 'エストラ80mL 2本組やB5+ 100mLツイン、キールズ125mLデュオは、ロッテ免税店のUSD建て会員割引＋クーポンで1本あたり単価が大きく下がり出国後受取で荷物にもなりません。一方オリーブヤングのアワード限定箱（本品＋追加リフィル付き）＋即時免税も非常に強いため、付属の紙箱試供品ではなく現品の総容量で比較して選びましょう。',
        },
        {
          heading: '7. 空港100mLルールと肌状態別・迷わない1行セレクト基準',
          body: 'エストラ（80mL）とB5+（100mL）はいずれもチューブ記載容量が100mL以下のため、1L透明袋に入れれば機内持ち込み用にもそのまま携行できます（125mLキールズと200mLイリユンは受託手荷物か空港免税受取へ）。通年の日常セラミド保湿には「エストラ」、赤み・皮むけの夜用応急保護には「B5+」、朝のメイク前快適さ最優先なら「キールズ」を選べば間違いありません。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. AESTURA 365 修护霜：贴近人体皮脂比例的院线级神经酰胺',
          body: '出身韩国皮肤科医院体系的 AESTURA 365 舒缓保湿霜（80mL）以肉眼可见的三重脂质微囊闻名，将神经酰胺、胆固醇与脂肪酸按温和比例融入无香精乳液基底中，轻推即随体温融化吸收。保湿续航力足以应对零下冬风，同时却不闷痘堵毛孔，是干皮、敏弱肌乃至外油内干混合肌一年四季都能安心盲入的主力屏障面霜。',
        },
        {
          heading: '2. 理肤泉 B5+ 全面修护霜：泛红蜕皮时的封闭急救厚敷膏',
          body: '含有 5% 高浓度泛醇、羟基积雪草苷与益生元精粹的理肤泉 B5+（100mL）质感明显更浓稠厚实，专为表皮受刺激时提供封闭防护。面对首尔干冷寒风吹红的两颊、刷酸或光电术后局部脱皮，非常建议留作夜间护肤最后一步在患处点涂按压厚敷，偏油 T 区避开点涂即可防止次日闷出粉刺。',
        },
        {
          heading: '3. 科颜氏高保湿霜 & 一理润（Illiyoon）的差异化分工',
          body: '除了双雄之外，韩国免税店常青冠军科颜氏高保湿霜（50/125mL）依靠冰川保护蛋白与角鲨烷带来迅速渗入感，晨间护肤后无需漫长等待即可直接涂防晒上气垫，完全不打架搓泥。而同属韩国大厂的一理润神经酰胺修护霜（200mL）则凭借大碗容量与亲民定价，成为全家脸部与身体共用的秋冬高性价比备选。',
        },
        {
          heading: '4. 妆前服帖度实测：避开防晒与气垫搓泥的关键手法',
          body: '很多旅客以为面霜搓泥是因为保湿度不够，实际上往往是高封闭成分遇到粉扑摩擦所致。AESTURA 微囊融化后呈清爽半哑光膜感，搭配 MISSHA 大红 BB 霜或水感防晒很少搓泥；而理肤泉 B5+ 含有一定比例氧化锌防护颗粒，白天大面积反复揉搓易泛白起泥，务必先在指腹乳化温热后再极少量按压到干燥脱屑处。',
        },
        {
          heading: '5. 应对干燥机舱与首尔寒风的“早轻晚护”分段策略',
          body: '湿度低于 20% 的长途机舱和室内强暖气、室外寒风的大幅温差最易击穿角质屏障。最舒适的搭配是在白天只拍一层保湿水加吸收迅速的科颜氏（或薄涂一层 AESTURA）打底防晒；到了晚上回酒店及乘机当天，先用艾草或积雪草精华打底，再全脸涂抹 AESTURA，并在鼻翼、苹果肌干燥泛红点加厚一层 B5+ 夜间集中修护。',
        },
        {
          heading: '6. 乐天免税店双支装 vs Olive Young 企划套盒单价对比',
          body: '这几款热门面霜均是免税店与 Olive Young 大促的常客：在乐天免税店线上下单 80mL AESTURA 双支装、100mL B5+ 双支装或 125mL 科颜氏双罐礼盒，叠加满减券后每毫升单价通常极具优势且出境后轻松提货；而遇到 Olive Young 年度大赏送正装替换管并配合即买即退，也可比对净含量后再择优购买。',
        },
        {
          heading: '7. 随身 100mL 登机上限与一句话按需挑选指南',
          body: '一项常被忽视的出行细节是：AESTURA 标准 80mL 软管与理肤泉 B5+ 100mL 管装恰好均未超过国际航线 100mL 随身液体单瓶限额，能够放进透明 1L 自封袋直接随身带上飞机应对机舱干燥（125mL 科颜氏与 200mL 一理润须托运或机场免税区提货）。日常全年稳肤选 AESTURA，泛红起皮急救备 B5+，晨间追求快速水润上妆选科颜氏即可精准到位。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. AESTURA 365 每日保濕霜：貼近皮脂比例的皮膚科神經醯胺微囊',
          body: '源於韓國專業皮膚科通路的 AESTURA 365 保濕霜（80mL），將神經醯胺、膽固醇與脂肪酸包裹於肉眼可見的脂質微囊中，接觸手溫即化為柔滑緞面保護層。它的潤澤鎖水力足以對付韓國乾冷冬風，卻絲毫不顯黏膩厚悶，無論乾敏肌或外油內乾混合肌都能當作全年主力保濕霜安心使用。',
        },
        {
          heading: '2. 理膚泉 B5+ 全面修復霜：冷風刺痛與脫皮期專屬夜間急救膏',
          body: '蘊含 5% 維他命原 B5、積雪草苷與益生元的理膚泉 B5+（100mL）屬於濃潤封閉型修復軟膏，專門安撫首爾冬風吹襲後的雙頰泛紅、鼻翼脫皮或煥膚受損期微刺不適。因保護膜封閉性極強，建議留到夜間保養最後步驟於局部乾燥區域輕壓厚敷，偏油 T 字部位避開單點擦拭最不易致痘。',
        },
        {
          heading: '3. 契爾氏冰河醣蛋白保濕霜與 Illiyoon 的互補分工角色',
          body: '在機場免稅銷售榜上始終名列前茅的契爾氏冰河醣蛋白霜（50/125mL）依靠冰河醣蛋白與橄欖角鯊烷，呈現一擦秒吸收的輕盈水感質地，趕時間出門直接擦防曬或氣墊也不易起屑。同集團平價實惠的 Illiyoon 一理潤神經醯胺霜（200mL）則以家庭號大瓶規格成為臉部與身體共用的冬季高 CP 值護膚後援。',
        },
        {
          heading: '4. 妝前防曬與氣墊粉餅實測：零起屑搓泥的塗抹小細節',
          body: '冬季底妝起屑常源於高封閉乳霜與粉撲摩擦打架。AESTURA 微囊融化後貼膚性極高，早上搭配水感防曬或 MISSHA 完美 BB 霜 RX 表現穩定；契爾氏吸收速度最快，最不易延誤早起化妝節奏；至於 B5+ 若白天急用僅需取米粒大小在指腹推勻溫熱後輕按脫皮點，等待五分鐘完全貼合再進行防曬才不會泛白搓泥。',
        },
        {
          heading: '5. 克服機艙低濕與首爾寒冬的「早輕爽、晚厚護」雙軌公式',
          body: '穿梭在乾燥機艙、室內暖氣房與零下街道之間，白天與夜晚採分流保濕遠比一整天擦同一罐厚霜更舒服。早晨洗臉後拍完保濕水，薄擦契爾氏或少量 AESTURA 打底就足夠撐起全天妝感；夜間返飯店或搭機當晚，先拍上舒緩精華再用 AESTURA 塗滿全臉，乾燥紅腫處最後再疊點 B5+ 鎖水修護隔天特別柔亮。',
        },
        {
          heading: '6. 樂天免稅店雙入旅組 vs Olive Young 年度組合的容量精算',
          body: '上述明星乳霜在兩大通路經常祭出大力度特價：於樂天免稅店線上購買 80mL AESTURA 雙條裝、100mL B5+ 雙入或 125mL 契爾氏雙罐，疊加會員券與免稅美元定價後單位成本通常非常亮眼且不佔託運公斤數；逛 Olive Young 若碰上大獎禮盒直接多贈大ml補充條並搭配現場護照退稅，也相當值得按正貨總容量比對搶購。',
        },
        {
          heading: '7. 隨身 100mL 登機規範與依膚況快速挑選一句話總結',
          body: '許多旅人容易忽略的亮點是：AESTURA 標準 80mL 軟管與理膚泉 B5+ 100mL 條裝剛好都在 100mL 手提液體門檻內，放入 1L 透明夾鏈袋即可直接隨身帶上飛機對抗機艙乾燥（125mL 契爾氏與 200mL Illiyoon 則放託運或過安檢後免稅櫃檯領取）。穩膚日常選 AESTURA、夜間泛紅急救必備 B5+、早晨快速水潤上妝鎖定契爾氏最精準不踩雷。',
        },
      ],
    },
  },
];
