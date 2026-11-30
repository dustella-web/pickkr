import type { GuideArticle } from './guides';
import { INCHEON_LIQUID_SOURCE, INCHEON_TAX_REFUND_SOURCE, INCHEON_TRANSFER_SOURCE } from './guide-sources';

export const GUIDE_ARTICLES_PART2: GuideArticle[] = [
  {
    slug: 'daiso-cleansing-tools-and-rice-cleansers',
    publishedAt: '2026-10-30',
    category: 'Product Review',
    readingMinutes: 2,
    title: {
      en: 'DAISO Korea’s Viral Cleansing Sponges & Rice Pack Cleansers Explained',
      ja: '韓国ダイソーでバズり中！洗顔スポンジ＆お米パッククレンザーの使い方',
      'zh-CN': '韩国大创断货王测评：水滴洁面海绵与大米面膜洁面乳怎么用？',
      'zh-TW': '韓國大創斷貨王評測：水滴潔顏海綿與米萃面膜潔顏乳用法解析',
    },
    summary: {
      en: 'How to use DAISO’s top-ranked teardrop cleansing sponges and 2-in-1 rice pack foam cleansers without over-exfoliating.',
      ja: '韓国ダイソーのランキング上位常連、涙型洗顔スポンジとお米・ヨモギパックフォームの正しい使い方を解説します。',
      'zh-CN': '解析大创榜单霸榜的硅胶洗脸刷与大米面膜洁面乳搭配用法，温和清洁不伤角质。',
      'zh-TW': '解析大創榜單霸榜的矽膠洗臉刷與米萃面膜潔顏乳搭配用法，溫和清潔不傷角質。',
    },
    sections: {
      en: [
        {
          heading: '1. Teardrop Cleansing Sponges: Soft, Hygienic & 1,000 KRW',
          body: 'Unlike rough kitchen-style scrubbers, DAISO Korea’s teardrop cleansing sponges swell into a silky, bouncy cushion once soaked in warm water. Using the rounded base for cheeks and the pointed tip around the nose helps lift clay masks and sunscreen residue gently without tugging sensitive skin.',
        },
        {
          heading: '2. 2-in-1 Rice & Mugwort Pack Foam Cleansers',
          body: 'Pack-to-foam cleansers combine fine rice bran or mugwort powder with a mild surfactant base. Apply an even layer onto dry skin as a 60-second wash-off mask, then wet your hands to massage it into dense foam—leaving pores cleaner and skin noticeably brighter without tight dryness.',
        },
        {
          heading: '3. Care Tips to Prevent Over-Exfoliation',
          body: 'Even gentle sponges and rice grains can irritate your barrier if used aggressively twice a day. Limit physical sponge wiping to three or four evenings a week, rinse the sponge thoroughly after every use, and hang it to dry in an airy spot so it stays fresh throughout your trip.',
        },
        {
          heading: '4. Pairing Silicone Pore Brushes With Nose Sebum Care',
          body: 'Alongside teardrop sponges, DAISO stocks palm-sized suction silicone brushes (2,000 KRW) with ultra-fine soft bristles on one side and gentle nubs on the other. Use the fine bristle side with rice foam strictly on oily T-zones or blackhead-prone chins for 15 seconds rather than scrubbing delicate cheeks.',
        },
        {
          heading: '5. Replacement Schedule & Packing Tips for Home',
          body: 'Because sponges and silicone brushes cost only 1,000 to 2,000 KRW, treat sponges like hygienic consumables and replace them every three to four weeks at home. Pick up two or three multi-packs at DAISO while in Seoul so you always have fresh, individually sealed backups ready in your bathroom drawer, and pack a small breathable mesh pouch so damp tools can dry between hotel stays.',
        },
      ],
      ja: [
        {
          heading: '1. 1,000ウォンの涙型洗顔スポンジが支持される理由',
          body: '韓国ダイソーのビューティーコーナーで長年ロングセラーとなっている涙型クレンジングスポンジは、ぬるま湯を10秒ほど含ませると約1.5倍に膨らみ、驚くほど柔らかくモチモチの弾力に変わります。ラテックスフリーのきめ細かい素材で肌あたりが優しく、広い底面で頬の日焼け止めや落ちにくいクレイパックを30秒ほどで手早くオフし、尖った先端で小鼻や顎の細かな凹凸を洗えるのが魅力です。店頭ではメイク用のパフと並んでいることも多いため「클렌징 퍼프（クレンジングパフ）」の表記を目印に選びましょう。2個入りや4個入りで1,000〜2,000ウォンと手頃なため、明洞12階建て店や弘大店では午前中の補充直後が狙い目で、バラマキ土産にも最適です。旅行中にホテルのタオルを汚さずに済む点も便利です。',
        },
        {
          heading: '2. 1本2役「パックフォームクレンザー」の正しい使い方',
          body: '米ぬか（ライス）やヨモギ配合のパックフォームは、お餅のように粘りのあるペーストを乾いた肌に薄く伸ばして60秒ほど置いたあと、少量の水を加えて濃密な微細泡を立てながら洗い流す2WAY仕様です。目元や唇の周りを避けて塗るのがポイントで、手のひらで20秒ほどしっかり泡立ててからすすぐと摩擦を抑えられます。お米エキスやナイアシンアミドがくすみの原因となる古い角質を穏やかに整え、ヨモギやシカ成分が紫外線や乾燥でゆらいだ肌を落ち着かせます。韓国ダイソーでは3,000〜5,000ウォン前後、オリーブヤングの定番品でも1万ウォン台前半と手頃で、洗い上がりにつっぱりにくいのも魅力です。洗顔後は化粧水や鎮静アンプルで素早く潤いを補給しましょう。',
        },
        {
          heading: '3. 角質を取りすぎないための使用頻度と衛生管理',
          body: 'いくら柔らかいスポンジや微粒子パウダーでも、毎日朝晩強くこするとバリア機能が低下し、洗顔後のつっぱり感や化粧水がしみる原因になります。スポンジでの拭き取り洗顔は週3〜4回の夜だけにとどめ、AHA・BHA配合のピーリングパッドやレチノール、針美容液を使う日は併用を避けてアミノ酸系のジェル洗顔などに切り替えましょう。使用後は中性洗剤や洗顔料の泡で優しく押し洗いしてしっかりすすぎ、ねじって絞らずタオルで水気を切って、密閉袋に入れっぱなしにせずホテルの窓際や空調の風が通る場所で通気性の良いメッシュポーチやクリップで乾かすのが清潔に保つコツです。連泊中も雑菌やカビの繁殖を防ぎ衛生的に長く快適に使えます。',
        },
        {
          heading: '4. 吸盤付きシリコン洗顔ブラシの小鼻ケア活用法',
          body: 'スポンジと並んで人気の吸盤付きシリコンブラシ（約2,000ウォン）は、約0.5mmの極細毛面と丸みのある突起マッサージ面が表裏になった衛生的なツールです。背面の吸盤は水分を拭き取ってからホテルの鏡やタイルに貼り付けると落ちにくく、旅行先でも清潔に乾かせます。頬全体に毎日使うのではなく、ぬるま湯で毛穴を緩めたあとにライスフォームを泡立て、皮脂や黒ずみが気になりやすい小鼻・額・顎まわりだけを力を入れすぎず15秒ほど優しくクルクル洗い、冷水ですすいでパンテノールやシカ化粧水でしっかり保湿しましょう。摩擦による赤みや毛穴の開きを防ぐため、1回15秒以内と週2〜3回の頻度を守り、週1回は石鹸で洗うのが長持ちのポイントです。',
        },
        {
          heading: '5. 交換目安とまとめ買いのすすめ',
          body: '洗顔スポンジは湿気を含みやすいため、衛生面を考えると3〜4週間に1度の交換が理想的です。一方、シリコンブラシは使用後に週1回ほど石鹸で洗い、しっかり乾かして時々熱湯消毒すれば3〜6ヶ月ほど繰り返し使えます。1個あたり約1,000ウォン前後と非常に安価で、1パック50g未満とスーツケースの重量をほとんど取らないうえ、乾燥したツール類は液体制限の対象外なので機内持ち込みの手荷物にもそのまま入れられます。明洞駅店など免税対応の大型店舗で平日午前中にパスポートを提示して15,000ウォン以上まとめ買いすれば、即時免税や空港でのタックスリファンドも受けられてお得に半年分のストックを賢く揃えられます。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 1000 韩元水滴洁面海绵：低成本提升洗脸幸福感',
          body: '韩国大创美妆工具区常年断货的水滴洁面扑，浸泡温水约 10 秒后会迅速膨胀至 1.5 倍大，表面细腻亲肤不拉扯角质。无乳胶材质柔软有弹性，圆润底部适合轻柔擦拭脸颊的防水防晒或很难洗净的清洁泥膜（约 30 秒就能擦干净还不弄脏酒店毛巾），尖端部分则能精准清理鼻翼两侧、嘴角与下巴死角。选购时注意查看包装上的韩文“클렌징 퍼프（洁面扑）”，避免和干用的底妆粉扑买混，同时避开正在发炎破口的痘痘轻擦，首次拆封前先用清水揉洗一遍更安心。通常 2 个装或 4 个装仅售 1000~2000 韩元（约合人民币 5~10 元），在明洞 12 层旗舰店或弘大门店清晨补货时最容易买齐，带几包当伴手礼也很实用，性价比极高，旅行带一包就能用完即抛不占地。',
        },
        {
          heading: '2. 二合一米萃/艾草泥膜洁面乳的正确打开方式',
          body: '这种“敷洗两用”洁面膏拥有类似年糕般绵密拉丝的质地，将细腻大米微粒、烟酰胺或艾草、积雪草提取物融入温和表活基底：先在干燥面部避开眼周和唇周薄涂一层，静置 60 秒吸附多余油脂与老废角质，再沾湿双手打圈揉搓 20 秒起出丰富微泡后用温水冲净即可。洗后建议立即拍上保湿爽肤水或玻尿酸精华锁住透亮感，油皮夏季还能每周只局部敷在 T 区当去黑头泥膜。大创平价款约 3000~5000 韩元，Olive Young 同类热门正装约 1 万韩元出头（约人民币 50~70 元），一瓶搞定深层清洁与日常洗脸，非常适合首尔暴走一天的夜间快捷护理，洗完水润透亮不紧绷，旅行带一管就能省去卸妆泥和洁面两步，大幅减轻化妆包负担，也适合早起快速洗去夜间多余油光让后续底妆更服帖。',
        },
        {
          heading: '3. 避免过度去角质的频率与晾晒建议',
          body: '即便海绵和泥膜洁面都很温和，也不建议早晚连续高强度摩擦面部，一旦出现洗后紧绷、两颊泛红或拍爽肤水刺痛就是屏障受损信号，尤其不要在使用果酸水杨酸棉片、A 醇精华或微针精华的当晚叠加物理擦拭，平时可与温和氨基酸凝胶洁面交替使用，建议每周仅在晚间使用海绵辅助清洁 3~4 次即可。每次用完海绵务必用清水搭配少量中性洗手液反复按压洗净泡沫，切忌用力拧干以免撕裂海绵结构，更不要湿漉漉地闷在密封袋里或挂在潮湿浴室墙角；建议自带一个透气网眼收纳袋，洗完用纸巾吸干多余水分后放在酒店窗边或空调出风口附近吹干防霉，连住多晚也能保持清爽卫生不串味，还能显著延长海绵的使用寿命，用起来更放心也更省钱，敏感肌也能稳妥护理不刺激。',
        },
        {
          heading: '4. 吸盘硅胶洗脸刷搭配 T 区黑头清理技巧',
          body: '大创榜单上的吸盘硅胶洗脸刷（约 2000 韩元，人民币 10 元左右）采用双面设计，正面是超细软的 0.5 毫米食品级硅胶刷毛，背面是圆润按摩颗粒且自带吸盘，吸盘贴墙前先把镜面或瓷砖水渍擦干就不容易半夜掉落。使用时建议先用温水拍脸或利用洗澡热气软化皮脂，再配合大米洁面泡沫，重点在出油较多的鼻翼、额头和下巴轻柔打圈约 15 秒；切记控制力度和时长，不要为了去黑头用力按压鼻翼两侧脆弱的毛细血管防止泛红，最后冷水冲净并拍上积雪草或泛醇爽肤水舒缓收毛孔，两颊薄弱区用手轻洗即可，每周用温和皂液清洗刷头一次并充分晾干，避免水垢与细菌残留影响下次使用，尤其适合偏油性肌肤日常护理与去黑头，退房时顺手装进网袋即可。',
        },
        {
          heading: '5. 更换周期与旅行囤货建议',
          body: '海绵类洗护工具长期处于潮湿环境建议每 3~4 周更换一次，而硅胶刷只要定期清洗晾干并偶尔用开水烫洗消毒，可使用 3~6 个月。好在韩国大创单价仅 1000~2000 韩元且多为独立密封塑料包装，整包重量不到 50 克几乎不占行李额度，而且干燥的洗护工具不受机场 100ml 液体限制，可以直接放进随身登机包带走。建议挑平日上午 11 点前趁店员刚补完货时逛店，许多大创门店支持微信、支付宝或银联卡付款，在明洞站等支持退税的大创门店连同痘痘贴、分装瓶和旅行小样一起凑满 15,000 韩元，带上实体护照办理退税并保留小票，一次性买齐半年到一年的备品十分划算又省心，送同事朋友也非常体面实用，是每次逛韩国必囤的高复购好物。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 1,000 韓元水滴潔顏海綿：平價卻超好用的清潔神器',
          body: '韓國大創美妝工具區長年熱賣的水滴形洗臉海綿，浸泡溫水約 10 秒後會膨脹至 1.5 倍大，無乳膠親膚材質變得極為柔軟富有彈性。圓弧大面適合在 30 秒內快速帶走臉頰防曬與不易沖淨的清潔泥膜（也不用擔心弄髒飯店毛巾），尖端則能貼合鼻翼、唇周與下巴死角，但若有發炎破皮痘痘處應輕輕繞開，首次拆封使用前先以清水揉洗一遍更安心。架上選購時記得認明韓文「클렌징 퍼프（潔顏海綿）」以免和乾用的底妝粉撲拿混。常見 2 入或 4 入包裝只要 1,000～2,000 韓元（約台幣 25～50 元），建議早上前往明洞 12 層旗艦店或弘大門市補貨最齊全，自用或分送親友當伴手禮都超實用，性價比極高，旅途結束直接汰換也不心疼，回購率極高。',
        },
        {
          heading: '2. 二合一米萃／艾草面膜潔顏乳雙效用法',
          body: '結合清潔泥膜與洗面乳的 Pack Foam 擁有如麻糬般綿密微黏的質地，先於乾燥臉部避開眼周與唇周薄敷約 60 秒幫助軟化毛孔油脂，接著雙手沾水輕柔搓揉 20 秒起泡後以溫水沖淨，洗後馬上拍上保濕化妝水或玻尿酸精華更能維持透亮水感；偏油肌夏季也可每週只局部敷在 T 字部位加強清潔。米糠萃取與菸鹼醯胺能溫和改善暗沉，艾草與積雪草則適合舒緩日曬或戴口罩後的泛紅。大創平價款約 3,000～5,000 韓元，Olive Young 熱門品牌正裝約 1 萬韓元上下（約台幣 240～300 元），一瓶同時完成角質調理與日常洗顏，讓旅途夜間保養更省時不緊繃，出門帶一條就能省下卸妝泥與洗面乳兩道空間，非常適合輕裝旅行與晨間快速打底前清潔。',
        },
        {
          heading: '3. 保護肌膚屏障的使用頻率與清潔保養',
          body: '雖然海綿與米萃微粒相當溫和，仍不建議早晚過度搓揉臉部，若洗後感到緊繃、兩頰泛紅或擦化妝水微刺就代表去角質過度，尤其當晚若有使用水楊酸棉片、A 醇或微針精華時更應避開物理摩擦，平時可與溫和胺基酸凝膠洗面乳交替使用，建議一週僅於夜間使用海綿輔助清潔約 3 至 4 次即可。每次用後以清水搭配少許中性洗劑輕壓沖淨殘留泡沫，避免用力扭轉拉扯海綿造成破損，也別濕答答地悶在夾鏈袋中或掛在潮濕浴室角落；建議自備透氣網袋，洗完以紙巾吸乾水分後置於飯店窗邊或冷氣出風口附近陰乾，即使連住多晚也不易發霉或產生異味，更能延長海綿使用壽命與衛生，天天用都安心又省錢，敏感肌也能放心搭配日常清潔使用，維持穩定水潤肌況與健康角質屏障。',
        },
        {
          heading: '4. 吸盤矽膠潔顏刷針對 T 字與鼻翼的局部清潔法',
          body: '大創榜單常見的吸盤矽膠潔顏刷（約 2,000 韓元，約台幣 50 元）採用雙面設計，一面為 0.5 毫米細密柔軟的食品級刷毛，另一面為舒緩按摩顆粒，背後吸盤只要先擦乾鏡面或磁磚水氣就能牢牢吸附晾乾不掉落。清潔時先以溫水濕潤或利用洗澡蒸氣軟化角栓，再搭配米萃潔顏乳泡沫，針對出油較多的鼻頭、鼻翼與下巴輕柔打圈 15 秒；切記控制力道與時間、別為了清粉刺猛壓鼻翼微血管以免泛紅，兩頰較薄處以手掌輕洗即可，洗後搭配泛醇或積雪草化妝水鎮定保濕，刷頭每週用溫和肥皂清洗一次並充分晾乾，避免水垢與細菌殘留影響下次使用與膚況，特別適合混合肌與油性肌定期溫和去角質，退房時裝進透氣網袋即可輕鬆帶走，完全不佔空間，也不怕刷毛變形，出國旅行或居家日常清潔都超好用。',
        },
        {
          heading: '5. 衛生替換週期與行李空間友善囤貨建議',
          body: '潔顏海綿建議每三至四週更換一片以維持衛生，矽膠刷妥善清潔乾燥並偶爾以熱水燙洗消毒，則可沿用三至六個月。由於大創洗臉海綿單價親民、整包重量不到 50 公克且多為獨立封口包裝，幾乎不佔行李重量，加上乾燥的工具類不受機場 100ml 液體規範限制，可直接放入隨身登機包帶回台灣。建議平日上午 11 點前趁門市剛補貨時挑選，多數大創支援海外信用卡與行動支付，若在明洞站等支援退稅的大型大創門市搭配痘痘貼、分裝瓶或旅行小樣買滿 15,000 韓元，記得攜帶實體護照辦理退稅並保留收據，一次買齊半年到一年的備品超划算又省力，分送給親友同事也相當體面實用，絕對是韓國自由行必買清單首選，新手照著買也不踩雷、省時又省錢。',
        },
      ],
    },
  },
  {
    slug: 'how-to-read-korean-cosmetic-labels',
    publishedAt: '2026-10-28',
    category: 'Travel Guide',
    readingMinutes: 2,
    title: {
      en: 'How to Read Korean Skincare Labels: Expiration Dates & Key Terms',
      ja: '韓国コスメのパッケージ表示ガイド：使用期限（까지）と製造日の見分け方',
      'zh-CN': '看懂韩文化妆品标签：保质期、开封期限与常见肤质标注',
      'zh-TW': '看懂韓文保養品標籤：有效期限、開封期限與常見膚質標示',
    },
    summary: {
      en: 'Learn the essential Korean words printed on bottles and boxes—like 까지 (expiration), 제조 (manufactured), and 12M.',
      ja: '「까지（使用期限）」「제조（製造日）」「약산성（弱酸性）」など、買い物中に役立つ韓国語表示をまとめました。',
      'zh-CN': '赴韩扫货必看：快速识别包装上的“까지（有效期至）”、“제조（生产日期）”以及“약산성（弱酸性）”等关键韩文。',
      'zh-TW': '訪韓掃貨必看：快速辨識包裝上的「까지（有效期限至）」、「제조（製造日期）」及「약산성（弱酸性）」等韓文標示。',
    },
    sections: {
      en: [
        {
          heading: '1. Expiration Date (까지) vs. Manufacturing Date (제조)',
          body: 'Korean bottles print dates in YYYY.MM.DD format, usually stamped on the bottom or tube crimp. Look carefully at the two characters right after the digits: “까지” (kkaji) means “valid until / expiration date,” whereas “제조” (jejo) means “manufactured on.” Confusing the two could make you think a brand-new product is expired!',
        },
        {
          heading: '2. PAO Symbol (6M / 12M) & Storage Advice',
          body: 'Next to the printed date, check for the open-jar icon reading 6M or 12M, which indicates how many months the formula stays potent after opening. Vitamin C serums and preservative-light natural toners often carry 6M icons, so avoid buying huge bulk backups unless you plan to share them quickly.',
        },
        {
          heading: '3. Useful Skin-Type & Formula Words on Boxes',
          body: 'Scanning a few Hangul keywords makes shelf browsing much faster: “건성” means dry skin, “지성” means oily skin, “민감성” means sensitive skin, and “약산성” indicates a skin-friendly mild acidic pH. For sun protection, “무기자차” refers to mineral/physical sunscreen, while “유기자차” means chemical sunscreen.',
        },
        {
          heading: '4. Spotting Functional Claims (Whitening & Wrinkle Care)',
          body: 'Korean Ministry of Food and Drug Safety (MFDS) regulations require functional cosmetics to print clear Hangul labels such as “미백” (brightening/whitening) and “주름개선” (wrinkle improvement), or “이중기능성” for dual-function formulas. Seeing those words confirms the product contains approved concentrations of actives like niacinamide or adenosine.',
        },
        {
          heading: '5. Quick Phone Translation Tip in Busy Stores',
          body: 'When a crowded shelf has small Korean ingredient tables, point your phone camera translator at the back panel for “전성분” (full ingredients) and “사용법” (how to use). Pay extra attention to “사용법” on pack cleansers and hydrogel masks, since wait times vary widely from 60 seconds to 3 hours.',
        },
      ],
      ja: [
        {
          heading: '1. 「까지（使用期限）」と「제조（製造年月日）」を間違えないコツ',
          body: '韓国コスメの外箱底面やチューブの圧着部には「2028.05.12 까지」または「2026.08.01 제조」のように記載されています（小さなリップやアンプルは年を下2桁で表記する場合もあります）。「까지（カジ）」は使用期限（유통기한・사용기한）を意味し、「제조（チェジョ）」は製造日を指すため、2026年と書かれていても後ろに제조とあればできたての新しい商品です。未開封品は製造から24〜36ヶ月が目安ですが、日焼け止めや純粋ビタミンC美容液は製造から1年以内の新しいロットを選ぶのが理想的なので、明洞やオリーブヤングの1+1セール品や店頭ワゴン品を買う際も期限が1年以上残っているか必ず確認してからカゴに入れましょう。',
        },
        {
          heading: '2. 開封後の使用期限（6M・12M）アイコンもチェック',
          body: '未開封の期限だけでなく、フタが開いたジャーのイラストに書かれた「6M」「12M」の表示（개봉 후 사용기간・PAO）も確認しましょう。一般的な化粧水やクリームは12Mが多い一方、純粋ビタミンC・レチノール・発酵エキス・防腐剤控えめのシカやPDRNアンプルは6Mと短いことが多く、湿気の多い浴室に置くと酸化や変色が早まります。特にビタミンC美容液を複数本ストックすると使い切る前に茶色く変色しがちなため、未開封品は涼しい暗所に保管し、旅先では小分けのトラベル容器を活用して開封日を油性ペンでボトル底に書いて管理すると無駄がなく、効果も落ちにくくなるのでプレゼント時も一言添えると親切で相手にも大変喜ばれますし、肌トラブルも防げます。',
        },
        {
          heading: '3. 売り場で役立つ肌タイプ・処方のハングル単語集',
          body: 'パッケージ表面や値札ポップによく載っている単語を覚えると選びやすくなります。「건성（乾燥肌）」「지성（脂性肌）」「민감성（敏感肌）」「복합성（混合肌）」「약산성（弱酸性）」に加え、インナードライ向けの「수부지（水分不足型脂性肌）」「트러블성（トラブル・ニキビ肌）」「모공（毛穴）」「진정（鎮静）」「장벽（バリア）」「저자극 테스트 완료（低刺激テスト済み）」「무향료（無香料）」も頻出です。日焼け止めは「무기자차（散乱剤・目にしみにくい）」「유기자차（吸収剤・白浮きしにくい）」「혼합자차（混合型）」や「백탁 없음（白浮きなし）」を知っておくと季節やメイクに合わせて的確に選べて失敗しませんし、店員に質問する際も役立ちます。',
        },
        {
          heading: '4. 機能性化粧品マーク（美白・シワ改善）の見分け方',
          body: '韓国の食品医薬品安全処（食薬処）が審査・認証した機能性コスメには、「미백（美白・トーンケア）」「주름개선（シワ改善）」、両方兼ねる場合は「이중기능성（二重機能性）」、UVカット（자외선 차단・SPF50+ PA++++）も含むBBクリームや日焼け止めには「삼중기능성（三重機能性）」と明記されています。さらにサリチル酸配合のニキビ用洗顔料には「여드름성 피부 완화 기능성」と記載されます。ナイアシンアミドやアルブチン、アデノシンなどの有効成分が規定濃度で配合されている公的証明になるため、親や職場へのギフト選びでも信頼できる目印として活用でき、店頭で類似商品と比較する際にも成分の根拠をもとに納得して選べます。',
        },
        {
          heading: '5. 店頭で迷ったときの「사용법（使い方）」確認ポイント',
          body: 'パック洗顔やハイドロゲルマスクは商品ごとに放置時間が1分〜3時間と大きく異なります。地下街や混雑したオリーブヤングで電波が弱い場合に備え、韓国語の精度が高い翻訳アプリ（Papagoなど）の画像翻訳用オフライン辞書を事前にダウンロードしておくと安心です。カメラ翻訳で裏面を読む際は、配合量の多い順に記載される「전성분（全成分・香料향료やエタノールの位置確認）」と「사용법（使用方法・洗い流しの有無）」、さらに機内持ち込み100ml制限に収まるか「용량（容量・ml/g表記）」と「주의사항（注意事項）」の4点を確認すれば、買い間違いや空港での没収を防げてスムーズに安心して買い物できますし、お土産を渡す際にも便利です。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 一眼区分“까지（有效期至）”与“제조（生产日期）”',
          body: '韩国护肤品外盒底部或软管尾端通常印有“YYYY.MM.DD”格式日期（小支唇釉或安瓶有时会简写为年份后两位），关键在于看数字后面的两个韩文：“까지”代表有效期截止日期（包装上也常伴随유통기한或사용기한字样），“제조”则代表生产日期。比如看到“2026.09.15 제조”，说明它是刚出厂不久的新鲜批次，未开封通常可保存 24~36 个月；不过防晒霜和高活性维 C 建议尽量挑选生产日期在一年以内的批次，氧化慢、防晒力也更稳定。在明洞美妆店或 Olive Young 抢购 1+1 促销套盒、门口特价花车商品时，务必翻看盒底确认“까지”是否还有一年以上余量，避免买到临期清仓货或陈年库存，自用送人都更放心不踩雷，退换货也省去麻烦。',
        },
        {
          heading: '2. 留意开盖保质期图标（6M / 12M）',
          body: '除了未开封保质期外，包装背面常印有一个打开盖子的小罐子图标（韩文标注为개봉 후 사용기간），里面写着“6M”或“12M”，表示开封后建议在 6 个月或 12 个月内用完。常规爽肤水、乳液和面霜多为 12M，而高浓度原型维 C、视黄醇、植物发酵精华或少防腐剂的积雪草、PDRN 安瓶通常只有 6M，放在潮湿闷热的浴室更容易氧化发黄甚至失去活性。囤货时建议按实际消耗速度购买，切忌一次买太多大瓶维 C，未开封的备份放在阴凉避光抽屉，出门旅行可用便携分装泵按需携带，开瓶后用油性记号笔在瓶底写下日期方便追踪，送朋友时也能贴心提醒对方及时开封以免过期变质，确保每瓶都发挥最佳护肤效果不浪费，避免敏感期用到失活产品引发泛红刺痛。',
        },
        {
          heading: '3. 货架挑货高频韩文关键词速查',
          body: '记住几个货架价签和外盒常见字词能大幅提高选品准确率：“건성”是干性肌、“지성”是油性肌、“복합성”是混合肌、“민감성”是敏感肌、“수부지”指外油内干肌、“트러블성”指痘痘问题肌、“모공”是毛孔、“진정”是舒缓修护、“장벽”指肌肤屏障、“약산성”代表贴近肌肤 pH 值的弱酸性配方、“저자극 테스트 완료”表示已完成低刺激测试、“무향료”则是无香精、“논코메도제닉”代表不致痘配方；挑选防晒霜时，“무기자차”代表纯物理防晒（温和不熏眼），“유기자차”是化学防晒（轻薄不搓泥），“혼합자차”则是物化结合，看到“백탁 없음”就代表成膜后不泛白不假白，对照挑选不易踩雷，省去反复查词典的时间，也能精准拿取对应肤质的试用品。',
        },
        {
          heading: '4. 辨别韩国认证功效字样（美白与抗皱）',
          body: '通过韩国食品医药品安全处（食药处）审核的功能性护肤品，会在正面或背面明确标注“미백（提亮美白）”、“주름개선（改善细纹）”或“이중기능성（双重功效）”，带有高倍防晒值（자외선 차단，如 SPF50+ PA++++）的气垫和 BB 霜则常印有“삼중기능성（三重功效）”，此外含水杨酸的祛痘洗面奶还会标注“여드름성 피부 완화 기능성”，防脱发洗发水则印有“탈모 증상 완화”。看到这些字样代表烟酰胺、熊果苷、谷胱甘肽或腺苷等核心成分达到了官方认证有效浓度，而不是普通的营销噱头，无论是自己精准护肤还是买给长辈当伴手礼都更有保障，也更容易在同类产品中挑出真正有效的单品，不花冤枉钱还能精准护肤，导购推荐时也能一眼核实功效。',
        },
        {
          heading: '5. 逛店拍照翻译时优先看“사용법（使用方法）”',
          body: '面对背面密密麻麻的韩文说明，建议提前在手机里下载好对韩语美妆词汇识别较准的翻译软件（如 Papago）离线语言包，防止地下商业街或 Olive Young 人多时网络信号卡顿打不开。用相机扫码时优先锁定四处：“사용법（使用方法）”确认敷贴、按摩或洗颜停留时间，避免把免洗睡眠面膜当水洗泥膜；“전성분（全成分，按含量从高到低排列，可顺便看향료香精或变性酒精是否靠前，敏肌更容易避雷）”；“용량（净含量 ml/g）”，买前顺手核对是否超过 100ml 随身登机上限；以及“주의사항（注意事项）”如避免阳光直射、避开眼周或孕妇慎用提示，买得更放心不踩坑，送礼时也能准确告知亲友正确用法与保存方式，出国购物再也不怕买错或被安检扣留。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 一秒分辨「까지（有效期限至）」與「제조（製造日期）」',
          body: '韓系保養品盒底或軟管尾端常見「YYYY.MM.DD」日期標示（小支唇釉或安瓶有時會簡寫年份後兩碼），重點在於後方的韓文字：「까지」代表使用期限截止日（有時會搭配유통기한或사용기한字樣），「제조」則表示製造生產日期。若看到「2026.09.15 제조」代表是剛出廠不久的新鮮貨，未開封一般可保存 24 至 36 個月；不過防曬乳與高活性維他命 C 建議優先挑選製造日期在一年以內的批次，防曬力與穩定度都更好。在明洞門市或藥妝店搶購 1+1 優惠組合與門口特價花車商品時，務必翻看盒底確認「까지」日期是否還有一年以上，才不會買到即期出清品或陳年庫存，自用送禮都更有保障，買得更安心不踩雷，也省去退換貨的麻煩與來回奔波時間。',
        },
        {
          heading: '2. 確認開封後建議使用期限（6M / 12M）',
          body: '除了未開封期限，包裝背面通常還有一個開蓋小罐頭圖示（韓文標示為개봉 후 사용기간）並標註「6M」或「12M」，代表開封後建議在幾個月內使用完畢。一般化妝水、乳液與乳霜多為 12M，但高活性維他命 C、A 醇、發酵精華或低防腐積雪草、PDRN 安瓶多為 6 個月效期，擺在潮濕浴室更容易氧化變黃或失去活性。採買備品時建議評估實際消耗速度，別一次囤太多大瓶維 C，未開封品存放在陰涼避光抽屜，短途旅遊可搭配小容量分裝瓶攜帶，開封後用油性筆在瓶底註記日期方便追蹤，送親友時也能貼心提醒對方儘早開封使用以免過期變質，確保每瓶都能發揮最佳保養效果，避免浪費或用到變質品而引發泛紅刺激，敏感肌尤須留意保存環境與溫度變化，別放陽光直射處。',
        },
        {
          heading: '3. 逛店必備的膚質與配方韓文關鍵字',
          body: '認識幾個包裝與貨架常見字詞就能快速鎖定需求：「건성」為乾性肌、「지성」為油性肌、「복합성」是混合肌、「민감성」為敏感肌、「수부지」指外油內乾肌、「트러블성」指痘痘粉刺肌、「모공」是毛孔、「진정」代表舒緩修護、「장벽」指肌膚屏障、「약산성」代表貼近肌膚酸鹼值的弱酸性配方、「저자극 테스트 완료」指通過低刺激測試、「무향료」則是無添加香料、「논코메도제닉」代表不致粉刺配方；挑選防曬時，「무기자차」指物理性防曬（溫和較不熏眼），「유기자차」為化學性防曬（清爽不泛白），「혼합자차」則是混合型防曬，看到「백탁 없음」就代表擦起來自然不假白，依季節挑貨不易踩雷，省去在貨架前猶豫的時間，也能精準挑選適合自己的試用品，送禮給親友也不會選錯膚質。',
        },
        {
          heading: '4. 認明韓國官方機能性標示（亮白／撫紋）',
          body: '通過韓國食藥處審核的機能性保養品，包裝上會標示「미백（亮白）」、「주름개선（改善皺紋）」或「이중기능성（雙重機能性）」，而具備高防曬係數（자외선 차단，如 SPF50+ PA++++）的 BB 霜與氣墊粉餅則常標註「삼중기능성（三重機能性）」，含水楊酸的抗痘潔顏產品也會印有「여드름성 피부 완화 기능성」，防落髮洗髮精則標有「탈모 증상 완화」。這代表菸鹼醯胺、熊果素、穀胱甘肽或腺苷等有效成分含量符合官方認證標準，而非單純廣告噱頭，無論自用加強保養或挑選送給長輩的伴手禮都更有說服力，也更容易從架上挑出真正有感的單品，不花冤枉錢就能買對有效保養品，面對店員推銷時也能立刻核對確認，選購更有把握也更安心，不會買到僅具基礎保濕的產品。',
        },
        {
          heading: '5. 善用手機翻譯優先確認「사용법（使用方式）」',
          body: '逛地下街門市或人潮擁擠的 Olive Young 時偶爾會遇到網路不穩，建議出發前先在手機下載好對韓文美妝詞彙辨識較準的翻譯 App（如 Papago）離線包。拍照翻譯背面時優先鎖定四大重點：「사용법（使用方式）」確認敷臉、按摩或洗顏停留時間，避免把免沖洗晚安凍膜當成水洗泥膜；「전성분（全成分，依含量由高到低排列，敏弱肌可順便檢查향료香精與酒精排序位置）」；「용량（容量 ml/g）」，買前先核對是否超過 100ml 登機規定；以及「주의사항（注意事項）」如避光保存、避開眼周或孕婦慎用提示，採買更有保障不踩雷，送禮時也能準確轉告親友正確使用方法與保存方式，貼心又安心，出國採購再也不怕買錯或被海關沒收。',
        },
      ],
    },
  },
  {
    slug: 'kbeauty-souvenir-bundle-under-100000-krw',
    publishedAt: '2026-10-26',
    category: 'Shopping Guide',
    readingMinutes: 2,
    title: {
      en: 'Build a Complete K-Beauty Gift Haul Under 100,000 KRW (~$75)',
      ja: '予算10万ウォン（約1万円）で作る韓国コスメお土産ベストセット',
      'zh-CN': '10万韩元（约500元）搞定首尔美妆伴手礼清单',
      'zh-TW': '10萬韓元（約台幣2,400元）搞定首爾美妝伴手禮清單',
    },
    summary: {
      en: 'How to mix DAISO skincare minis, MISSHA classics, and duty-free lip masks to maximize gifts without overspending.',
      ja: 'ダイソーのプチプラ雑貨・ミシャの定番シートパック・免税店リップマスクを組み合わせた賢い予算配分を提案します。',
      'zh-CN': '结合大创平价好物、谜尚经典单品与免税店唇膜组合，轻松带回高质感韩国伴手礼。',
      'zh-TW': '結合大創平價好物、MISSHA 經典單品與免稅店唇膜組，輕鬆打包高質感韓國伴手禮。',
    },
    sections: {
      en: [
        {
          heading: '1. Allocate 30,000 KRW to DAISO for Coworker Gifts',
          body: 'With 30,000 KRW at DAISO Korea, you can easily pick up ten to twelve 2,000–3,000 KRW items—such as hydrocolloid spot patches, teardrop cleansing sponges, hand creams, and mini Cica ampoules. Individually packaged and lightweight, they make thoughtful office souvenirs without blowing your budget.',
        },
        {
          heading: '2. Spend 40,000 KRW at MISSHA for Close Friends & Family',
          body: 'Use roughly 40,000 KRW at a MISSHA flagship (eligible for instant tax refund over 15,000 KRW) on sheet-mask multi-packs, Artemisia mini sets, or a bestselling BB cream. Taking advantage of 1+1 promotions effectively doubles the number of full-size gifts you bring home.',
        },
        {
          heading: '3. Reserve 30,000 KRW for One Hero Duty-Free Treat',
          body: 'Put your remaining ~30,000 KRW ($20–$22 USD) toward a duty-free gift duo like a Laneige Lip Sleeping Mask pack or PRRETI eye cream twin set. Keeping the hero gift sealed for airport pickup rounds out a balanced 100,000 KRW haul covering casual coworkers, close friends, and a treat for yourself.',
        },
        {
          heading: '4. Packaging & Gift-Bag Presentation Tips',
          body: 'Ask MISSHA staff politely for a few extra paper gift sleeves or travel sample sachets when checking out—Korean brand flagships are generous with complimentary pouches on multi-item purchases. Pairing one DAISO sponge or lip balm with two sample masks inside a small ribbon pouch instantly turns budget picks into polished gifts.',
        },
        {
          heading: '5. Checking Luggage Weight & Total Gift Count',
          body: 'Following this 30/40/30 budget split yields roughly 15 to 20 individual gifts while keeping total checked weight under 1.5 kilograms—since most DAISO picks are ultralight tools and the duty-free hero set is collected past airport security. Keeping liquid cleansers and glass serums safely wrapped inside your checked bag while carrying sealed duty-free sets onboard prevents airport liquid-limit headaches.',
        },
      ],
      ja: [
        {
          heading: '1. 3万ウォン枠：ダイソーで職場・友人向けバラマキ土産を確保',
          body: 'まず30,000ウォンを韓国ダイソーに充てると、1,000〜3,000ウォンの人気アイテムを10〜12点以上揃えられます。ハイドロコロイド素材のニキビパッチ（1,000ウォン）、涙型洗顔スポンジ、話題のVTリードルショットお試しパウチ（3,000ウォン）、ミニCICAアンプルやハンドクリームは個包装で軽くて嵩張らず、男女問わず喜ばれる実用的なお土産になります。さらに5枚入りのシートマスクパック（3,000ウォン前後）を加えれば、部署全体の人数分も楽にカバーできます。明洞駅店などの大型観光店舗なら15,000ウォン以上で免税手続き（タックスリファンド）も受けられるため、必ずパスポートを持参して賢くお得に購入しましょう。朝の開店直後が狙い目です。',
        },
        {
          heading: '2. 4万ウォン枠：MISSHA路面店で親しい友人・家族向けギフト',
          body: '次の40,000ウォンはミシャなどのブランド直営路面店へ。対象店舗で15,000ウォン以上・1,000,000ウォン未満の会計時にパスポート原本を提示すれば、レジで付加価値税が差し引かれる「即時還付（즉시환급）」が利用できる場合があり、空港のキオスクに並ぶ手間を省けます（利用可否は会計前に店員へご確認ください）。エアリーフィットシートマスクの10+10セットや定番MパーフェクトカバーBBクリーム（1+1開催時は約15,800ウォンで2本入手可能）、タイムレボリューションのヨモギエッセンスミニセットを選べば、見栄えのするアイテムを倍近い数量で確保できます。明洞や弘大の路面店では会計時にサンプルパウチを多めにもらえるのも嬉しいポイントで、ギフトの満足度がぐっと上がり自宅用にもしっかり残せます。',
        },
        {
          heading: '3. 3万ウォン枠：免税店でリップマスクやアイクリームのご褒美買い',
          body: '残りの約30,000ウォン（約21〜22USD）はロッテ免税店や新羅免税店のオンラインアプリで、ラネージュのリップスリーピングマスク2個セットやPRRETI・AHCのアイクリームセットに充てるのがおすすめです。オンライン会員ランク特典や3〜5ドル分のアプリクーポン、新規登録ポイントを併用すれば市内価格より2〜3割安く購入でき、仁川空港T1/T2や金浦空港の出国後に受け取るためスーツケースの重量も増えません。出国3時間前まで注文できる便もあるため、職場用・親友用・自分へのご褒美が揃う理想的な10万ウォン配分で、日本円にして約1万円前後で満足度の高い買い物が楽しめて旅行中の予算管理も簡単で安心ですし、欠品の心配も減ります。',
        },
        {
          heading: '4. 高見えする小分けラッピングとおまけ活用術',
          body: 'ミシャなどの路面店ではまとめ買い時に小分け用の紙袋（ソブンボントゥ）や試供品マスクをつけてくれることが多いので、レジで「プレゼント用の小袋をいただけますか（ソブンボントゥ チュセヨ）」と遠慮なく一言お願いしてみましょう。さらにダイソーの文具・ラッピングコーナーで1,000ウォンの可愛いオーガンジー巾着やクラフトギフト袋、ハングルのメッセージシールを買い、洗顔スポンジ1個・ニキビパッチ1枚・シートマスク2枚・ハンドクリームを1つのミニキットにまとめて簡単な使い方メモを添えるだけで、予算以上のきちんとしたギフトに仕上がります。帰国後すぐそのまま職場で配れるのも便利で大変喜ばれ、渡す際もスマートで印象もアップします。',
        },
        {
          heading: '5. 10万ウォンセットの総重量と持ち帰りやすさ',
          body: 'この3:4:3の配分ならダイソー10〜12点＋ミシャ5〜6点＋免税セット1〜2点で合計15〜20点分のお土産を確保しつつ、スーツケースに入れる荷物は1.5kg前後に収まります。ダイソーのパッチやスポンジ類は合計400g未満と非常に軽く、液体の洗顔料やBBクリームだけをジッパー付き保存袋で二重密封して衣類で包み預け荷物（約1kg）へ回せば液漏れの心配もありません。重くなりがちな免税セットは出国後の空港受け取りにしてSTEB密封袋のまま機内へ持ち込めるため、LCC利用で受託手荷物15kg制限が厳しい旅行でも余裕を持って持ち帰れ、空港での追加超過料金の心配も不要で身軽に帰国でき、帰り道も快適でストレスがありません。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 3万韩元预算：大创批量采购同事与日常伴手礼',
          body: '在大创分配 3 万韩元（约合人民币 160 元）就能轻松买齐 10 到 12 件单价 1000~3000 韩元的高人气好物，例如 1000 韩元的隐形痘痘贴、水滴洁面扑、2000 韩元吸盘洗脸刷、3000 韩元的 VT 微针精华便携袋装、积雪草小安瓶、护手霜以及 3000 韩元左右的 5 片装面膜包。这些单品均为独立小包装且重量极轻，分送给整个办公室或社团同事实用又不显廉价。如果去明洞 12 层店或弘大等支持退税的大创旗舰店，单笔满 15,000 韩元记得带上实体护照办理退税，并用支付宝或微信汇率结算立减优惠，又能省下一杯冰美式的钱，性价比极高，人手一份毫无压力，也不怕占行李箱空间，建议上午补货后前往最齐全。',
        },
        {
          heading: '2. 4万韩元预算：谜尚门店挑选闺蜜与家人心意礼',
          body: '将 4 万韩元（约人民币 210 元）留给谜尚等品牌直营专卖店，在支持即时退税的合作门店，单笔满 15,000 韩元且低于 1,000,000 韩元时出示护照原件即可直接在收银台办理即时退税（结账前请向店员确认是否适用）。趁着门店买一送一活动入手 Airy Fit 片装面膜 10+10 组合、经典红管 BB 霜（赶上 1+1 促销约 15,800 韩元就能拿下两支正装，热门 21 号自然偏白最百搭）或 Time Revolution 艾草精华旅行套盒，不仅能把礼物数量翻倍，单份礼物的精致度也明显提升。明洞或弘大直营店的店员通常还会大方附赠多片免费试用小样，送闺蜜和家人体面又实用，自己也能留一半日常护肤使用。',
        },
        {
          heading: '3. 3万韩元预算：免税店收尾一款明星单品或双支组',
          body: '最后约 3 万韩元（约合 21~22 美元）可以在乐天或新罗线上免税店买一套兰芝夜间睡眠唇膜双瓶装、PRRETI 或 AHC 热门胶原眼霜双支组，下单前别忘了叠加 App 会员积分、银行卡返现和 3~5 美元满减券，折后比市区专柜便宜两到三成。多数商品支持在航班起飞前 3 小时手机下单，回国当天过完安检后在仁川 T1/T2 或金浦机场隔离区提货柜台直接领取，既不占用托运行李额度，也不用担心液体超标。整套 10 万韩元配置兼顾数量与档次，送人自用两相宜，回国预算控制刚刚好，不用担心临时超支或错过热门免税礼盒，回程也能轻松通关心无旁骛，新手照着买也不会踩雷，还能避开市区门店断货困扰与排队结账，出境前直接提走更省心。',
        },
        {
          heading: '4. 伴手礼分装与高质感送礼小技巧',
          body: '在品牌专卖店结账时可以礼貌询问店员能否多给几个小号品牌纸袋（韩语可说 소분 봉투），很多热情的柜姐还会顺手塞几片同款面膜或精华小样方便你搭配。同时顺路在大创文具包装区花 1000 韩元买一包丝带纱袋、牛皮纸礼袋或韩文感谢贴纸，再挑几支平价保湿护唇膏。回酒店或回家后，把大创的洁面扑、痘痘贴、护手霜与品牌赠送的片装面膜搭配装进纱袋里，再附上一张手写小卡片或中文使用小贴士，立刻变成一份精致得体的“首尔护肤小礼袋”，同事朋友收到都会觉得很用心，完全看不出单份成本不到三十元人民币，既环保又有仪式感，送礼体面又省钱，回程分装也只需十分钟，拆开就能直接使用，再也不用临时手忙脚乱找袋子，细节满分又省心。',
        },
        {
          heading: '5. 行李重量控制与退税实操总结',
          body: '按照 3:4:3 比例采购总共能带回 15~20 份礼物（大创 10~12 件 + 谜尚 5~6 件 + 免税礼盒 1~2 套），其中大创工具和痘痘贴总重不到 400 克，需要套上加厚自封袋并用换洗衣物包裹放进托运箱的品牌水乳、BB 霜和面膜总重通常只有 1 公斤出头，合计不到 1.5 公斤；而免税礼盒走机场出境后提货，以防拆密封袋（STEB）形式直接手提上机，完全不计入托运重量。这样搭配既能轻松凑齐各家 15,000 韩元的退税门槛，又特别适合搭乘廉价航空、托运行李额只有 15 公斤的轻装旅客，就算临时多买几盒面膜也不用担心机场超重罚款，轻松满载而归，还能把省下的税费留作机场咖啡钱，真正做到省钱又省力，回国送礼也更有面子，新手照着买绝对零失误。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 3 萬韓元預算：韓國大創掃貨辦公室伴手禮',
          body: '在大創分配約 3 萬韓元（約台幣 700 元）即可帶回 10 至 12 樣以上 1,000～3,000 韓元的熱門好物，像是 1,000 韓元的隱形痘痘貼、水滴洗臉海綿、2,000 韓元吸盤洗臉刷、3,000 韓元的 VT 微針精華隨身包、積雪草小安瓶、護手霜以及約 3,000 韓元的 5 入片裝面膜。體積輕巧且多為獨立包裝，分送給整個辦公室同事或同學實用又零負擔。若前往明洞 12 層旗艦店或弘大等支援退稅的大型大創分店，單筆消費滿 15,000 韓元記得攜帶實體護照辦理退稅，搭配海外高回饋信用卡或行動支付優惠更省荷包，輕鬆買齊大家都會喜歡的平價好物，人手一份毫無壓力，也不佔行李箱空間，CP 值非常高。',
        },
        {
          heading: '2. 4 萬韓元預算：品牌直營店入手閨蜜與親友禮物',
          body: '將 4 萬韓元（約台幣 950 元）用於 MISSHA 等品牌直營門市，於合作門市單筆滿 15,000 韓元且低於 1,000,000 韓元時出示護照正本，即可現場辦理即時退稅（結帳前請向店員確認是否支援）。若遇上 1+1 優惠更能一次帶走 Airy Fit 面膜 10+10 組合、經典紅管 BB 霜（促銷時約 15,800 韓元就能入手兩條正裝，熱門 21 號自然亮白最受歡迎）或 Time Revolution 艾草保養旅行組，等於數量翻倍且質感與誠意兼具。明洞或弘大直營門市店員通常還會貼心附贈多包試用包，送給閨蜜與家人體面又實用，自己也能留一半日常保養使用。',
        },
        {
          heading: '3. 3 萬韓元預算：免稅店挑選明星雙入組犒賞自己',
          body: '剩餘約 3 萬韓元（約 21～22 美元）推薦在樂天或新羅網路免稅店領取會員點數、銀行卡加碼回饋與 3～5 美元折價券後，購入熱賣的蘭芝晚安唇膜雙入組或 PRRETI、AHC 膠原眼霜組合，折扣後價格比市區專櫃划算兩到三成。多數品項最晚可在班機起飛前 3 小時透過手機下單，回程當天過完安檢在仁川 T1/T2 或金浦機場隔離區內取貨櫃檯領取，完全不佔託運行李額度。整份 10 萬韓元配置同時兼顧分送數量、專櫃品質與荷包預算，不用擔心買到超支或超出託運重量，回程也能輕鬆通關不手忙腳亂，無論送禮或留作自用都非常值得又划算，新手照著配也不踩雷，還能避開市區門市缺貨困擾，買起來更有效率又省心，出境前直接提領超方便。',
        },
        {
          heading: '4. 巧思分裝讓平價好物更有送禮儀式感',
          body: '在品牌專賣店結帳時可禮貌向店員索取幾個小尺寸紙袋（韓文可說 소분 봉투），許多親切的店員還會主動多塞幾片試用面膜或精華小包方便你搭配。接著順便到大創文具包裝區花 1,000 韓元買一包束口紗袋、牛皮紙禮袋或可愛韓文感謝貼紙，再挑幾條平價保濕護唇膏。回到飯店或家裡後，把大創買的洗臉海綿、痘痘貼、護手霜搭配品牌贈送的單片面膜組合成迷你禮物包，再附上一張手寫小卡片或中文使用說明，不僅視覺精緻，也能讓收禮對象一次體驗多樣韓國美妝，完全看不出單份成本不到台幣兩百元，送禮體面又貼心，同事朋友收到都會很開心，分裝也只需十分鐘就能全部打包完成，返台隔天就能直接發送，細節滿分又省時省力，收禮者一定超滿意，送禮誠意十足。',
        },
        {
          heading: '5. 兼顧託運限重與退稅門檻的聰明配置',
          body: '這套 3:4:3 採購法可產出約 15 至 20 份伴手禮（大創 10～12 樣＋MISSHA 5～6 樣＋免稅禮盒 1～2 組），其中大創美妝工具與痘痘貼重量不到 400 公克，真正需要封入加厚夾鏈袋並用換洗衣物包裹放進託運行李的液體保養品與面膜合計僅約 1 公斤出頭，總重控制在 1.5 公斤以內；而免稅品又能於出境後以防拆密封袋（STEB）形式直接手提上機，完全不佔託運重量。這樣搭配不僅輕鬆達標各店 15,000 韓元的退稅門檻，對搭乘廉價航空、託運限重只有 15 公斤的旅客特別友善，就算臨時多買幾盒面膜也不怕超重罰款，輕鬆滿載而歸，省下的稅金還能拿來喝杯咖啡，真正做到省錢又省力，回國送禮超有面子，新手照著配也完全不踩雷，出國採購輕鬆又從容。',
        },
      ],
    },
  },
  {
    slug: 'airport-liquid-rules-and-packing-kbeauty',
    publishedAt: '2026-10-24',
    updatedAt: '2026-11-30',
    sources: [INCHEON_LIQUID_SOURCE, INCHEON_TRANSFER_SOURCE, INCHEON_TAX_REFUND_SOURCE],
    category: 'Travel Guide',
    readingMinutes: 4,
    title: {
      en: 'Packing K-Beauty Safely: Airport Liquid Limits & Leak-Proof Tips',
      ja: '韓国コスメの持ち帰りガイド：機内持ち込み液体ルールと液漏れ対策',
      'zh-CN': '韩国美妆行李打包指南：登机液体规定与防漏防碎技巧',
      'zh-TW': '韓國美妝行李打包指南：登機液體規範與防漏防碎技巧',
    },
    summary: {
      en: 'Pack cosmetics for an international departure from Incheon, and check what happens to duty-free liquids at a transfer checkpoint.',
      ja: '仁川空港の国際線における液体物の持ち込みと、乗り継ぎ時に免税品を持ち運ぶ際の注意点をまとめました。',
      'zh-CN': '了解从仁川乘国际航班时的随身液体限制，以及携带免税液体转机前需要确认的规定。',
      'zh-TW': '了解從仁川搭乘國際航班時的隨身液體限制，以及攜帶免稅液體轉機前要查的規定。',
    },
    keyTakeaways: {
      en: [
        'Each carry-on container of liquid, gel, cream, or aerosol at Incheon must be 100 mL or less by labeled capacity and fit inside one sealed 1 L clear zip bag per passenger.',
        'Pack fragile pressed powder palettes and solid lipsticks in your cabin bag to prevent breakage, while moving spare cushion refills and >100 mL bottles to checked luggage.',
        'Seal pump nozzles and caps with plastic wrap and double zip bags cushioned in the middle of your suitcase—away from corners and wheels.',
        'If checked baggage holds items for an Incheon tax refund, inform check-in staff first, reclaim the tagged bag for kiosk/customs verification, and drop it at the designated customs belt.',
      ],
      ja: [
        '仁川空港の機内持ち込み液体は「容器容量100mL以下」で、1人1枚（1L以下）の透明密閉袋に完全に収める必要がある。',
        '割れやすいパウダーパレットや固形口紅は機内バッグへ、100mL超のボトルや予備クッションレフィルは受託手荷物へ分けると安全。',
        'ポンプやキャップはラップ＋二重ジッパー袋で密閉し、スーツケースの角を避けて衣類の中央に挟んで保護する。',
        '受託手荷物に空港還付予定の商品がある場合は、チェックイン時に申告してタグ付き荷物を受け取り、キオスク・税関確認後に専用コンベヤーへ預ける。',
      ],
      'zh-CN': [
        '仁川机场随身液体按容器标称容量计算，每瓶不得超过 100mL，并须装入每人限用一个的 1L 透明封口袋。',
        '易碎粉状眼影盘和固体口红建议随身携带防摔，超过 100mL 护肤品及备用气垫替换芯放入托运行李更稳妥。',
        '打包前在瓶口垫保鲜膜并装入双层自封袋，包裹衣物放置在箱体中央，远离易受撞击的四角与滚轮。',
        '若托运行李内含待退税商品，值机时告知航司拿回贴标行李，完成自助机与海关查验后再放到指定传送带托运。',
      ],
      'zh-TW': [
        '仁川機場隨身液體依容器標示容量判定，每瓶須為 100mL 以下，並裝入每人限用一個的 1 公升透明密封夾鏈袋。',
        '易碎的粉狀眼影盤與固體口紅建議隨身手提防撞，超過 100mL 瓶罐與備用氣墊補充蕊改放託運最省心。',
        '託運前在瓶口墊保鮮膜並封入雙層夾鏈袋，捲進衣物放在行李箱正中央，遠離邊角與輪子位置。',
        '若託運行李含待退稅商品，報到時請先告知地勤取回貼標行李，完成自助機與海關查驗後再放入海關旁指定輸送帶。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'Carry-On vs. Checked Baggage vs. Duty-Free STEB Rules (Incheon Departure)',
        ja: '仁川空港出発時のコスメ持ち込み・預け入れ区分ガイド',
        'zh-CN': '仁川离境化妆品携带方式对照表',
        'zh-TW': '仁川離境化妝品攜帶方式對照表',
      },
      columns: {
        en: ['Category', 'Carry-On Cabin Bag', 'Checked Baggage', 'Notes for Travelers'],
        ja: ['アイテム区分', '機内持ち込み', '受託手荷物', 'チェックポイント'],
        'zh-CN': ['商品类型', '随身登机包', '托运行李箱', '注意事项'],
        'zh-TW': ['商品類型', '隨身登機包', '託運行李箱', '注意事項'],
      },
      rows: {
        en: [
          ['Toners, serums, creams (>100 mL)', 'Not allowed', 'Allowed (if airline permits)', 'Wrap bottle neck + double zip bag'],
          ['Travel minis, lip gloss, gels (<=100 mL)', 'Up to 100 mL/item in one 1 L clear zip bag', 'Allowed', 'Checked by labeled container size, not fill level'],
          ['Pressed powders, eyeshadow palettes, stick balms', 'Allowed (outside 1 L liquid bag)', 'Allowed (fragile)', 'Carry-on protects palettes from drops'],
          ['Duty-free liquids (STEB sealed)', 'Allowed at Incheon departure', 'Optional if re-checked at transfer', 'Keep receipt inside; verify transfer airport rules'],
        ],
        ja: [
          ['化粧水・美容液・クリーム（100mL超）', '不可', '可（航空会社の規定内）', 'ラップ＋二重密閉袋で液漏れ対策'],
          ['ミニサイズ・グロス・ジェル（100mL以下）', '1人1枚の1L透明袋に収まれば可', '可', '残量ではなく容器の表示容量で判定'],
          ['パウダー・アイシャドウ・固形バーム', '可（液体袋の外でOK）', '可（破損注意）', '割れ防止のため機内持ち込み推奨'],
          ['免税品液体（STEB密封袋）', '仁川出発時は持ち込み可', '乗り継ぎで再預けする場合あり', 'レシート同梱・開封厳禁・経由地規則を確認'],
        ],
        'zh-CN': [
          ['爽肤水、精华、面霜（>100mL）', '不可随身携带', '可（遵守航司行李规定）', '瓶口加保鲜膜并双层密封防漏'],
          ['旅行装、唇釉、凝胶（<=100mL）', '需全数放入一个 1L 透明封口袋', '可', '按瓶身标称容量而非剩余液体判断'],
          ['散粉、粉状眼影盘、固体唇膏', '可（不占液体袋额度）', '可（易碎）', '贵重彩盘建议随身防摔碎'],
          ['免税液态商品（STEB 密封袋）', '仁川出境允许手提上机', '视中转机场规定决定是否改托运', '袋内保留小票且勿拆封，转机前先问航司'],
        ],
        'zh-TW': [
          ['化妝水、精華、乳霜（>100mL）', '不可隨身攜帶', '可（須符合航空規範）', '瓶口墊保鮮膜並封入雙層夾鏈袋'],
          ['旅行小樣、唇釉、凝膠（<=100mL）', '須全數收入一個 1L 透明夾鏈袋', '可', '依瓶身標示容量而非剩餘量計算'],
          ['蜜粉餅、粉狀眼影盤、固體唇膏', '可（不計入液體袋）', '可（易碎）', '多色眼影盤建議隨身攜帶防摔碎'],
          ['免稅液體商品（STEB 密封袋）', '仁川離境可隨身攜帶', '視轉機規定決定是否改託運', '保留袋內收據勿拆封，轉機前先詢問航司'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. The 100 mL Carry-On Rule Applies to Gels & Creams Too',
          body: 'For international departures from Incheon, each carry-on container of liquid, spray, gel, or cream must hold 100 mL or less. Pack them inside a single clear, resealable plastic bag of up to 1 L per passenger so the zipper closes completely without bulging. Airport security evaluates the container’s printed capacity rather than how much product remains inside, meaning a half-empty 150 mL toner bottle still exceeds the cabin limit and belongs in checked baggage if your airline allows it.',
        },
        {
          heading: '2. Why Sheet Masks & Duty-Free STEB Bags Are Different',
          body: 'Incheon allows duty-free liquids bought past security or collected at airside desks when sealed inside the designated Security Tamper-Evident Bag (STEB) with the receipt visible inside. Leave the bag completely sealed until you reach your final destination. Ask your airline about every transfer airport before buying large bottles, as another country’s checkpoint may still refuse sealed STEB liquids. For multi-packs of liquid-soaked sheet masks or ambiguous items, confirm with airport guidance or place bulk boxes in checked luggage when permitted.',
        },
        {
          heading: '3. Leak-Proof & Glass-Bottle Wrapping Tricks',
          body: 'Air-pressure shifts inside aircraft cargo holds frequently push oil cleansers and pump serums past loose caps. Twist pump nozzles back to their locked position, unscrew regular caps to lay a small square of plastic wrap across the mouth before tightening, and seal each bottle inside a thick double-zip freezer bag with the air squeezed out. Cushion glass serum bottles inside thick cotton socks or sweaters at the center of a hard-shell suitcase, well away from corners and wheels.',
        },
        {
          heading: '4. What About Cushion Compacts, Lipsticks & Powder Palettes?',
          body: 'Pressed powder compacts, blushes, eyeshadow palettes, and solid stick balms count as solids and travel safely in your cabin backpack—carrying fragile palettes onboard actually shields them from rough baggage-handler drops, especially if you slip a clean cotton pad inside the compact lid. Liquid cushion foundations, watery lip tints, and spare moist cushion refills can still be counted as liquids during strict inspections, so keep one compact handy for the flight and place extra refills in your 1 L zip bag or checked suitcase.',
        },
        {
          heading: '5. Final Packing and Tax Refund Checklist',
          body: 'Before leaving your Seoul hotel, separate >100 mL liquids for checked luggage, fragile powder cosmetics for your carry-on bag, and duty-free pickup vouchers in an accessible folder. If your checked suitcase contains purchases you plan to claim an airport tax refund for at Incheon, notify the airline agent at check-in and take back the tagged bag. Scan your receipts at the departure hall refund kiosk; if directed to customs inspection, present your passport, proof of purchase, and unopened, unused items before placing the bag onto the designated conveyor next to customs.',
        },
      ],
      ja: [
        {
          heading: '1. 100 mLルールはクリーム・ジェル・クッションファンデも対象',
          body: '仁川空港を出発する国際線では、液体、スプレー、ジェルは1容器につき100 mL以下です。1人につき容量1 L以下の透明な密閉袋1枚にまとめ、袋が完全に閉まるようにします。容器に表示された容量で判断されるため、150 mLの化粧水は半分しか入っていなくても制限を超えます。航空会社が認める場合は受託手荷物に入れましょう。',
        },
        {
          heading: '2. シートマスクと免税密封袋（STEB）の扱い方',
          body: '仁川空港では、指定の不正開封防止袋に入った免税品の液体を持ち込めます。レシートを袋に入れたまま、乗り継ぎ中も封を切らないでください。ほかの空港では同じ条件で認められるとは限らないため、購入前に航空会社に経由地の規則を確認しましょう。液に浸かった大容量のシートマスクなどは、扱いを空港に確認するか、許可されていれば受託手荷物に入れてください。',
        },
        {
          heading: '3. 気圧変化による液漏れ・ガラス瓶の破損を防ぐパッキング術',
          body: '貨物室の気圧変化でポンプやキャップから液漏れすることがあるため、ポンプはロック位置に戻すか、ノズルを外してボトル口にラップを挟んで締め直しましょう。ワンタッチキャップはマスキングテープで十字に固定し、特にオイルクレンジングや色付きの化粧水は2重のジッパー付き保存袋に入れて衣類への色移りを防ぐのが鉄則です。タイムレボリューションや雪花秀などの重いガラス瓶美容液やアンプルは靴下や厚手のニットで包み、衝撃を受けやすいスーツケースの角やキャスター付近を避けて中央に配置し、周囲を衣類でしっかり固定すれば、空港での荷物の積み下ろしによる破損や液漏れのリスクを大幅に減らせて帰国後も安心で快適ですし、衣類を汚す心配もありません。',
        },
        {
          heading: '4. クッションファンデ・口紅・アイシャドウパレットの分類',
          body: 'パウダーチーク、プレストパウダー、アイシャドウパレット、固形のスティックバームやマットリップなどの粉体・固形物は液体制限の対象外です。むしろ多色アイシャドウやチークは預け荷物の積み下ろし時の衝撃で粉々に割れやすいため、クッションポーチやハンカチに包んで機内持ち込みバッグで運ぶほうが安全で、コンパクト内にコットンを1枚挟むとさらに割れにくくなります。ただし水分を多く含むウォータリーティントやグロスの複数本、湿ったクッションファンデ本体や替えレフィルは厳格な検査で液体扱いされることがあるため、お直し用1個だけ手元に置き予備分は預け荷物に分けておくと保安検査で慌てずに済み非常にスムーズで安心です。',
        },
        {
          heading: '5. 出発前の荷造りと税還付の確認',
          body: 'ホテルを出る前に、預ける液体、機内に持ち込む壊れやすい固形コスメ、免税品の引換券を分けておきましょう。仁川空港で税還付を申請する商品が受託手荷物に入っている場合は、チェックイン時に航空会社の係員に伝え、タグを付けた荷物をいったん受け取ります。出発ロビーのキオスクで手続きし、税関検査の案内が出たらパスポート、購入証明書、未開封・未使用の商品を提示してください。確認後は、税関窓口のそばにある指定のベルトコンベヤーに荷物を預けます。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 随身 100 mL 限制同样适用于面霜、凝胶与卸妆膏',
          body: '从仁川搭乘国际航班时，随身携带的液体、喷雾和凝胶每个容器不得超过 100 mL。每人限用一个不超过 1 升的透明自封袋，且袋口必须能完全封闭。安检按容器标注的容量计算，150 mL 的爽肤水即使只剩半瓶也超过限额。若航司允许，可改放在托运行李中。',
        },
        {
          heading: '2. 片装面膜与免税密封袋（STEB）的特殊规则',
          body: '仁川机场允许将装在指定防拆密封袋内的免税液体带上飞机。请保留袋内购物小票，转机期间也不要拆封。其他机场的安检规定可能不同，即使包装完好也可能无法通过。购买前请向航空公司确认中转机场的规定。对于多片浸液面膜等难判断的商品，可先向机场确认，或在航司允许时放入托运行李。',
        },
        {
          heading: '3. 高空防漏液与玻璃瓶防碎打包技巧',
          body: '飞机货舱高空气压变化容易导致按压泵头渗漏，打包前可先将泵头旋回锁定状态，或拧开瓶盖在瓶口盖一层保鲜膜再拧紧，按扣式掀盖瓶口则用美纹纸胶带十字粘牢，再将爽肤水、乳液以及最容易染污衣物的卸妆油逐瓶装入加厚双层自封袋并挤出空气封口，多瓶之间最好用气泡纸隔开避免互相碰撞摩擦。像神仙水、雪花秀等沉重的玻璃瓶精华与面霜，建议塞进厚棉袜或用换洗毛衣、羽绒服层层包裹后放在硬壳行李箱正中央，远离最容易受撞击的箱体四角和滚轮位置，外侧再用折叠衣物填满空隙固定，就算遇到机场暴力搬运或颠簸也能大幅降低碎裂漏液弄脏整箱衣物的风险，开箱时依然干爽完好，完全不担心染污新买服饰与伴手礼盒，长途飞行也安心，省去清洗行李箱的麻烦。',
        },
        {
          heading: '4. 气垫、口红与眼影盘怎么放更安全',
          body: '粉饼、腮红、散粉、固体哑光唇膏和眼影盘属于固体粉状化妆品，不受 100 mL 液体限制，反而因为最容易在托运摔碰时碎盘，建议用防撞气泡袋或柔软化妆包包裹后放进随身背包带上飞机，甚至可在粉饼和眼影盒内夹一张化妆棉缓冲防震，能有效保护热门多色眼影盘在旅途中不受损，下飞机也不用担心打开碎一地。至于质地湿润的水光镜面唇釉、液体高光、染唇液以及气垫正装和替换芯，若携带有多盒且遇到安检严格抽查时可能会被计入随身液体额度，建议只留一个正装在随身包里下飞机前补妆用，其余全新的气垫替换芯、唇釉和防晒棒直接随箱托运更稳妥，通关速度也更快，不用反复开包接受复检，还能省下不少安检排队时间，轻松登机零失误，全程顺畅又省心，下机即可补妆。',
        },
        {
          heading: '5. 出发前的打包与退税检查',
          body: '离开酒店前，将需托运的液体、要随身带的易碎固体化妆品和免税提货凭证分开放好。在仁川机场，如果托运行李里有要办理退税的商品，请在值机时告知航空公司工作人员，并取回贴好行李标签的箱子。前往出发大厅的自助机办理。若自助机提示需海关查验，请出示护照、购物凭证及未开封、未使用的商品。完成查验后，将行李放到海关柜台旁的指定传送带上。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 隨身 100 mL 規定也包含乳霜、凝膠與卸妝膏',
          body: '自仁川機場搭乘國際航班時，隨身液體、噴霧及凝膠每個容器限 100 mL 以下。每人限用一個不超過 1 公升的透明夾鏈袋，且袋口須能完全密封。安檢以容器標示的容量判定，150 mL 的化妝水即使只剩半瓶仍超過上限。若航空公司允許，可改放在託運行李。',
        },
        {
          heading: '2. 面膜數量與免稅專用密封袋（STEB）注意事項',
          body: '仁川機場允許將裝在指定防拆密封袋內的免稅液體帶上飛機。請保留袋內收據，轉機期間也別拆封。其他機場的安檢規定可能不同，即使包裝完整仍可能無法通過。購買前請向航空公司查詢轉機規定。多片浸液面膜等難以判斷的品項，可先向機場確認，或在航空公司允許時放入託運行李。',
        },
        {
          heading: '3. 防止高空漏液與玻璃瓶碰撞的打包秘訣',
          body: '機艙貨艙氣壓變化容易讓壓頭保養品滲漏，建議先將壓頭轉回鎖定位置，或轉開瓶蓋於瓶口包一層保鮮膜再鎖緊，掀蓋式瓶口則用紙膠帶十字貼牢，並將化妝水與最怕染髒衣物的卸妝油單獨裝入加厚雙層夾鏈袋、擠出多餘空氣後封口，多瓶之間也可用氣泡紙隔開避免互相碰撞刮傷。玻璃瓶身的精華液、安瓶或專櫃乳霜可塞進厚襪子或捲入柔軟毛衣、外套中，擺放在硬殼行李箱正中央遠離最易受撞擊的邊角與輪子位置，周圍再用折疊衣物填滿空隙固定，這樣就算行李在輸送帶受到碰撞或顛簸，也能大幅降低託運時摔破或漏液弄髒整箱衣物的風險，返家開箱依舊乾爽完好，完全不必擔心弄髒衣物與戰利品禮盒，長途搭機也更安心，省去清理行李箱的麻煩，送禮也不怕外盒沾染油漬或破損。',
        },
        {
          heading: '4. 氣墊粉餅、口紅與粉狀眼影盤的分類攜帶建議',
          body: '粉狀眼影盤、腮紅、蜜粉餅與固體潤唇膏不受 100 mL 液體規定限制，反而是託運途中最容易因摔碰而碎裂的品項，建議用氣泡紙或防撞化妝包收好放在隨身登機包裡最安全，也可以在多色眼影盤或粉餅盒內夾入一張化妝棉緩衝防震，避免熱門彩盤在旅途中碎盤，回到家打開依舊完整如新。至於水光感液態唇釉、液體打亮、染唇液與濕潤的氣墊補充蕊，若攜帶數量較多在安檢嚴格時仍可能佔用隨身液體額度，建議隨身僅留一顆正裝方便下機前補妝，其餘全新補充蕊、唇釉與防曬棒直接併入託運行李最省事，過安檢也更順暢，不用在現場反覆開包受檢，能大幅節省排隊通關的時間與精力，從容登機零失誤，下機補妝也更方便，尤其買多盤眼影更要隨身手提保護，避免碎粉弄髒化妝包。',
        },
        {
          heading: '5. 出發前的打包與退稅檢查',
          body: '離開飯店前，將須託運的液體、要隨身攜帶的易碎固體彩妝，以及免稅取貨憑證分開放好。在仁川機場，如果託運行李內有要辦理退稅的商品，請在報到時告知航空公司人員，並取回貼好行李標籤的行李。接著到出境大廳的自助機辦理。若自助機提示須接受海關查驗，請出示護照、購買憑證及未開封、未使用的商品。完成查驗後，將行李放到海關櫃檯旁指定的輸送帶上。',
        },
      ],
    },
  },
  {
    slug: 'collagen-hydrogel-masks-trend-2026',
    publishedAt: '2026-10-23',
    category: 'Trend Report',
    readingMinutes: 2,
    title: {
      en: '2026 K-Beauty Trend: Why Collagen Hydrogel Masks Are Replacing Sheet Masks',
      ja: '2026年韓国コスメトレンド：次世代「コラーゲン・ゲルマスク」が人気の理由',
      'zh-CN': '2026 韩国美妆趋势：为什么胶原蛋白凝胶面膜正在取代传统纸膜？',
      'zh-TW': '2026 韓國美妝趨勢：為何膠原蛋白水凝膠面膜正在取代傳統面膜紙？',
    },
    summary: {
      en: 'Exploring top-ranked collagen gel masks from AROCELL and Ariul—how transparent-turning hydrogel technology boosts overnight hydration.',
      ja: 'AROCELLやAriulなど免税店ランキング上位のハイドロゲルマスクが注目される理由と効果的な使い方を紹介します。',
      'zh-CN': '解析 AROCELL、Ariul 等免税店热销胶原凝胶面膜的“变透明吸收”技术与夜间用法。',
      'zh-TW': '解析 AROCELL、Ariul 等免税店熱銷膠原蛋白水凝膠面膜的「變透明吸收」技術與夜間敷法。',
    },
    sections: {
      en: [
        {
          heading: '1. Solidified Essence That Melts Into Skin',
          body: 'Unlike cotton sheet masks that dry out and pull moisture back after 20 minutes, modern Korean collagen hydrogel masks are made of solidified active essence. As the mask warms against your face, low-molecular collagen and peptides absorb gradually, turning the milky sheet completely transparent after two to three hours.',
        },
        {
          heading: '2. Top Brands Leading the Category in Korea',
          body: 'AROCELL’s Super Collagen Mask and Ariul’s Collagen PDRN Gel Mask regularly climb Lotte Duty Free’s bestseller list thanks to their two-piece upper-and-lower facial fit. Because the gel clings smoothly without dripping serum down your neck, travelers can wear them while reading, packing suitcases, or sleeping overnight.',
        },
        {
          heading: '3. Best Application Routine for Maximum Glass-Skin Glow',
          body: 'Apply your hydrating toner and a light serum first, then press the textured side of the hydrogel mask snugly onto your skin. Remove it once it turns clear and seal everything with a pea-sized dab of barrier cream—ideal the night before an important event or long-haul flight.',
        },
        {
          heading: '4. Two-Hour Express vs. Overnight Sleeping Wear',
          body: 'If you are a restless side sleeper, wearing the hydrogel mask for two to three hours during your evening wind-down achieves almost the full transparent absorption effect without risking creases on your pillowcase. Back sleepers who want deeper intensive plumping can keep it on overnight and peel off the thin clear film in the morning.',
        },
        {
          heading: '5. Buying Multi-Box Sets for Weight & Value',
          body: 'Single boxes usually hold four or five gel masks, making them heavier per sheet than thin paper masks. Picking up duty-free multi-box sets at Lotte Duty Free lets you carry them home airside without adding suitcase weight while enjoying lower per-mask pricing.',
        },
      ],
      ja: [
        {
          heading: '1. 美容液をそのまま固めた「透明に変わる」次世代マスク',
          body: '従来の不織布シートマスクは20分以上放置すると乾いて肌の水分を奪うことがありましたが、韓国で急成長中のコラーゲンハイドロゲルマスクは不織布を一切使わず、超低分子コラーゲン（300〜500Daクラス）やペプチド、ヒアルロン酸、ナイアシンアミドなどの美容成分そのものをゲル状に固めた設計です。体温に反応してシートが肌にピタッと密着し、成分が角質層へ浸透するにつれて白かったマスクが2〜3時間かけて透明に変化するため、潤いが入った実感を視覚的に確かめられるうえ、長時間の保湿パックでも液垂れや乾燥による逆引き現象が起きにくく、季節の変わり目や日焼け後の敏感肌にも優しいのが人気の理由で、剥がした後のハリ感も格別で韓国旅行でも定番です。',
        },
        {
          heading: '2. 免税店ランキング上位の定番ブランドと特徴',
          body: 'ロッテ免税店やオリーブヤングで上位に入るAROCELL（アロセル）のスーパーコラーゲンマスクやAriul（アリウル）のコラーゲンPDRNゲルマスクは、顔の上下で分かれたセパレート構造になっており輪郭や小鼻にもしっかりフィットします。目元や口元のくり抜きパーツも捨てずにほうれい線や眉間、首元のポイントケアに貼れるうえ、エッセンスが首元に垂れてこない設計のため、ホテルでスーツケースのパッキングをしながら、あるいは長時間フライトの乾燥対策として機内で着けていても周囲を気にせずストレスなく使えます。髪の毛が張り付きにくく作業しやすい点も旅行者に好評で、移動中のながらケアに最適で男女問わず愛用され、機内保湿の強い味方です。',
        },
        {
          heading: '3. ツヤ肌を最大化する効果的な使い方',
          body: '洗顔後すぐに貼るよりも、まずは水分系の化粧水と軽いアンプルで肌を湿らせてから、凹凸のあるエンボス面（または薄い保護フィルムを剥がした面）を肌に密着させると吸収効率とフィット感が高まります。逆に、先に油分の多いクリームやオイルを塗るとゲルが滑り落ちてしまい、貼り直すと密着力が落ちるため注意が必要です（貼った直後は5分ほど座って体温で馴染ませるとズレにくくなります）。シートが完全に透明になったタイミングで下からそっと剥がし、洗い流さずに肌表面の潤いをなじませてからセラミドやパンテノール配合の保湿クリームでフタをすると、翌朝のツヤ感とメイクノリが格段にアップし、日中の乾燥崩れや粉吹きを一日中しっかり防いでくれて快適です。',
        },
        {
          heading: '4. 「2〜3時間集中パック」と「一晩スリーピング」の選び方',
          body: '横向きで寝ることが多く寝返りで枕に擦れるのが気になる方や、皮脂が出やすい脂性肌・ニキビができやすい肌質の方は、就寝前のリラックスタイムや動画鑑賞中に2〜3時間貼って透明になったところで剥がす方法がおすすめです。これだけでも約9割の保湿効果が得られ毛穴詰まりや枕への付着を防げますし、翌朝のむくみ予防にも役立ちます。一方、仰向けで寝る習慣がありホテルの乾燥した空調が気になる乾燥肌の方は、そのまま6〜8時間朝まで貼って極薄の透明フィルムを剥がすだけでもっちりとした弾力を実感でき、朝のスキンケア時間を短縮しながら大切な予定の前夜の集中ケアにも重宝し、旅先での写真映えもぐっと良くなり大満足でおすすめできる定番ケアです。',
        },
        {
          heading: '5. 免税店セット買いで重さ・価格の両面を賢くクリア',
          body: 'ハイドロゲルマスクは1枚あたり約35〜45gと紙マスクより重く、4〜5枚入りの1箱でも約180〜220gあるため、5箱ほど買うとスーツケースの重量を約1kgも圧迫してしまいLCCの受託手荷物制限に響きます。そこでおすすめなのがロッテ免税店や新羅免税店の3箱・5箱マルチボックスセットです。アプリクーポンや会員ランク特典・ポイントを併用すれば1枚あたりの単価を市内価格（1枚5,000ウォン前後）より2〜3割抑えられるうえ、出国後の空港受け取りにしてSTEB密封袋のまま機内に持ち込めるため、重さや外箱の潰れを気にせずお得に持ち帰れてお土産にも最適で大変喜ばれ、友人へのシェア用にもぴったりで重宝し旅先でも大人気です。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 将精华直接凝成膜布：“敷到变透明”的新一代科技',
          body: '传统无纺布面膜敷超过 20 分钟容易变干反吸肌肤水分，而韩国当下最火的胶原蛋白水凝胶面膜摒弃了棉质膜布，直接将 300~500 道尔顿超低分子胶原蛋白、胜肽、透明质酸与烟酰胺凝固成半固态精华膜片。贴合肌肤后会随着体温感应逐步软化服帖，当有效成分慢慢渗透进角质层后，乳白色膜布会在 2~3 小时内逐渐变成完全透明的薄片，既不会像普通面膜那样滴落精华液弄湿衣领，也不会因为风干而出现倒拔干现象，换季干燥、长途飞行缺水或晒后泛红的敏感肌长敷也更温和舒缓，补水效果肉眼可见，撕下后皮肤透亮饱满有弹性，完全不用担心精华被布膜白白吸走，是 2026 年首尔药妆店人气最高的急救单品，温和无负担，补水更持久，敷完立刻水润发光。',
        },
        {
          heading: '2. 韩国免税店榜单热卖代表品牌与优势',
          body: 'AROCELL 超级胶原蛋白面膜与 Ariul 胶原 PDRN 凝胶面膜长期位居乐天免税店与 Olive Young 销量前列，上下两片式人体工学剪裁能精准贴合鼻翼与下颌线不易下滑。抠下来的眼部和唇部小片凝胶千万别扔，顺手贴在法令纹、眉间、太阳穴或颈纹处一点不浪费。由于表面干爽不流液且贴合力强，旅客无论是留在酒店边敷边整理行李箱、低头看剧，还是在长途红眼航班上用来对抗机舱干燥空气补水急救都非常自在，下飞机时依然水润有光泽，完全不黏头发也不怕滴到座位衣物上，是许多常飞韩国旅客的随身包必备好物，比普通面膜更方便携带和使用，男女敷都很舒适，长途旅行带几片非常实用，随时随地急救，完全不耽误看剧聊天，敏感肌也能安心用。',
        },
        {
          heading: '3. 打造水光肌的正确敷法与后续锁水',
          body: '洁面后先拍一层清爽型保湿水或水状精华打底，再将凝胶面膜带有网格压纹的一面平整压贴在脸上（注意敷前千万不要涂厚重油霜或面油，否则凝胶会打滑贴不住，贴歪了再反复撕拉也会影响粘性与服帖度，贴好后静坐五分钟待体温贴合后再走动更稳）。等待 2~3 小时至整张面膜转为透明薄膜后从下往上轻轻揭下，揭下后不需要再水洗，直接轻拍剩余精华吸收，最后薄涂一层神经酰胺或泛醇修护面霜锁水即可。这套流程非常适合安排在重要约会前夜或长途飞行落地后的酒店急救，让干燥暗沉的皮肤迅速回弹透亮，第二天底妆更加服帖细腻不易卡粉，持妆一整天也不容易暗沉拔干，连眼周细纹也能明显舒缓，素颜也发光，上镜更自信，约会前夜必敷，拍照不卡粉，护肤效果加倍，透亮感十足。',
        },
        {
          heading: '4. 睡前 2~3 小时短敷 vs 整夜过夜怎么选',
          body: '习惯侧睡担心压到枕头，或者本身偏油痘肌怕整夜封闭闷痘的女生，建议晚上洗完澡后趁追剧、收拾行李时先敷 2~3 小时，看到膜片基本变透明后揭下涂面霜即可，这样既能吃进九成以上的精华营养又不会造成毛孔负担或沾到枕巾，还能避免第二天清晨眼周浮肿；如果习惯仰睡且酒店空调房特别干燥，干皮则可以直接敷着过夜 6~8 小时，第二天早上揭掉薄如蝉翼的膜片后皮肤会非常饱满透亮，上粉底液完全不卡粉起皮，省去早起繁琐的妆前打底和湿敷步骤，在首尔户外拍照一整天持妆都更服帖持久，哪怕连续逛街吹风也不容易干燥起皮，早起洗个清水脸就能直接上防晒出门，省时又高效，怎么拍都上镜，肤况稳稳在线，懒人护肤也能轻松维持水润好气色，睡醒直接容光焕发。',
        },
        {
          heading: '5. 成盒囤货时的重量与免税选购提醒',
          body: '由于水凝胶面膜单片含固态精华重达 35~45 克，一盒 4~5 片就有约 180~220 克，买五盒放进托运箱就会多出约 1 公斤重量，如果是带给亲友的伴手礼很容易让行李超重。推荐优先在乐天或新罗免税店 App 入手 3 盒或 5 盒装多盒优惠组，下单前别忘了叠加会员等级折扣、积分与满减券，算下来单片单价比市区门店（约 4000~5000 韩元/片）便宜两到三成，而且回国出境后直接在仁川 T1/T2 或金浦机场隔离区柜台提货，以防拆密封袋（STEB）形式直接手提登机，彻底省去托运行李超重的烦恼，同时避免盒身在箱内被挤压变形，送礼自用都体面划算，还不用在市区大包小包拎着逛街，退税也一并免去了，出国囤货最推荐这种买法，省时省力又划算。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 把整瓶精華凝成膜布：「敷到變透明」的新一代保養',
          body: '傳統面膜紙超過 20 分鐘容易乾燥反吸肌膚水分，而韓國熱賣的膠原蛋白水凝膠面膜捨棄不織布載體，直接將 300 至 500 道爾頓超低分子膠原蛋白、胜肽、玻尿酸與菸鹼醯胺固化成精華膜片。貼上臉後會隨著體溫感應變得更服貼，當成分逐步滲透角質層，乳白色面膜會在 2 至 3 小時後轉為全透明薄膜，既不會像傳統面膜滴出多餘精華液弄濕衣領，也不用擔心敷太久造成肌膚倒拔乾，換季乾燥、長途飛行缺水或曬後泛紅的敏弱肌長敷也相當溫和舒緩，補水效果肉眼可見，撕下後肌膚水潤透亮又彈嫩，完全不擔心精華被布膜白白吸走，已成為 2026 年首爾藥妝店詢問度最高的保養趨勢，溫和零負擔，保濕效果更持久，敷完立刻水潤發亮，回購率極高，四季皆適用又百搭。',
        },
        {
          heading: '2. 免稅店熱銷榜常客與分離式剪裁優勢',
          body: 'AROCELL 超級膠原蛋白面膜與 Ariul 膠原 PDRN 水凝膠面膜在樂天免稅店與 Olive Young 藥妝榜單人氣極高，上下分離式人體工學剪裁能緊密包覆鼻翼與下顎線不易滑落。挖空的眼周與嘴角小塊凝膠千萬別丟，還能順便貼在法令紋、眉心、太陽穴或頸紋處完全不浪費。因為表面清爽不滴水且服貼度高，非常適合在飯店邊敷邊低頭收拾行李、追劇，或在長途紅眼班機上對抗乾燥機艙空氣急救補水，下機時臉蛋依然水潤透亮，完全不黏頭髮也不沾染衣物，是許多常飛韓國旅客的隨身包必備好物，比傳統紙面膜更方便移動時使用，男女敷都無負擔，出國旅遊帶上幾片非常實用，隨時都能急救補水，完全不耽誤追劇或整理行李，敏感肌也能安心敷用。',
        },
        {
          heading: '3. 提升透亮感的最佳敷法與鎖水收尾',
          body: '清潔後先塗抹一層清爽保濕化妝水與輕質安瓶打底（敷前務必避開厚重油霜或美容油以免凝膠滑動脫落，貼歪了再反覆撕貼也會影響服貼度，貼好後建議靜坐五分鐘待體溫貼合再走動），再將水凝膠面膜帶有壓紋的一面服貼按壓於臉部，等待 2 至 3 小時膜布完全變透明後由下往上輕輕取下，免水洗直接輕拍吸收並薄擦一層神經醯胺或泛醇修護乳霜鎖住水分。隔天上粉底會格外服貼透亮不卡紋，特別推薦在長途搭機後的飯店首晚或重要約會前夕急救使用，讓乾燥暗沉迅速回彈，出門上妝更加持久服貼不脫妝，即使一整天在外奔波拍照也不容易浮粉卡紋，連眼周細紋都能明顯舒緩許多，隔天素顏也透亮有光澤，自拍零死角，約會前夜必敷，拍照更服貼，保濕力一整天不間斷。',
        },
        {
          heading: '4. 敷 2～3 小時或敷過夜的彈性用法比較',
          body: '睡姿容易翻身側睡或偏油性肌怕整夜悶住長痘的人，可在睡前洗完澡後趁追劇、休息的兩三小時內先敷，等面膜轉透明後取下再擦乳霜睡覺，既能吸收九成以上精華又能避免沾黏枕頭套，也能減少隔天早晨眼周水腫的困擾；若習慣正躺入睡且飯店冷氣偏乾，乾性肌則可直接敷著過夜 6 至 8 小時，隔天早晨撕下如蟬翼般的透明薄膜就能感受到明顯的彈潤光澤，後續上妝完全不卡粉起屑，連早上妝前保養與濕敷步驟都能省下不少時間，在首爾戶外走跳拍照一整天持妝都更服貼持久，就算吹風也不易乾燥脫妝，起床後簡單清水洗臉就能直接擦防曬出門，省時又有效率，怎麼拍照都自然上鏡，膚況整天穩定在線，懶人保養也能輕鬆維持水潤好氣色，旅途天天好氣色又發光，素顏也透亮。',
        },
        {
          heading: '5. 免稅多盒組採購建議與重量考量',
          body: '水凝膠面膜單片重量約 35 至 45 公克，比傳統不織布面膜沉重不少，一盒 4～5 片就接近 200 公克，買 5 盒放進託運行李就會佔掉約 1 公斤限重，多買幾盒送親友很容易超過廉航額度。建議直接在樂天或新羅網路免稅店挑選 3 盒或 5 盒裝優惠組，下單前別忘了搭配會員點數、等級折扣與折價券，換算下來單片價格能比市區門市（單片約 4,000～5,000 韓元）省下兩到三成，且於出境後在仁川或金浦機場隔離區櫃檯領取，以防拆密封袋（STEB）形式直接手提上機，完全不用擔心託運超重，也能避免外盒在行李箱內被擠壓變形，送禮自用都體面划算，也不必在市區提著大包小包逛街，回程更輕鬆，連機場排隊退稅的時間都省下來了，出國囤貨最推薦這種買法，省時省力又划算。',
        },
      ],
    },
  },
];
