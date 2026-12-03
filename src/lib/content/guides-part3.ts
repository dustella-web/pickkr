import type { GuideArticle } from './guides';
import {
  DAISO_BEAUTY_SOURCE,
  INCHEON_LIQUID_SOURCE,
  KOREA_TAX_REFUND_SOURCE,
  LOTTE_DFS_BEAUTY_SOURCE,
  MISSHA_SKINCARE_SOURCE,
} from './guide-sources';

export const GUIDE_ARTICLES_PART3: GuideArticle[] = [
  {
    slug: 'pdrn-and-peptide-skincare-guide',
    publishedAt: '2026-10-21',
    updatedAt: '2026-12-03',
    sources: [DAISO_BEAUTY_SOURCE, LOTTE_DFS_BEAUTY_SOURCE],
    category: 'Ingredient Guide',
    readingMinutes: 4,
    title: {
      en: 'PDRN & Multi-Peptides in K-Beauty: Affordable Firming Care Explained',
      ja: '韓国で話題の「PDRN」＆「ペプチド」配合コスメ：プチプラから高機能まで解説',
      'zh-CN': '韩系抗初老热门成分：PDRN 与多重胜肽入门选购指南',
      'zh-TW': '韓系抗初老熱門成分：PDRN 與多重胜肽入門選購指南',
    },
    summary: {
      en: 'From VT PDRN Glow Toner at DAISO to It’S SKIN Seven Peptide ampoules, learn how Korean brands make clinic-inspired ingredients accessible.',
      ja: 'ダイソーのVT PDRNトナーやイッツスキンのペプチドラインなど、話題のハリケア成分を初心者向けに分かりやすく解説します。',
      'zh-CN': '从大创热卖的 VT PDRN 爽肤水到伊思七重胜肽安瓶，了解韩国平价高机能抗老成分趋势。',
      'zh-TW': '從大創熱賣的 VT PDRN 化妝水到伊思七重胜肽安瓶，了解韓國平價高機能彈潤成分趨勢。',
    },
    keyTakeaways: {
      en: [
        'Choose multi-peptide complexes instead of harsh retinoids during dry winter travel so skin stays bouncy without flaking.',
        'Compare rich salmon-derived PDRN (overnight glow) with lighter ginseng or lotus phyto-PDRN (daytime layering under SPF).',
        'Pair a 3,000–5,000 KRW DAISO PDRN trial pouch with a full-size peptide serum from Lotte Duty Free to keep routines under $35.',
        'Protect newly nourished elasticity every morning using SPF50+ PA++++ sunscreen plus portable peptide multi-balm touch-ups.',
      ],
      ja: [
        '乾燥しやすい冬旅では刺激の出やすい高濃度レチノールではなく、穏やかなマルチペプチド処方でハリと保湿を守る。',
        '濃密なツヤ重視の「サーモン由来PDRN」と、朝のメイク前にも使いやすい軽やかな「植物性（高麗人参等）PDRN」を目的に合わせて選ぶ。',
        'ダイソーの3,000〜5,000ウォンのPDRN小容量と免税・路面店のペプチド美容液を組み合わせれば約35ドル以下で本格ケアが組める。',
        '日中はSPF50+ PA++++の日焼け止めでコラーゲン分解を防ぎつつ、ペプチドマルチバームで乾燥小じわをこまめに保護する。',
      ],
      'zh-CN': [
        '干冷旅行期间皮肤耐受度易下降，优先选用温和的多重胜肽复合物替代强刺激 A 醇，避免蜕皮影响上妆。',
        '夜间修护弹亮选润泽度较高的三文鱼来源 PDRN，日间防晒打底或偏油肤质优先选人参/莲花植物源 PDRN。',
        '用大创 3,000–5,000 韩元的 PDRN 便携试用搭配免税店或品牌店胜肽精华，整套抗初老流程不到 35 美元即可拿下。',
        '白天坚持涂抹高倍 SPF50+ PA++++ 防晒护住胶原蛋白，并随身携带胜肽保湿棒随时抚平干纹。',
      ],
      'zh-TW': [
        '秋冬乾燥旅途中可優先挑選溫和的多重胜肽複合物代替強效 A 醇，兼顧緊緻彈潤又不必擔心起屑脫皮。',
        '夜間深層彈亮主打滋潤型鮭魚 PDRN；白天妝前打底或偏油膚質則推薦質感清爽的人參／蓮花植物性 PDRN。',
        '結合大創 3,000～5,000 韓元的 PDRN 試用裝與免稅店勝肽精華，預算約 35 美元內就能建構高機能抗初老組合。',
        '早晨務必搭配高倍防曬阻擋紫外線分解膠原，出門再帶一支胜肽保濕棒隨時輕塗眼下與法令紋乾燥區。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'Firming K-Beauty Actives Compared: PDRN vs. Peptides vs. Retinol',
        ja: '韓国ハリケア主要成分の比較（PDRN・ペプチド・低刺激レチノール）',
        'zh-CN': '韩系热门紧致抗初老成分对比表（PDRN / 胜肽 / 温和 A 醇）',
        'zh-TW': '韓系熱門緊緻抗初老成分比較表（PDRN／胜肽／溫和 A 醇）',
      },
      columns: {
        en: ['Active Ingredient', 'Primary Skin Role', 'Travel Sensitivity Risk', 'Typical Seoul Price Tier'],
        ja: ['注目成分', '主なアプローチ', '旅先の刺激リスク', 'ソウル店頭価格目安'],
        'zh-CN': ['核心成分', '主要修护方向', '旅途敏感风险', '首尔常见价格带'],
        'zh-TW': ['核心成分', '主要修護方向', '旅途敏感風險', '首爾常見價位帶'],
      },
      rows: {
        en: [
          ['Salmon PDRN (Sodium DNA)', 'Clinic-inspired elasticity & glow recovery', 'Very low; soothing barrier feel', '3,000–5,000 KRW (DAISO) to $28+ (DFS)'],
          ['Vegan Phyto-PDRN (Ginseng/Lotus)', 'Lightweight watery firmness & radiance', 'Very low; comfortable AM layering', '3,000–5,000 KRW (DAISO) to 28,000 KRW'],
          ['Multi-Peptide Complex', 'Surface bounce & fine-line smoothing', 'Low; layers calmly with Cica & HA', '12,000–25,000 KRW (Road Shop / DFS)'],
          ['Gentle Bakuchiol / Retinol', 'Pore texture & overnight cell turnover', 'Moderate; avoid mixing with AHA/BHA', '5,000 KRW trial to 38,000 KRW full'],
        ],
        ja: [
          ['サーモン由来PDRN（DNA-Na）', 'ハリ・ツヤ・ゆらぎ後コンディション回復', '非常に低い（保湿・鎮静向き）', '3,000〜5,000ウォン（ダイソー）〜免税店価格'],
          ['植物性PDRN（高麗人参・蓮など）', '軽やかな水分ハリ感・くすみケア', '非常に低い（朝のベース前も快適）', '3,000〜5,000ウォン〜28,000ウォン前後'],
          ['マルチペプチド複合成分', '目元・口元のふっくら感＆乾燥小じわ', '低い（シカやヒアルロン酸と好相性）', '12,000〜25,000ウォン前後'],
          ['低濃度レチノール・バクチオール', '毛穴のキメ・夜間の肌表面なめらかケア', '中程度（酸類や乾燥時は回数調整）', '5,000ウォン試用〜38,000ウォン前後'],
        ],
        'zh-CN': [
          ['三文鱼来源 PDRN（DNA-Na）', '仿院线肌底焕活、提升饱满与光泽', '极低（主打舒缓水润）', '大创 3,000–5,000 韩元起至免税套装'],
          ['植物源 PDRN（人参/莲花）', '清爽型弹性打底与提亮肤色', '极低（白天妆前叠涂无负担）', '3,000–5,000 韩元起至 28,000 韩元'],
          ['多重胜肽复合物（Multi-Peptide）', '淡化表情干纹与增强表皮韧性', '低（可与积雪草、玻尿酸安心叠涂）', '12,000–25,000 韩元（门店/免税）'],
          ['温和 A 醇 / 补骨脂酚', '细腻毛孔纹理与夜间角质代谢', '中等（干冷旅途避开同晚叠加酸类）', '5,000 韩元小样至 38,000 韩元正装'],
        ],
        'zh-TW': [
          ['鮭魚萃取 PDRN（DNA-Na）', '院線級彈潤修護、改善疲態暗沉', '極低（質地溫和保濕）', '大創 3,000～5,000 韓元起至免稅套組'],
          ['植物性 PDRN（人參／蓮花）', '水感清爽緊緻與透亮妝前打底', '極低（油肌與日間保養皆適用）', '3,000～5,000 韓元起至 28,000 韓元'],
          ['多重胜肽複合物', '維持表層飽滿度並平滑乾燥細紋', '低（可輕鬆搭配積雪草與玻尿酸）', '12,000～25,000 韓元（門市／免稅）'],
          ['溫和 A 醇／補骨脂酚', '改善毛孔紋理與夜間平滑角質', '中等（乾冷期避免同晚疊加酸類）', '5,000 韓元小樣至 38,000 韓元正裝'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. What Is PDRN & Why Is It Everywhere in Korea?',
          body: 'Originally popularized inside Gangnam dermatology clinics as post-laser skin recovery infusions, PDRN (polydeoxyribonucleotide, often listed as Sodium DNA on INCI labels) helps restore skin bounce, calm roughness, and build translucent glow. Today, Korean brands formulate gentle daily PDRN into watery toners, collagen gel masks, and budget 3,000–5,000 KRW DAISO collaborations—turning high-end clinic terminology into everyday preventive skincare.',
        },
        {
          heading: '2. Multi-Peptides for Sensitive, No-Peeling Elasticity Care',
          body: 'Starting strong prescription retinoids right before cold Seoul flights frequently leaves cheeks flaking under cushion compacts. Multi-peptide complexes—such as multi-chain signal peptides and copper-free barrier peptides found in popular road-shop serums and MISSHA’s Time Revolution Primestem100 line—promote resilient elasticity without stinging or peeling, and mix calmly alongside hyaluronic acid, niacinamide, and panthenol morning and evening.',
        },
        {
          heading: '3. Pairing Firming Actives With Daily Sunscreen and Balm Sticks',
          body: 'Supporting natural collagen means little if midday ultraviolet light accelerates structural breakdown. Seal morning peptide or PDRN layers daily under broad-spectrum SPF50+ PA++++ sun fluid before sightseeing. During brisk walks through Myeongdong or Seongsu cafes, swipe a pocket-sized peptide multi-balm stick gently over smile lines and under-eye creases over makeup for instant crease smoothing.',
        },
        {
          heading: '4. Salmon PDRN vs. Vegan Phyto-PDRN: Which Fits Your Skin?',
          body: 'Classic marine salmon-derived PDRN typically pairs with richer ceramides or squalane, delivering noticeable cushioned radiance overnight—ideal for dry skin or post-flight recovery masks. Vegan phyto-PDRN, distilled from Korean ginseng roots or lotus extracts, tends to feel weightless, herbal-clean, and nearly odorless, making it an easy favorite for combination or fragrance-wary daytime routines.',
        },
        {
          heading: '5. Quick Label & Concentration Checklist Before Buying',
          body: 'Scan back boxes cleanly before grabbing viral shelves: confirm whether Sodium DNA or Hydrolyzed DNA sits above pure synthetic fragrance, check open-jar PAO icons (usually 6M–12M for fermented peptide ampoules), and avoid mixing strong peeling pads on the exact same night you layer concentrated firming actives until skin acclimates smoothly.',
        },
        {
          heading: '6. Building a Complete Firming Routine Under $35 in Seoul',
          body: 'You do not need luxury department-store prices to assemble a clinic-inspired elasticity stack. Start with a 3,000 KRW DAISO PDRN sachet box or 5,000 KRW glow toner to verify tolerance, pair it with an affordable multi-peptide serum or eye cream from MISSHA or Lotte Duty Free (~$15–$25), and lock everything under a lightweight barrier cream—keeping the entire travel-friendly routine comfortably under $35.',
        },
        {
          heading: '7. Carry-On Limits & Tax-Refund Notes for PDRN Serums',
          body: 'Before heading to Incheon Airport, remember most multi-peptide ampoules sit neatly at 30–50 mL inside drop-safe plastic or coated glass vials that slip cleanly into 1-liter carry-on liquid zip bags, whereas oversized 200 mL PDRN toners must ride inside your checked bag. Check batch timestamps ending in 까지 and present your physical passport at MISSHA counters on receipts of 15,000 KRW or more.',
        },
      ],
      ja: [
        {
          heading: '1. 美容クリニック発想の「PDRN」がデイリーケアに浸透',
          body: 'もともと韓国・江南エリアの皮膚科でレーザーやピーリング施術後の再生ケアとして有名になったPDRN（ポリデオキシリボヌクレオチド）は、肌のハリやキメを整えて内側からツヤを引き出す注目成分です。最近ではサーモン由来のDNAだけでなく、高麗人参や蓮から抽出した植物性PDRNを採用した化粧水やエッセンスも急増しています。明洞や弘大のダイソーでは3,000〜5,000ウォン前後で買えるVTなどのプチプララインが定番化し、旅行中でも手軽に試せるようになりました。成分表では「DNA-Na」や「ヒドロライズドDNA」といった表記を目印に選ぶと失敗しにくく、洗顔後すぐの導入化粧水から取り入れると次の美容液の馴染みも良くなります。お土産用にも手頃な価格帯です。',
        },
        {
          heading: '2. 刺激の少ない「マルチペプチド」は初期エイジングケアに最適',
          body: '乾燥しやすい冬の韓国旅行中に高濃度のレチノールやピーリング成分を使うと、赤みや皮むけが起きてメイクが乗りにくくなることがあります。その点、イッツスキンの「セブンペプチド」のように複数種類のアミノ酸結合を組み合わせたマルチペプチド処方は刺激が少なく、朝晩のデイリーケアに毎日取り入れやすいのが大きな魅力です。CICA（ツボクサエキス）やナイアシンアミド、ヒアルロン酸とも相性が良いため、手持ちの鎮静トナーの後に重ねてもモロモロが出にくく、機内やホテルの暖房による乾燥小じわ対策にも心強い存在です。まずは首元や目尻など動きが多い部分から丁寧になじませ、手のひらで軽くハンドプレスすると密着力が高まります。刺激に弱い方でも続けやすい処方です。',
        },
        {
          heading: '3. スティックバーム＆日焼け止めの併用で効果を引き出す',
          body: 'せっかく朝にPDRNやペプチド入りの美容液・クリームでハリケアをしても、紫外線を浴びるとコラーゲンの分解が進んでしまいます。日中は必ずSPF50+ PA++++の韓国製UVケアで肌表面を守り、保湿膜をキープすることが大切です。また、カフェ巡りやショッピング中の乾燥小じわが気になる方は、ポーチに収まるペプチド配合のマルチバームを持ち歩くと非常に便利です。明洞の路面店やオリーブヤングでは1万ウォン台から買えるスティック型が豊富で、メイクの上から目元やほうれい線にサッと直塗りしてもヨレにくく、夕方の疲れた印象を自然にリセットしてくれます。使用後はティッシュで先端を軽く拭くと衛生的に保てます。',
        },
        {
          heading: '4. サーモン由来PDRNと植物性PDRNの違い',
          body: '王道のサーモン由来PDRNは、しっとりとしたコクのある保湿感と弾むようなツヤ出しに優れており、集中ケア用の夜用アンプルや高密着ゲルマスクで根強い人気があります。乾燥肌やインナードライが気になる方は、セラミドやスクワランが一緒に配合されたタイプを選ぶと翌朝のふっくら感が際立ちます。一方、韓国産の高麗人参や蓮の花から抽出される植物性（ヴィーガン）PDRNは、みずみずしく軽やかなテクスチャーで香りも控えめな処方が多いのが特徴です。ベタつきが苦手な脂性肌や混合肌の方、朝のクッションファンデ前に仕込みたい方でも重くならず快適に使え、敏感肌のデイリーケアにも向いています。',
        },
        {
          heading: '5. 5,000円以内で組める高機能ハリケア組み合わせ例',
          body: '韓国のハリケアはデパコス級の高額ラインを買わなくても十分に体感できます。まずはダイソーで3,000ウォン台のPDRNトナーや個包装アンプルパウチを2〜3種類買って肌との相性を確かめ、気に入った使用感をベースにオリーブヤングや免税店でマルチペプチド配合のクリームまたはアイクリームを1本プラスするのが賢い買い方です。合計30,000〜45,000ウォン（約3,500〜5,000円）以内に収まり、対象店舗で1回の会計が15,000ウォン以上・1,000,000ウォン未満であればパスポート提示で還付手続きも確認できます（1+1企画のタイミングを狙うとさらにお得です）。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 从韩国皮肤科走进日常平价护肤的 PDRN 成分',
          body: '最早流行于首尔江南区皮肤科术后修护的 PDRN（多聚脱氧核糖核苷酸），因出色的修护肌底与焕亮弹性表现，成为近年韩国护肤界的绝对焦点。如今不仅高端院线品牌在用三文鱼或野生人参提取的 PDRN，连明洞、弘大大创热卖的 3000~5000 韩元平价爽肤水与便携小安瓶中也开始普及这一成分。购买时可以留意包装背面的“Sodium DNA（DNA钠）”或植物愈伤组织提取物标注，先从质地清爽的精华水或次抛安瓶入门，既能测试耐受度，又不会在旅途中给皮肤增加额外负担，性价比极高。逛大创时建议优先选独立袋装或小容量，在酒店连用几天确认肤感后再去免税店回购正装礼盒，实用又省钱。明洞和弘大的大创货架齐全，常能找到 3000 韩元的独立包装。',
        },
        {
          heading: '2. 温和不刺激的多重胜肽：旅行抗初老优选',
          body: '相比容易引起干燥脱皮的高浓度 A 醇或果酸，像伊思七重胜肽这类将多种信号肽、神经肽科学复配的配方更加温和稳定，在首尔干燥的秋冬季节早晚使用也不易泛红翻车。胜肽分子能与烟酰胺、透明质酸钠以及积雪草苷自由叠加，涂抹在爽肤水后吸收很快，不会和后续防晒或气垫搓泥。如果白天在外面暴走吹风、晚上回酒店又吹暖气，建议在容易长干纹的眼尾、额头和下颌线多按压半泵胜肽精华，第二天起床皮肤依然能保持软嫩饱满，上妆也更贴合。如果平时皮肤偏薄或首次尝试抗初老成分，这种温和配方能让你安心度过整个韩国旅程，不必担心突然爆皮或刺痛。哪怕在首尔冬季大风天长时间户外逛街，也不易出现干燥起皮或卡粉问题。即使连续熬夜逛街，隔天皮肤依然水润透亮。',
        },
        {
          heading: '3. 早晚搭配技巧与日间防晒不可或缺',
          body: '白天用完 PDRN 或胜肽类抗初老精华后，务必涂抹足量的 SPF50+ PA++++ 广谱防晒霜，避免紫外线继续破坏真皮层胶原蛋白，否则夜间修护就会事倍功半。如果旅途中在咖啡馆或地铁里觉得眼周、法令纹隐约发干，可以随身带一支韩国药妆店十几元人民币起的胜肽多效保湿棒。在 Olive Young 或品牌专卖店试色时，尽量挑质地半透明、无明显闪粉的款式，无需卸妆就能直接在底妆上轻轻点涂拍开，既能即时抚平干纹，又不会把原本画好的腮红和遮瑕蹭花。每次补涂后记得用纸巾轻拭膏体表面再盖上盖子，放在随身包里干净又耐用，秋冬去首尔逛街几乎人手一支。Olive Young 经常有买一送一优惠，和旅伴拼单入手非常划算。补妆前先用纸巾轻压，妆面会更干净服帖。',
        },
        {
          heading: '4. 三文鱼 PDRN 与植物人参 PDRN 怎么挑',
          body: '经典三文鱼来源的 PDRN 在滋润度、修护屏障与打造“水光肌”光泽感方面表现更突出，常见于夜间浓缩修护安瓶、胶原水凝胶面膜以及熟龄肌面霜中，非常适合干性肌肤或熬夜后急救。而近年在圣水洞新锐品牌中很受欢迎的植物人参或莲花提取纯素 PDRN，质地通常更清透水润、几乎没有鱼腥或厚重香精味，上脸几秒钟就能吸收。混油皮、痘肌或者习惯早晨在防晒前叠涂两三层精华的游客，优先选择植物系 PDRN 会更清爽无负担，夏天带回国用也不闷痘。如果搭配神经酰胺与角鲨烷面霜一起封层，第二天晨起透亮感会更明显，送给不同肤质的朋友也更不容易踩雷。无论干皮还是混油皮，都能按肤质挑到清爽不粘腻的修护单品。按季节和肤质挑对来源，护肤事半功倍。',
        },
        {
          heading: '5. 百元人民币内搞定“PDRN + 胜肽”高性价比组合',
          body: '想用亲民预算体验韩国院线级弹性护理，完全不需要盲目买高价贵妇套盒。推荐先在大创花 3000 韩元入手 VT PDRN 爽肤水或小袋装精华打底，再去免税店或 Olive Young 挑选一支口碑好的七重胜肽面霜或大管眼霜做锁水，整套组合算下来约 3 万至 4.5 万韩元（折合人民币约两百元左右）。结账前可留意门店的“1+1”或加量企划装，若在参与退税的门店单笔满 15,000 韩元，记得携带护照原件向店员确认退税手续。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 從韓國醫美走入日常保養的熱門成分 PDRN',
          body: '最初盛行於首爾江南區皮膚科術後修護的 PDRN（多聚去氧核糖核苷酸），以提升肌膚彈性與透亮光澤聞名，近年已成為韓系保養的核心關鍵字。如今不只高階醫美線推出鮭魚或山蔘萃取的 PDRN，連明洞與弘大大創架上 3,000 至 5,000 韓元的平價化妝水、隨身安瓶都能輕鬆買到。選購時可留意成分表上的「Sodium DNA」或植物癒傷組織萃取標示，建議先從質地水潤的化妝水或獨立包裝安瓶入手，既能以銅板價在飯店測試肌膚適應度，確認喜歡後再去免稅店或旗艦店購入正貨大容量，也不用擔心開瓶後帶不回台灣，是目前赴韓旅遊最值得嘗試的高機能入門成分。逛大創時建議先挑小容量或獨立包裝試用，確認喜歡再去免稅店補貨正貨禮盒。明洞與弘大大創貨架齊全，3,000 韓元即可入手試用。',
        },
        {
          heading: '2. 溫和不刺激的多重胜肽：旅途抗初老首選',
          body: '相較於在乾燥氣候下容易導致泛紅脫皮的高濃度 A 醇或酸類煥膚，像伊思七重胜肽這類結合多種訊號肽與舒緩因子的複方保養品溫和許多，即使在首爾秋冬乾冷的天氣早晚疊擦也不易敏感。多重胜肽能與菸鹼醯胺、玻尿酸及積雪草萃取輕鬆搭配，吸收後呈現清爽柔嫩觸感，不會與後續防曬或氣墊粉餅起屑打架。晚上回到暖氣強勁的飯店房間時，不妨在眼尾、眉心與雙頰多加一點胜肽精華輕拍按壓，並用掌心餘溫包覆五秒加強吸收，隔天清晨膚況會明顯更加彈潤服貼，特別適合敏弱肌或第一次接觸抗初老保養的旅客，無須擔心旅途中出現脫皮刺痛。夜間搭配掌心餘溫輕壓吸收，隔天底妝會更服貼，完全不擔心乾冷氣候脫皮。即使在首爾乾冷氣候整天戶外逛街，也不易泛紅起皮。連逛幾天也不怕起皮泛紅。',
        },
        {
          heading: '3. 搭配日間防曬與隨身保濕棒延續緊緻狀態',
          body: '早晨使用 PDRN 或胜肽精華打底後，一定要確實擦上 SPF50+ PA++++ 的防曬乳，才能替膠原蛋白擋下紫外線傷害，讓抗初老保養真正發揮價值。白天在外逛街、喝咖啡時若感覺眼下或法令紋偏乾，包包裡準備一支韓系開架約 1 萬多韓元起的胜肽多效保濕棒會非常實用。在 Olive Young 或品牌門市挑選時，建議選擇無珠光且質地輕薄的款式，補擦時直接輕點於乾紋處再以指腹拍勻，不需卸妝重畫就能立刻恢復水潤光澤感；每次使用完用面紙輕拭棒頭再蓋緊蓋子，隨身攜帶更乾淨衛生，是秋冬首爾自由行維持妝容水亮的秘密武器。補擦後順手用面紙輕拭棒頭再蓋緊蓋子，隨身攜帶衛生又方便，逛街拍照隨時補水。遇上藥妝店促銷活動，單支往往不到台幣三百元就能帶走。',
        },
        {
          heading: '4. 鮭魚來源 PDRN 與純素植萃 PDRN 的差異挑選',
          body: '傳統鮭魚萃取 PDRN 的潤澤度與修護屏障表現較為飽滿，經常被做成夜間高濃度修護安瓶或水凝膠面膜，非常適合乾性肌、熟齡肌或搭機後的乾燥急救；若後續再疊擦一層神經醯胺乳霜鎖水，隔天早晨的透亮彈潤感會更顯著。相對地，由韓國高麗蔘或蓮花萃取的純素植萃 PDRN 質地更顯清爽透氣、氣味極淡，塗抹後幾乎沒有黏膩殘留感。若是混合肌、油性肌，或偏好白天妝前先擦一層水感精華再上氣墊的人，選擇植物來源的 PDRN 會更加輕盈舒適，回台灣濕熱季節也能安心續用，挑來送給親友也更不易踩雷。若再疊擦神經醯胺乳霜鎖水，隔天早晨的透亮彈潤感會更顯著，回台灣也能繼續用。無論乾肌或混合肌都能挑到清爽不黏膩的修護款式。依膚況挑選更能發揮效果。',
        },
        {
          heading: '5. 台幣千元內打造高 CP 值 PDRN 緊緻組合',
          body: '不必花大錢買專櫃禮盒也能體驗韓系彈潤保養：建議先到大創挑選約 3,000 韓元的 PDRN 化妝水或小安瓶作為第一步打底，再到開架美妝店或免稅店搭配一條多重胜肽乳霜與大管眼霜鎖水，整組預算大約落在台幣八百至一千元出頭。結帳前順便留意架上「1+1」買一送一或加量企劃組，若於合作門市單筆消費滿 15,000 韓元，記得攜帶護照正本向店員確認是否支援退稅，就能以更精省的預算備齊日常彈潤保養並帶幾片水凝膠面膜當作伴手禮。',
        },
      ],
    },
  },
  {
    slug: 'cleansing-balm-vs-foam-for-travelers',
    publishedAt: '2026-10-19',
    updatedAt: '2026-12-03',
    sources: [INCHEON_LIQUID_SOURCE, DAISO_BEAUTY_SOURCE],
    category: 'Skin Concern',
    readingMinutes: 4,
    title: {
      en: 'Double Cleansing on Vacation: Cleansing Balm vs. Pack Foam Cleanser',
      ja: '旅行中のダブル洗顔ガイド：クレンジングバーム vs パックフォーム',
      'zh-CN': '旅途卸妆洁面怎么选？卸妆膏 vs 二合一泥膜洁面乳',
      'zh-TW': '旅途卸妝潔顏怎麼選？卸妝膏 vs 二合一泥膜潔顏乳',
    },
    summary: {
      en: 'Compare travel-size cleansing balms like BANILA CO Clean It Zero with compact tube balms and rice pack cleansers.',
      ja: 'バニラコのトラベルキットやチューブ型バームなど、持ち運びやすくしっかり落ちる韓国人気クレンジングを比較します。',
      'zh-CN': '对比芭妮兰旅行装卸妆膏、软管卸妆膏与艾草/大米洁面乳的便携度与卸妆力。',
      'zh-TW': '比較 BANILA CO 旅行組卸妝霜、軟管卸妝膏與艾草/米萃潔顏乳的便攜度與清潔力。',
    },
    keyTakeaways: {
      en: [
        'Use solid capsule pods or squeeze-tube cleansing balms instead of screw-top oil bottles that leak in pressurized aircraft cabins.',
        'Emulsify balm thoroughly with lukewarm water for 15 seconds until milky white before rinsing so pores stay clear.',
        'Follow evening makeup removal with a mild acidic foam or rice/mugwort pack cleanser to lift urban dust gently.',
        'Skip the first balm step on sunscreen-free bare-skin days to avoid stripping lipids in dry heated hotel rooms.',
      ],
      ja: [
        '機内の気圧変化で液漏れしやすいオイルボトルではなく、個包装カプセルやチューブ型のクレンジングバームを選ぶ。',
        'バームを乾いた肌になじませた後、必ず少量のぬるま湯で15秒ほど白く乳化させてからすすぐと毛穴詰まりを防げる。',
        '夜のメイク落とし後は弱酸性フォームや米ぬか・ヨモギのパックフォームで微細なほこりと皮脂を優しく洗い流す。',
        '日焼け止め・メイクをほとんど塗らなかった日はバームを省き、泡洗顔のみで保湿バリアを守る。',
      ],
      'zh-CN': [
        '乘机优先带单颗胶囊或挤管装固态卸妆膏，彻底避开液体卸妆油受高空气压泄漏弄脏衣物的风险。',
        '卸妆膏充分融妆后务必加温水轻揉乳化 15 秒至乳白色，再冲净以免残留蜡膜闷出闭口。',
        '夜间卸完防晒彩妆后搭配弱酸性洁面或大米/艾草洁面乳二次清洁，洗净首尔街头灰尘且不拔干。',
        '未涂防水彩妆或仅待在室内时可跳过卸妆膏直接温和洁面，减少对干燥皮肤屏障的过度清洗。',
      ],
      'zh-TW': [
        '搭機請以單顆膠囊或軟管固態卸妝膏取代瓶裝卸妝油，免於機艙氣壓變化滲漏弄髒行李箱衣物。',
        '膏體溶妝後務必沾取微溫清水乳化 15 秒至完全轉白再沖洗，才能避免蠟質殘留堵塞毛孔。',
        '夜間卸除防水彩妝後接續弱酸性洗面乳或米萃／艾草潔顏乳溫和洗淨微塵與多餘油脂。',
        '整天未上防曬與底妝的休息日可省略第一步卸妝膏，僅用溫和泡洗保留健康皮脂膜。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'Travel Double-Cleansing Formats Compared (Leak Risk & Cabin Rules)',
        ja: '旅行用クレンジング・洗顔フォーム比較表（液漏れ・機内制限）',
        'zh-CN': '旅途卸妆洁面形态对比表（防漏性与登机液体规定）',
        'zh-TW': '旅途卸妝潔顏型態比較表（防漏性與登機液體規範）',
      },
      columns: {
        en: ['Cleanser Format', 'Waterproof SPF / Makeup Removal', 'Suitcase Leak Risk', 'Carry-On 100 mL Rule'],
        ja: ['形状・タイプ', '日焼け止め・メイク落ち', '荷物での液漏れリスク', '機内持ち込み制限'],
        'zh-CN': ['产品形态', '防水防晒与彩妆卸除力', '行李漏液风险', '机场 100mL 随身规定'],
        'zh-TW': ['產品型態', '防水防曬與彩妝卸除力', '行李漏液風險', '機場 100mL 隨身規範'],
      },
      rows: {
        en: [
          ['Single-Use Balm Pods (3–7 mL)', 'High; dissolves waterproof mascara', 'Near zero (sealed foil pods)', 'Fits easily inside 1 L cabin zip bag'],
          ['Liquid Cleansing Oil Bottles', 'High; fast rinse on heavy makeup', 'High unless tape-sealed upright', 'Must stay <=100 mL for cabin bag'],
          ['Enzyme Wash Powder', 'Low (second-step cleanser only)', 'Zero (dry powder packets)', 'Not counted toward liquid allowance'],
          ['Travel Pack Foam Tube (30–50 mL)', 'Low–medium; great second cleanse', 'Very low with flip-cap tube', 'Fits easily inside 1 L cabin zip bag'],
        ],
        ja: [
          ['個包装バームカプセル（3〜7mL）', '高い（ウォータープルーフも対応）', 'ほぼゼロ（密封ポッド）', '1L透明袋に余裕で収納可能'],
          ['液体クレンジングオイル', '高い（濃密メイクも素早くオフ）', '高い（気圧差で漏れやすい）', '100mL以下かつ透明袋が必須'],
          ['酵素洗顔パウダー', '低い（ダブル洗顔2段階目専用）', 'ゼロ（完全ドライ粉末）', '液体物制限の対象外で持ち込み自由'],
          ['ミニパックフォームチューブ（30〜50mL）', '中程度（日焼け止め軽い日や2度洗い向け）', '低い（密閉スクリュー/キャップ）', '1L透明袋に問題なく収納可能'],
        ],
        'zh-CN': [
          ['单次胶囊卸妆膏 (3–7mL)', '强；可溶解防水防晒与睫毛膏', '极低（独立密封锡纸盖）', '可轻松装入 1 升透明随身袋'],
          ['按压式液体卸妆油', '强；适合浓妆快速乳化', '高（易受颠簸与气压差渗漏）', '单瓶须 <=100mL 且计入液体袋'],
          ['独立条装酵素洁颜粉', '弱（仅作二次洁面步骤）', '零风险（纯干粉小包）', '不占任何机场液体额度'],
          ['便携装泥膜洁面软管 (30–50mL)', '中；适合日常二次清洁与淡防晒', '极低（拧紧翻盖软管）', '可直接装入 1 升透明随身袋'],
        ],
        'zh-TW': [
          ['單次膠囊卸妝膏 (3–7mL)', '高；輕鬆溶除防水睫毛膏與防曬', '極低（獨立鋁箔密封）', '可輕鬆收入 1 公升透明登機袋'],
          ['壓頭瓶裝液體卸妝油', '高；濃妝快速溶解好沖洗', '高（高空壓差極易沿壓頭滲漏）', '須 <=100mL 並計入液體袋'],
          ['獨立包裝酵素潔顏粉', '弱（僅作為溫和二次洗臉用）', '零風險（乾燥粉末條裝）', '完全不計入液體隨身限額'],
          ['隨身泥膜潔顏軟管 (30–50mL)', '中；適合二次潔面與淡妝日清潔', '極低（緊密軟管蓋設計）', '符合 1 公升透明液體袋規範'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. Solid & Capsule Balms Never Spill Inside Cabin Luggage',
          body: 'Screw-top liquid cleansing oils are notorious for seeping onto packed sweaters when airline cargo holds change cabin pressure. Compact 3 mL to 7 mL single-dose balm capsules—such as BANILA CO Clean It Zero Travel Kits—or tight-cap squeeze balms keep formulas solid until fingertip warmth melts them on dry cheeks, eliminating oily luggage accidents completely.',
        },
        {
          heading: '2. Follow With a Mild Acidic Foam or Rice Pack Cleanser',
          body: 'After rinsing away dissolved SPF and cushion pigments, follow at night with a skin-friendly pH ~5.5 gentle cleanser or a 2-in-1 rice/mugwort pack foam sold across DAISO and MISSHA stores. A gentle second cleanse clears fine Seoul street dust and urban grime without stripping protective lipids that keep cheeks comfortable indoors.',
        },
        {
          heading: '3. Why Proper 15-Second Emulsification Prevents Breakouts',
          body: 'The most frequent reason travelers blame cleansing balms for post-trip congestion is rinsing straight off dry oil without proper emulsification. Massage the melted balm over unwashed dry face for thirty seconds, add a splash of lukewarm water with wet fingertips for fifteen seconds until the slick turns completely milky white, then rinse cleanly with abundant water.',
        },
        {
          heading: '4. Matching Balm Variants to Sensitive, Dry, or Oily Skin',
          body: 'Classic original pink balms tackle stubborn waterproof lip stains and heavy mascara rapidly, whereas reactive or blemish-prone travelers fare better switching to Cica, purifying green-tea, or minimal-fragrance rice-bran tubes. On rest days spent solely indoors with hydrating moisturizer and zero waterproof SPF, wash once cleanly with your gentle water-based cleanser alone.',
        },
        {
          heading: '5. Airport Liquid-Bag Tricks: Dry Powder Cleansers & DAISO Tubes',
          body: 'Flying carry-on only on a weekend hop? Pair dry single-use enzyme wash powder packets (exempt from airport 100 mL liquid rules) with four 3 mL balm capsules tucked cleanly inside your 1-liter transparent zip pouch. If your tube runs low mid-trip, replenish 30 mL travel pack cleansers at multi-floor DAISO Korea branches for 3,000 KRW.',
        },
        {
          heading: '6. Minimalist 3-Night Packing Blueprint Under 150 Grams',
          body: 'Leave 180 mL jars in your home bathroom and pack cleanly under 150 grams: pack one balm capsule per vacation night plus one extra backup, one 30–50 mL pack foam tube, and a lightweight microfiber headband to keep bangs dry. You start every hotel morning fresh while reserving full suitcase capacity for sealed K-Beauty haul items.',
        },
        {
          heading: '7. Re-Balancing Moisture After Evening Double Cleansing',
          body: 'Double cleansing only works comfortably when followed within sixty seconds by gentle hydration, especially in dry winter air or heavily heated hotel rooms. Avoid harsh towel rubbing: pat damp cheeks softly, press two palm layers of soothing mugwort or Cica essence immediately over skin, and top with barrier moisturizer so morning cushion foundation glides smoothly without catching dry flakes.',
        },
      ],
      ja: [
        {
          heading: '1. 個包装＆チューブ型バームならスーツケースでも液漏れゼロ',
          body: '液体タイプのクレンジングオイルは飛行機の気圧変化や振動でキャップから漏れやすく、ポーチや衣類を汚してしまうのが悩みです。バニラコの「クリーンイットゼロ トラベルキット」のような3ml使い切りカプセルや、しっかり閉まるチューブ型バームを選べば液漏れの心配が一切ありません。乾いた肌に乗せると体温でとろけてオイル状に変わり、ウォータープルーフの日焼け止めやロングマスカラも摩擦レスで浮かせて落とせます。機内持ち込み時の液体物制限（100ml以下）にも引っかかりにくいため、手荷物だけで行く弾丸ソウル旅にも最適で、帰国時も容器を捨てて身軽に帰れます。手持ちの化粧ポーチにも無理なく収まるサイズ感です。明洞のオリーブヤングでも手軽に買えます。',
        },
        {
          heading: '2. 仕上げは弱酸性または米ぬか・ヨモギ泡洗顔でスッキリ',
          body: 'クレンジングバームをぬるま湯でしっかり乳化して洗い流した後は、pH5.5前後の弱酸性フォームや米ぬか・ヨモギエキス配合のパックフォームでダブル洗顔を行いましょう。明洞や聖水洞を一日中歩き回って付着したPM2.5などの微細なほこりや余分な皮脂を優しく取り除きながら、肌のうるおいバリアを守ってくれます。韓国では洗顔料とクレイパックを兼ねた「パックフォーム」が10,000〜15,000ウォンほどで人気を集めており、週1〜2回は泡立てる前にTゾーンへ薄く塗って1分置く使い方もおすすめです。洗い上がりのつっぱり感がないため、次の化粧水もスッと浸透します。朝晩どちらの洗顔にも使いやすく、旅行中の肌治安を守ってくれます。洗い上がりのしっとり感が続きます。',
        },
        {
          heading: '3. 2泊3日・3泊4日向けのミニマル洗顔パッキング例',
          body: '短期の韓国旅行なら、100gを超える大きなジャータイプを日本から持ち歩く必要はありません。使い切りサイズのバームカプセルを宿泊数＋予備1個分、オリーブヤングや免税店の購入特典でもらえる30ml前後のミニ洗顔フォーム、そして軽量のマイクロファイバーヘアバンドの3点だけを小さなジップポーチにまとめましょう。現地で足りない分はダイソーのトラベルコーナーやコンビニでも3,000ウォン以下で買い足せるため、行きは最小限の荷物に抑えて帰りのスーツケースにコスメ用スペースをしっかり確保できます。荷物の軽量化とスキンケアの安心感を両立できる便利な方法です。余った予算をシートマスクやリップの購入に回せるのも嬉しい点です。パッキングの手間が大幅に減ります。',
        },
        {
          heading: '4. 毛穴詰まりを防ぐ「乳化」のひと手間',
          body: 'クレンジングバームを使って「小鼻がザラつく」「吹き出物ができた」と感じる原因の多くは、乳化不足による油分の洗い残しにあります。乾いた手と顔にバームを取り、円を描くように約30秒やさしく馴染ませてメイクを浮かせたあと、いきなり大量の水で流すのはNGです。指先に少量のぬるま湯（32〜35度程度）を取り、顔全体が白くサラッとしたミルク状に変わるまでさらに15秒ほどくるくる乳化させてから丁寧にすすぐと、ぬるつきを残さず毛穴の奥までスッキリ洗い上がります。生え際やあご下もすすぎ残しやすいので鏡で確認しながら流しましょう。熱いお湯は乾燥を招くため、必ずぬるま湯で流すよう意識しましょう。小鼻周りまで清潔に保てます。',
        },
        {
          heading: '5. 肌質別のバーム選びと休肌日の調整',
          body: 'しっかりフルメイクをした日やトーンアップ下地・耐水日焼け止めを塗った日は洗浄力の高い定番ピンク系バームが頼りになりますが、季節の変わり目でゆらぎやすい敏感肌やニキビができやすい方は、CICA・緑茶・無香料の米ぬか系など低刺激タイプのバームを選ぶと安心です。反対に、ノーメイクで軽い保湿クリームしか塗らなかった日は無理にダブル洗顔をする必要はありません。朝と同じ優しい弱酸性泡洗顔だけで済ませることで、乾燥したホテル客室でも必要な皮脂を落としすぎず健やかな肌を保てます。オリーブヤングではミニサイズ4種セットもあるので試しやすいです。旅先の気候や予定に合わせて無理なくケアを簡略化できます。肌への摩擦を最小限に抑えられます。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 独立胶囊与软管卸妆膏：彻底告别行李箱漏油',
          body: '传统瓶装卸妆油在飞机托运或行李挤压时极易从泵头渗漏，一旦漏进化妆包甚至会弄脏衣服。而像芭妮兰 Clean It Zero 旅行装那样的 3ml 独立小胶囊，或拧盖密封良好的软管固体卸妆膏，几乎完全没有漏液风险，还能轻松通过随身登机的 100ml 液体限制。使用时保持干手干脸，膏体接触体温后会迅速化开成顺滑油状，防水防晒霜和持久眼线都能轻松溶解且不糊眼睛。对于 3 天 2 晚的轻装首尔自由行来说，按天数分装带走既省空间又卫生，用完直接丢弃空盒，回程还能腾出更多行李箱空间装伴手礼。逛明洞时还能在门店买到 4 入迷你体验装，方便和同行伙伴分装试用或根据肤质自由挑选。遇上门店折扣时，旅行套装折合人民币仅三十多元。小巧包装放在随身洗漱袋里非常省地方。',
        },
        {
          heading: '2. 搭配温和弱酸性或植萃洁面完成二次清洁',
          body: '卸妆膏冲洗干净后，建议再配合 pH 值接近健康肌肤的弱酸性氨基酸洁面，或韩国热门的大米、艾草二合一泥膜洁面乳进行二次清洁。这样能彻底带走全天在首尔街头逛街沾染的空气粉尘、尾气与多余油脂，同时留住角质层水分，洗后清爽不假滑也不紧绷。目前 Olive Young 热卖的泥膜洁面支装通常在 12000~18000 韩元左右，遇到门店 1+1 活动时单支折合人民币仅几十元。如果当天出油较多或鼻翼黑头明显，还可以先干敷在 T 区一分钟再加水起泡洗净，一物两用非常省行李。如果担心洗后干燥，洗完脸趁皮肤微湿时立刻拍上保湿爽肤水，能把水润感稳稳锁在角质层里。温和配方连眼周都能放心使用，洗后不会有紧绷假滑感。早晚都能放心使用，洗后不拔干。',
        },
        {
          heading: '3. 短途自由行精简洗卸打包方案',
          body: '如果是 3~4 天的短途韩国游，完全没必要背着 100g 以上的正装大罐卸妆膏出门。行前只需按住宿天数带几颗独立卸妆胶囊（多备一颗以防晚归），再配上一支 30ml 左右的便携洁面中样和轻便洗脸发带，整个洗卸袋只有巴掌大小。万一中途不够用，明洞、弘大的大创或 Olive Young 随时都能花 3000~5000 韩元买到旅行装补充，若在合作门店凑满 15,000 韩元还可向店员确认退税手续，把省下的行李空间留给气垫与精华正装。',
        },
        {
          heading: '4. 决定卸妆是否致痘的关键：充分乳化 15 秒',
          body: '很多人用完卸妆膏容易长闭口或黑头变明显，往往不是产品太油，而是没有充分乳化就直接冲水导致残留。正确手法是：干手干脸轻柔按摩 30 秒溶解防晒与彩妆后，用微温的清水打湿双手，分少量多次拍到脸上打圈揉搓，直到原本透明油润的膏体完全变成均匀的乳白色牛奶状，再多揉 15 秒最后用流动温水彻底冲净。切忌使用过烫的热水洗脸，以免破坏皮脂膜让本就干燥的酒店护肤雪上加霜；发际线、鼻翼两侧和下颌边缘最容易残留膏体，冲洗时记得多检查一遍。记得别用过烫的热水冲洗，保持微温水流才能避免破坏皮脂膜，洗后皮肤才会软嫩不泛红。发际线与下巴两侧冲洗干净，就能大幅减少旅途闷痘。彻底乳化冲洗是保持毛孔通透的关键。冲洗时多留意细节部位即可。',
        },
        {
          heading: '5. 按当天妆容浓淡灵活决定是否需要双重清洁',
          body: '全妆出行或涂了高倍防水防晒的日子，适合坚持“卸妆膏 + 温和洁面”双重清洁；如果是容易泛红起痘的敏弱肌，可以优先挑选芭妮兰绿色积雪草款或无香精大米卸妆膏，减少香精与色素刺激。在 Olive Young 逛店时还能找到包含四种肤质小罐的旅行套装，方便同行的朋友一起分着用。假如当天只在酒店周边散步吃美食、完全没化妆也没有涂防水防晒，直接用温和氨基酸洁面洗一次就足够了。适当给皮肤安排“极简清洁日”，能有效缓解换季温差与酒店空调带来的干燥脱皮问题。遇到只涂防晒或素颜出门的日子，简化清洁步骤反而能让敏感肌在长途飞行后更快恢复稳定。无论三天两晚还是五天四晚行程，都能轻松应对。灵活调整清洁频率，皮肤状态更稳定。这样洗卸更省心。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 獨立膠囊與軟管卸妝膏：行李箱防漏首選',
          body: '液態卸妝油在搭機托運與氣壓變化時最怕從壓頭滲油，一不小心就會把整袋保養品弄得油膩膩。選擇 BANILA CO 旅行組這類 3ml 單次獨立膠囊，或是旋蓋密合度高的軟管式卸妝膏，就能徹底擺脫漏液困擾，隨身帶上飛機也不受 100ml 液體容積限制。使用時保持乾手乾臉輕推，膏體遇膚溫立刻融化成滑順油狀，防水防曬與抗暈眼妝都能輕鬆溶解且不熏眼，讓短途旅遊的洗卸流程變得乾淨又省心；每天用完一顆即可丟棄空盒，回程行李箱更能騰出空間裝新買的美妝戰利品。在藥妝店也能買到四入迷你體驗組，方便跟旅伴分裝試用，找到最適合自己的質地。遇上門市折扣時，整組旅行組折合台幣僅一百多元，非常適合小資族入手。小巧分裝放在隨身包裡完全不佔位。',
        },
        {
          heading: '2. 搭配溫和弱酸性或植萃洗面乳完成二次清潔',
          body: '將卸妝膏乳化沖淨後，接著使用接近肌膚酸鹼值的弱酸性胺基酸洗面乳，或近年在韓國極受歡迎的米萃、艾草二合一泥膜潔顏乳進行二次清潔。這一步能帶走整天在戶外逛街附著的細微灰塵與多餘皮脂，維持毛孔暢通卻不乾澀緊繃。韓國藥妝店常見的二合一泥膜潔顏乳單支約 12,000 至 18,000 韓元，遇上 Olive Young 特價或「1+1」活動更是划算；若當晚覺得 T 字部位較油膩，還能先薄敷一分鐘再加水搓泡洗去，兼具潔顏與溫和去角質效果，一物兩用超省行李。洗完臉趁肌膚微濕時立刻拍上保濕化妝水，更能把水分穩穩鎖在角質層，不乾澀緊繃。溫和配方連眼周都能安心清潔，沖淨後肌膚水嫩不緊繃，也不會殘留油膜感。早晚溫和清潔，肌膚維持柔嫩水感。',
        },
        {
          heading: '3. 短期旅遊輕量化洗卸打包清單',
          body: '規劃 3 至 4 天的小旅行時，真的不必把家裡厚重的正裝卸妝罐整瓶塞進行李箱。出門前只要依天數帶上幾顆獨立卸妝膠囊（多備一顆以防行程延誤）、一支 30ml 旅行小樣洗面乳與一條輕巧洗臉髮帶，整個洗卸包只有巴掌大小。若旅程中臨時想補貨，首爾街頭隨處可見的大創與 Olive Young 都有 3,000 至 5,000 韓元的旅行組可隨時入手，於合作門市單筆湊滿 15,000 韓元亦可向店員確認退稅，把珍貴的行李重量與空間全數留給正貨戰利品。',
        },
        {
          heading: '4. 防止粉刺與殘留的關鍵步驟：確實乳化',
          body: '使用卸妝膏最常見的誤區就是還沒充分乳化就直接以大量清水沖洗，結果油脂卡在毛孔裡反而引發粉刺。正確做法是先以乾手輕柔按摩 30 秒溶解防曬與彩妝，再以指腹沾取少量溫水於臉上畫圓揉搓，直到膏體完全轉為均勻的乳白色液體後持續按摩約 15 秒，最後再徹底沖淨。記得水溫維持微溫即可，過熱的水會加速流失皮脂膜，在乾冷季節更容易造成洗後雙頰泛紅；髮際線、鼻翼兩側與下巴輪廓最容易殘留卸妝膏，沖水時別忘了多留意這幾個細節部位。切記別用過熱的水沖臉，微溫水流才不會洗去過多皮脂，讓雙頰在乾冷天氣保持穩定。髮際線與下巴輪廓確實沖淨後，就能大幅降低長途旅行悶出粉刺的機率。確實乳化沖淨，毛孔才能保持暢通透亮。多留意這些細節就能減少粉刺。',
        },
        {
          heading: '5. 依膚況與妝容濃淡調整清潔強度',
          body: '有上防水底妝、氣墊或高係數防曬時，採用「卸妝膏 + 溫和潔顏乳」雙重清潔最為保險；敏弱肌與易長痘膚質則建議挑選積雪草舒緩款或無香精米萃卸妝膏，降低香料帶來的負擔。在韓國美妝店也能買到四入迷你體驗組，方便跟旅伴分裝使用或先試出最合拍的質地。相對地，若當天只是在飯店附近用餐休息、僅單擦保濕乳液而未化妝防曬，其實可以省略卸妝步驟，直接以溫和洗面乳清潔一次即可，避免過度洗去保護皮脂，讓肌膚在旅途中維持穩定水嫩。遇到只擦防曬或素顏休息的日子，適度簡化清潔步驟反而能讓敏弱肌更快恢復透亮。無論三天兩夜或五天四夜行程，都能依膚況靈活調整，維持穩定好膚質。依照當天妝容彈性調整，膚況更穩定。旅途中膚況就能維持穩定。讓這趟韓國旅行從洗臉開始就輕鬆愉快。',
        },
      ],
    },
  },
  {
    slug: 'seoul-in-flight-and-post-trip-skincare',
    publishedAt: '2026-10-18',
    updatedAt: '2026-12-03',
    sources: [INCHEON_LIQUID_SOURCE, LOTTE_DFS_BEAUTY_SOURCE],
    category: 'Travel Guide',
    readingMinutes: 4,
    title: {
      en: 'In-Flight & Post-Trip K-Beauty Routine: Beat Cabin Dryness & Jet Lag',
      ja: '機内乾燥＆時差ボケ対策！韓国旅行前後のレスキュースキンケア',
      'zh-CN': '赴韩飞行与旅后修护指南：告别机舱干燥与皮肤暗沉',
      'zh-TW': '訪韓搭機與旅後修護攻略：告別機艙乾燥與暗沉疲態',
    },
    summary: {
      en: 'Simple 3-step skincare using mist essences, lip sleeping masks, and hyaluronic toner pads to keep skin plump throughout your Korea trip.',
      ja: 'ミストエッセンス・リップマスク・トナーパッドを活用した、機内からホテルまで使える簡単3ステップケアを提案します。',
      'zh-CN': '利用喷雾精华、睡眠唇膜与玻尿酸爽肤棉片，打造从机舱到酒店的 3 步急救护肤流程。',
      'zh-TW': '運用噴霧精華、晚安唇膜與玻尿酸爽膚棉片，打造從機艙到飯店的 3 步驟急救保養流程。',
    },
    keyTakeaways: {
      en: [
        'Pack 5–6 pre-soaked hyaluronic toner pads inside a clean zip bag instead of bulky glass toner jars for effortless in-flight hydration.',
        'Always seal facial mist spritzes under an immediate layer of ceramide barrier cream so dry cabin air does not evaporate skin moisture.',
        'Apply thick honey or berry lip sleeping mask before cabin sleep and avoid wearing cotton paper sheet masks longer than 15 minutes aloft.',
        'Use calming Cica masks on Night 1 in your Seoul hotel and reserve strong AHA/retinol exfoliants strictly for post-trip recovery at home.',
      ],
      ja: [
        '機内では重いガラス化粧水ではなく、ジッパー袋に入れたヒアルロン酸トナーパッド5〜6枚で拭き取り＆潤い補給を行う。',
        'ミスト化粧水だけを吹きかけると気化熱でかえって乾燥するため、必ず少量のセラミドクリームですぐにフタをする。',
        '機内仮眠前はリップマスクを厚めに塗り、乾きやすい不織布シートマスクの長時間使用はホテル到着後に回すのが快適。',
        '到着初日の夜はCICAシートマスクで鎮静を優先し、ピーリング酸や強めのレチノールは帰宅後の肌リセットに取り入れる。',
      ],
      'zh-CN': [
        '登机无需带大瓶玻璃水，在密封袋分装 5–6 片湿润的玻尿酸爽肤棉片即可轻松应对机舱擦拭与湿敷补水。',
        '喷雾补水后务必立刻轻涂一层神经酰胺面霜锁水，防止干燥机舱空气在水分蒸发时带走皮肤原本水份。',
        '起飞小睡前厚敷睡眠唇膜防止干裂；传统棉纸面膜在低湿机舱极易反干，建议留到落地酒店洗漱后再敷。',
        '首尔入住首晚以积雪草舒缓维稳为主，高浓度酸类与强效 A 醇等焕肤操作建议留到回家稳定后再进行。',
      ],
      'zh-TW': [
        '搭機時不必攜帶玻璃化妝水，於乾淨夾鏈袋分裝 5～6 片保濕玻尿酸爽膚棉片即可兼顧清潔與快速濕敷。',
        '機艙補噴保濕噴霧後一定要緊接著塗抹神經醯胺乳霜封鎖水份，避免乾燥氣流蒸發反吸肌底水潤。',
        '小睡前厚塗蜂蜜或莓果晚安唇膜預防脫皮；傳統紙質面膜在機上極易乾透，留回首爾飯店泡澡或洗顏後敷最舒服。',
        '抵達第一晚先用積雪草面膜降溫修護旅途疲憊，強效酸類或高濃度 A 醇留到返國作息恢復後再展開。',
      ],
    },
    comparisonTable: {
      heading: {
        en: '4-Phase Travel Skincare Blueprint: Pre-Flight to Post-Trip',
        ja: '渡韓前後 4フェーズ別スキンケア＆機内ルール表',
        'zh-CN': '赴韩旅行四阶段急救护肤与携物对照表',
        'zh-TW': '訪韓旅程四階段急救保養與攜帶對照表',
      },
      columns: {
        en: ['Travel Phase', 'Core Skin Focus', 'Recommended Product Formats', 'Carry-On / Logistics Note'],
        ja: ['フェーズ', 'スキンケアの目的', 'おすすめアイテム形式', '持ち込み・実践ポイント'],
        'zh-CN': ['行程阶段', '核心护肤重点', '推荐产品形式', '随身携带与实操提示'],
        'zh-TW': ['旅程階段', '核心保養重點', '推薦產品形態', '隨身攜帶與實操提示'],
      },
      rows: {
        en: [
          ['Pre-Flight Prep', 'Calm barrier hydration; zero harsh acids', 'Watery serum + fragrance-free barrier cream', 'Skip strong retinol 24h before takeoff'],
          ['Mid-Flight Cabin Care', 'Prevent 20% humidity water loss', '5–6 toner pads in zip bag, <=100 mL cream & lip mask', 'All items <=100 mL inside 1 L clear pouch'],
          ['Seoul Hotel Night 1', 'Reduce travel flush & urban dust', 'Cica sheet mask or mugwort compress + ceramide', 'Hold heavy peel pads until night 3'],
          ['Post-Trip Reset', 'Clear congested SPF pores gently', 'Rice pack cleanser + collagen hydrogel mask', 'Unpack duty-free duos only at home arrival'],
        ],
        ja: [
          ['出発前夜〜搭乗前', 'バリア保湿重視・角質ケア休み', '低刺激トナー＋セラミドクリーム', '搭乗24時間前は強めのレチノールを控える'],
          ['フライト中（機内）', '湿度20%以下の蒸発乾燥ガード', 'トナーパッド5枚・80g以下クリーム・リップマスク', '100mL以下サイズで1L透明ジッパー袋へ'],
          ['ソウル到着1日目の夜', '移動ストレス＆外気ほてりの鎮静', 'CICAシートマスクまたはヨモギパック＋保湿膜', '刺激の強い角質ケアは滞在後半に回す'],
          ['帰国後リセットケア', '毛穴の皮脂・日焼け止め残りの整頓', 'お米パックフォーム＋コラーゲンゲルマスク', '免税店購入品は帰宅後に開封・管理'],
        ],
        'zh-CN': [
          ['登机出发前', '温和充盈水份、停用高刺激焕肤', '玻尿酸精华 + 无香修护屏障霜', '起飞前 24 小时暂停强酸和浓 A 醇'],
          ['长途机舱内', '对抗 20% 低湿度导致的隐形拔干', '分装爽肤棉片、80mL 霜、睡眠唇膜', '全品单件不超过 100mL 且装入 1L 透明袋'],
          ['首尔酒店首夜', '缓解温差与水土引起的暗沉泛红', '积雪草面膜或艾草湿敷 + 神经酰胺霜', '洁面力强但偏干燥的泥膜延至第 3 晚再用'],
          ['回国后收尾修护', '温和疏通多日带妆毛孔与补弹', '大米泥膜洁面 + 胶原蛋白凝胶面膜', '防拆免税袋落地拆封后核对批次日期'],
        ],
        'zh-TW': [
          ['起飛出發前', '穩定肌底水份、暫停高刺激成分', '補水精華＋無香精修護乳霜', '起飛前 24 小時避開強酸或高濃度 A 醇'],
          ['機艙高空中', '阻擋 20% 低濕空氣吸走表皮水潤', '夾鏈袋分裝棉片、80mL 霜、晚安唇膜', '全數單件低於 100mL 並放入 1L 透明袋'],
          ['首爾飯店首夜', '安撫日夜溫差與異地水質造成泛紅', '積雪草敷膜或艾草濕敷＋神經醯胺霜', '去角質產品留待行程中後段再視情況使用'],
          ['返國後收尾 reset', '溫和清空連日防曬底妝負擔與提亮', '米萃潔顏泥膜＋膠原蛋白水凝膠面膜', 'STEB 免稅袋於返抵家中後拆封清點效期'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. Step 1: Wipe & Re-Hydrate With Pre-Soaked Toner Pads',
          body: 'Pressurized airplane cabins routinely drop humidity below 20%, pulling natural moisture straight out of cheeks and tightening under-eyes even on short two-hour hops into Incheon. Rather than dedicating half your 1-liter carry-on liquid zip allowance to a heavy serum flask, seal five or six hyaluronic toner pads—such as MISSHA Super Aqua Hyalron pads—inside a clean mini zip pouch to refresh bare skin comfortably at your seat.',
        },
        {
          heading: '2. Step 2: Mist Gently & Lock Moisture Under Barrier Cream',
          body: 'Spritzing facial mist repeatedly without moisturizing sealants cools cheeks temporarily yet speeds evaporative dryness once cabin vents blow over damp skin. After swiping cleanly with a toner pad or spritzing calming Artemisia mist, immediately press a pea-sized coat of ceramide cream—like AESTURA’s 80 mL cabin-friendly tube—over dry zones so moisture stays locked comfortably beneath a breathable lipid shield.',
        },
        {
          heading: '3. Step 3: Lip Sleeping Mask & Night-1 Hotel Recovery',
          body: 'Because lips possess virtually no protective oil glands, chapping strikes fastest at cruising altitude before arrival tints can even come out of your makeup case. Smooth a thick glaze of honey or berry lip sleeping mask across lips before putting on sleep shades. After checking into your Seoul hotel, wind down with ten cool minutes under an alcohol-free Cica or panthenol mask to calm post-transit redness.',
        },
        {
          heading: '4. Why Traditional Cotton Sheet Masks Mid-Flight Often Backfire',
          body: 'While lounging with a wet cotton sheet mask looks photogenic above the clouds, dry air circulation evaporates sheet serum nearly twice as quickly as an enclosed bathroom—causing paper fibers to turn tacky and draw hydration back out of your stratum corneum. Stick to low-evaporation toner pads and rich gel-cream layers in flight, saving multi-essence sheet masks for your post-shower hotel routine.',
        },
        {
          heading: '5. Morning Cafe Reset: Clearing Under-Eye Puffiness Quickly',
          body: 'Late airport arrivals and sodium-rich evening meals frequently show up as dull morning cheekbones on Day 1 in Myeongdong or Seongsu. Rinse your face gently with cool tap water, stick two chilled hyaluronic toner pads across upper cheeks for three minutes while brewing tea, press leftover essence onto your neck, and follow immediately with a hydrating chemical SPF that layers smoothly under cushion base.',
        },
        {
          heading: '6. Post-Trip Home Reset Without Triggering Irritation',
          body: 'Returning home into dry climate shifts or jet-lagged sleep schedules calls for gradual recovery rather than harsh scrubbing on Day 1 back. Unpack your Seoul beauty purchases calmly, use a single 60-second rice pack cleanse to clear residual travel sunscreen, apply an overnight collagen hydrogel mask to rebound luminosity, and introduce new active ampoules one at a time across separate evenings.',
        },
        {
          heading: '7. Quick Return-Flight Liquid Packing Reminder Before Checkout',
          body: 'On your final night in Seoul, empty leftover single-use toner pads cleanly before packing return bags so wet pouches do not dampen clothes, move street-shop essences exceeding 100 mL inside cushioned checked bags prior to Incheon bag drop, and keep all duty-free liquids purchased airside strictly sealed inside intact STEB security bags until clearing your final home airport arrival.',
        },
      ],
      ja: [
        {
          heading: '1. ステップ1：ヒアルロン酸トナーパッドで拭き取り＆即席水分チャージ',
          body: '飛行機の機内湿度は20%以下まで下がることがあり、数時間のフライトでも肌表面の水分が奪われてごわつきやすくなります。重いガラス瓶の化粧水を持ち込む代わりに、ミシャのスーパーアクアなど低分子ヒアルロン酸たっぷりのトナーパッドを5〜6枚ジッパー袋に入れて機内へ持ち込みましょう。離陸後に座席でエンボス面を使って皮脂や汚れをやさしく拭き取り、裏面のツルツルした面で乾燥しやすい頬に2分ほど乗せるだけで、手洗い場へ立たなくても水分補給と角質ケアが同時に完了します。現地に着いたらオリーブヤングで大容量詰め替え用を買うのもおすすめです。ジッパー袋に日付を書いておくと帰国便の分も管理しやすいです。手荷物制限にも収まり安心です。機内でも手軽に使えます。',
        },
        {
          heading: '2. ステップ2：鎮静ミスト＋セラミドクリームで徹底保護',
          body: 'トナーパッドで肌を整えた後は、細かい霧が出るヨモギ配合などの鎮静ミストエッセンスを顔全体にひと吹きし、乾ききる前にすぐ少量のセラミドクリームでフタをしましょう。機内ではミストだけを何度も吹きかけるとかえって気化熱で水分が奪われやすいため、必ず油分を含んだクリームやバームで密封するのが鉄則です。機内持ち込み用の透明ジッパー袋には100ml以下のミニボトルや15〜20mlのサンプルチューブを入れておくと、保安検査もスムーズに通過できます。香りが控えめな処方を選べば、狭い機内で周囲の乗客を気にせず使いやすいです。機内では保湿を重視し、美白や角質ケアは到着後に回すのが安全です。乾燥による赤みをしっかり防げます。保湿と密封の併用が鍵です。',
        },
        {
          heading: '3. ステップ3：リップマスクと到着後のホテルCICAケア',
          body: '皮脂腺がない唇は機内で最も荒れやすく、到着後すぐにリップティントを塗ると縦ジワが目立ってしまうことがあります。アイマスクを着けて仮眠する前に、ハチミツやベリー系のリップスリーピングマスクを少し厚めに塗っておくのが効果的です。そして仁川や金浦からソウルのホテルへチェックインした初日の夜は、移動疲れや外気による刺激を落ち着かせるため、まずCICAやパンテノール配合のシートマスクで10分ほどクールダウンさせると翌朝からベストコンディションで観光を楽しめます。余ったエッセンスは首元やデコルテにも馴染ませましょう。韓国のドラッグストアでは1枚単位で買えるマスクも豊富に揃います。1枚数百円から試せるのも魅力です。旅先の疲れを癒やしてくれます。',
        },
        {
          heading: '4. 機内で普通のシートマスクを長時間貼らないほうが良い理由',
          body: '機内でシートマスクを貼ってリラックスする光景を見かけますが、極度に乾燥した空調が循環するキャビン内では、不織布シートの水分が地上のお風呂上がりに比べて倍近いスピードで蒸発します。乾燥したシートを15分以上貼り続けると、逆に肌の内側の水分まで吸い取られてつっぱり感が増す原因になりがちです。機内では3〜5分で完結するトナーパッド＋クリーム密封のシンプルケアに留め、たっぷりの美容液を含んだシートマスクはホテル到着後のシャワー上がりに使うのが最も効率的です。保湿効果と衛生面の両方で安心できます。ホテルの部屋が乾燥する場合は濡れタオルを掛けて湿度を保ちましょう。翌朝の化粧ノリが大きく変わります。帰宅後のケアにも役立ちます。',
        },
        {
          heading: '5. 到着翌朝のむくみ＆ツヤ肌リセット習慣',
          body: 'ソウル滞在1日目の朝は、冷水で軽く洗顔したあと冷蔵庫や窓際で少し冷やしておいた保湿トナーパッドを両頬に3分ほど乗せてクーリングしてから、みずみずしい日焼け止めを塗りましょう。移動疲れによる顔のむくみや乾燥ぐすみがすっきり引き締まり、カフェ巡りや景福宮での写真撮影でも透明感のあるツヤ肌に仕上がります。さらに日中は携帯用リップバームとミニミストをバッグに忍ばせておけば、風の強い地下鉄の乗り換えや暖房の効いた百貨店でも一日中うるおいをキープでき、夜まで崩れにくいベースメイクを保てます。日中のこまめな保湿が旅の後半の肌コンディションを左右します。保湿ケアで旅の疲れを顔に出しません。一日中ツヤ肌をキープできます。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 第一步：玻尿酸爽肤棉片快速擦拭补水',
          body: '万米高空的机舱湿度常常低于 20%，哪怕只飞两三个小时到首尔，也容易让两颊紧绷起皮、下机后卡粉。出发前完全没必要把大瓶玻璃瓶化妆水塞进随身包，只需用干净小自封袋分装 5~6 片浸满精华的玻尿酸爽肤棉片（例如谜尚 Super Aqua 系列），即可轻松通过安检。起飞稳定后在座位上先用凹凸面轻轻擦去出油与浮尘，再翻到平滑面湿敷两颊两分钟，不用起身去洗手间就能完成二次清洁与即时补水，方便又卫生。抵达首尔后还可以顺便在 Olive Young 或免税店直接补货大罐正装带回家继续用。回程航班前也可以把剩下的几片棉片留到机上用，往返全程都不怕干风吹出起皮或卡粉问题。体积小巧不占随身包空间，过安检时也完全不用担心超量。往返航班都能轻松维持稳定肤况。',
        },
        {
          heading: '2. 第二步：舒缓精华喷雾叠加神经酰胺面霜锁水',
          body: '用爽肤棉片软化角质后，先喷一层水雾细腻的艾草或积雪草舒缓精华喷雾，趁脸部还微湿时立刻取黄豆大小的神经酰胺修护霜按压锁水。切记千万不要在飞机上只反复喷保湿喷雾却不涂面霜，否则干燥循环风会迅速带走表面水分，导致越喷越干。建议提前在韩国免税店或药妆店买好 100ml 以下的便携喷雾和 15ml 旅行装面霜，放进随身透明封口袋里，哪怕转机或长途飞行也能随时维持水润屏障。选择无浓烈香精的舒缓配方，在密闭机舱内涂抹也不会打扰到邻座乘客。如果平时皮肤容易泛红，尽量把美白或刷酸类精华留到回国后再用，飞行期间专注基础保湿与修护最稳妥。在密闭干燥的高空环境中，多一层神经酰胺锁水能有效防止两颊起皮。机舱补水重在锁水，选对乳霜很关键。',
        },
        {
          heading: '3. 第三步：厚涂睡眠唇膜与落地酒店的急救面膜',
          body: '双唇没有皮脂腺最容易在机舱里干裂起皮，如果下飞机直接涂哑光唇釉很容易卡出明显唇纹。建议戴眼罩小睡前厚涂一层蜂蜜或浆果味睡眠唇膜，醒来用纸巾轻抿就能拥有软嫩唇况。抵达首尔入住酒店当晚，经过奔波与户外温差刺激，洗完澡后建议花十分钟敷一片含积雪草苷或泛醇的舒缓面膜，给肌肤做一次温和降温退红，第二天出门逛圣水洞或涂气垫底妆都会服帖许多。袋里多余的精华液也别浪费，顺手涂在脖颈和手背上一起修护。在首尔街头的 Olive Young 就能单买一片装积雪草面膜，不用一次买整盒，晚上回酒店想敷几片都很灵活。单片价格多在两三千韩元左右，晚上回酒店敷一片就能快速褪红补水。十分钟就能舒缓长途飞行带来的紧绷感。十分钟就能让肌肤恢复水润。',
        },
        {
          heading: '4. 为什么不建议在干燥机舱里敷传统纸质面膜',
          body: '虽然在飞机上敷片装面膜看起来很有仪式感，但机舱内持续循环的干燥空调会让无纺布面膜的水分蒸发速度比平时快上一倍。一旦面膜纸边缘变干却还继续敷超过 10~15 分钟，纸膜反而会倒吸皮肤内部原本的水分，摘下来后脸颊反而更紧绷发凉。此外，机舱内空气流通有限且手部不易彻底清洁，长时间敷贴也容易闷出不适。相比之下，高空护肤更推荐“湿润棉片局部敷 3 分钟 + 乳霜封层”的高效组合，把精华丰沛的片装面膜留到酒店浴室里再慢慢享受，效果会好得多。如果酒店房间暖气开得很足，睡前在床头放一杯清水或挂一条湿毛巾增加湿度，配合面霜锁水效果会更好。把片状面膜留到洗完热水澡后使用，毛孔张开时吸收效率高出许多。把片装面膜留到酒店浴室敷最划算。洗完澡后敷面膜最有效。',
        },
        {
          heading: '5. 落地次日晨间消肿与妆前焕亮小技巧',
          body: '到达韩国第一天早上起床，如果因为时差、熬夜吃炸鸡或飞行水肿觉得脸部略显暗沉浮肿，可以先用凉水轻泼洗脸，再把两片提前放在凉爽处的保湿棉片贴在颧骨与眼下 3 分钟快速降温消肿。接着薄涂一层水润型 SPF50+ 防晒与轻薄水光气垫，出门去汉南洞喝咖啡或穿韩服拍照时气色立刻在线。白天随身包里再备好一支润唇膏和迷你舒缓喷雾，就能轻松应对地铁站冷风与商场暖气，让整天的底妆持久水润不斑驳。随身包里常备保湿润唇膏和迷你舒缓喷雾，无论逛景福宫还是坐地铁换乘，都能随时稳住全天好气色。白天再搭配清爽型 SPF50+ 防晒与气垫，即使早起逛景点也能拍出透亮好气色。简单三步就能让底妆全天水润不暗沉。让旅途每天都神采奕奕。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 第一步：玻尿酸爽膚棉片快速擦拭補水',
          body: '高空機艙內的濕度經常低於 20%，即使只是兩三個小時的飛韓航程，也容易讓雙頰乾燥緊繃、影響下機後妝容服貼度。搭機前不必攜帶沉重的大瓶化妝水，只要用乾淨夾鏈袋分裝五到六片浸滿精華的玻尿酸爽膚棉片（如 MISSHA Super Aqua 系列），就能輕鬆通過隨身行李安檢。在座位上先以壓紋面輕輕擦去多餘油光，再以平滑面濕敷雙頰兩分鐘，不需離開座位就能快速補水並維持角質柔嫩。抵達首爾後若喜歡這組棉片，也能直接在藥妝店購買大容量補充包帶回台灣。回程搭機前也別忘了預留幾片棉片在隨身包裡，來回航程都能輕鬆維持水潤服貼的膚況。體積輕巧完全不佔隨身包空間，通過機場安檢時也不用擔心液體容量超標。來回航班都能維持水嫩服貼的好膚況。',
        },
        {
          heading: '2. 第二步：舒緩精華噴霧搭配神經醯胺乳霜鎖水',
          body: '棉片擦拭後可輕噴一層水霧細緻的艾草或積雪草舒緩噴霧，並在肌膚仍微濕時立刻塗抹約一顆豌豆大小的神經醯胺修護乳霜。千萬別在飛機上只一直噴水卻不擦乳霜鎖水，否則乾燥的機艙循環空氣會加速帶走肌膚原有水分，讓臉部越噴越乾。平時可將 100ml 以下的迷你噴霧與 15ml 旅行小樣乳霜收進隨身透明夾鏈袋，無論長途飛行或候機轉乘都能即時穩住皮脂膜；挑選氣味清淡、低敏的舒緩配方，在機艙內補擦時也較不會打擾到鄰座旅客。飛行期間建議先暫停高濃度酸類或美白精華，專注在溫和補水與神經醯胺修護最為保險。在乾燥密閉的高空機艙內，多一層神經醯胺鎖水能有效預防雙頰乾裂起皮。高空保養重在鎖水，選對神經醯胺乳霜最關鍵。選對修護乳霜就能穩住保濕。',
        },
        {
          heading: '3. 第三步：厚敷晚安唇膜與抵達飯店後的舒緩急救',
          body: '嘴唇缺乏皮脂腺保護，在機上最容易乾裂起皮，若下機後直接擦霧面唇彩很容易顯露唇紋。建議戴上眼罩小睡前厚敷一層蜂蜜或莓果晚安唇膜，醒來後雙唇依然柔嫩不卡紋。抵達首爾入住飯店首晚，經歷機場移動與街頭溫差後，洗完澡不妨花十分鐘敷上一片含有積雪草或維他命原 B5 的舒緩面膜，安撫旅途疲態與微泛紅，隔天早上上氣墊底妝自然更顯服貼透亮。包裝袋裡剩餘的精華液也可以順手塗抹在頸部與手背，一起舒緩乾燥。在首爾藥妝店就能單片購買積雪草面膜，單片約兩三千韓元即可快速褪紅補水，不用一次扛整盒回房間，行程彈性又省荷包。在仁川或金浦機場內的藥妝專櫃也能順手補貨，價格透明且可累積滿額退稅，讓整個首爾行程從第一晚就維持穩定水潤。即使搭紅眼班機抵達，隔天早上依然能迅速恢復透亮水潤的膚況。',
        },
        {
          heading: '4. 為何搭機時不建議敷傳統紙面膜太久',
          body: '雖然在飛機上敷片狀面膜看似很放鬆，但在高空極度乾燥的空調循環下，傳統無紡布面膜的水分蒸發速度比在平地浴室裡快上許多。只要面膜邊緣開始變乾卻仍持續敷著，反而會反吸皮膚原本的水分，拿下來後雙頰更容易覺得緊繃乾澀。加上機上不方便徹底清潔雙手，敷太久反而容易造成肌膚負擔。因此機上保養建議簡化為 3 至 5 分鐘的「保濕棉片濕敷 + 乳霜鎖水」，把滿滿精華的片狀面膜留到飯店洗完澡後再敷，角質軟化時吸收效率高出許多；若飯店暖氣較強，睡前可在床邊掛一條微濕毛巾提升室內濕度，隔天起床膚觸更水嫩細緻，也能大幅減少早上上妝卡粉的困擾。相比在乾燥機艙內硬敷十五分鐘，把片狀面膜留到洗完熱水澡後的濕潤浴室裡使用，不僅更服貼，隔天底妝也會明顯更持久。',
        },
        {
          heading: '5. 抵達首爾隔天早晨的快速消腫上妝法',
          body: '落地後隔天早上如果因前晚吃宵夜或飛行循環而覺得臉龐微腫暗沉，可先以冷水輕潑臉部喚醒肌膚，再將兩片放在涼爽處的玻尿酸棉片濕敷於雙頰與顴骨約三分鐘鎮靜消腫。隨後擦上水感 SPF50+ 防曬與輕薄水光氣墊，去聖水洞逛街或景福宮拍照時就能呈現自然好氣色。白天隨身再帶一支保濕護唇膏與小瓶噴霧，便能輕鬆應對首爾乾燥的地鐵風與室內暖氣，就算早起趕行程或搭地鐵換乘，也能隨時補水維持好氣色，讓底妝到晚上依然水潤服貼不卡粉，整趟首爾旅程都能拍出透亮上鏡的旅遊美照，從容應對室內外溫差變化。隨身包裡若再多備一小盒補妝吸油紙，午後先輕壓油光再噴保濕噴霧，就能從早到晚維持剛完妝般的韓系透亮水光肌。讓整天行程都輕鬆自在。',
        },
      ],
    },
  },
  {
    slug: 'kbeauty-eye-cream-and-neck-care-picks',
    publishedAt: '2026-10-16',
    updatedAt: '2026-12-03',
    sources: [LOTTE_DFS_BEAUTY_SOURCE, MISSHA_SKINCARE_SOURCE],
    category: 'Product Review',
    readingMinutes: 4,
    title: {
      en: 'Korean Eye Creams Worth Packing: Collagen vs. EGF Repair Formulas',
      ja: '韓国免税店で人気のアイクリーム比較：コラーゲン vs EGFリペア',
      'zh-CN': '韩国热门眼霜选购指南：胶原蛋白 vs EGF 修护眼霜对比',
      'zh-TW': '韓國熱銷眼霜選購指南：膠原蛋白 vs EGF 修護眼霜比較',
    },
    summary: {
      en: 'A closer look at top-ranked Korean eye creams from PRRETI and MISSHA Primestem100—what makes them popular among repeat buyers.',
      ja: 'ロッテ免税店で人気のプレティやミシャのアイクリームの特徴と、乾燥小じわ・ハリ不足への選び方を紹介します。',
      'zh-CN': '聚焦乐天免税店热卖的 PRRETI 眼霜与谜尚 Primestem100 眼霜，解析不同年龄层的眼周护理选择。',
      'zh-TW': '聚焦樂天免稅店熱賣的 PRRETI 眼霜與 MISSHA Primestem100 眼霜，解析不同需求的眼周保養選擇。',
    },
    keyTakeaways: {
      en: [
        'Use lightweight gel-cream formulas such as PRRETI Biome Collagen (30 mL) in the morning so concealer settles smoothly without creasing.',
        'Save concentrated EGF and stem-cell creams like MISSHA Primestem100 for bedtime orbital-bone massage and dry smile lines.',
        'Apply strictly a rice-grain portion per eye along the bony orbital rim—never up against lash roots—to prevent milia bumps.',
        'Take advantage of generous Korean 30–50 mL squeeze tubes for full face-and-neck anti-aging care while packing just one tube.',
      ],
      ja: [
        '朝のメイク前は軽やかなジェル設計のPRRETI（30mL）を使い、目元のコンシーラー崩れや乾燥小じわを防ぐ。',
        '濃厚なEGF・プライムステム100系アイクリームは夜専用にし、眼窩骨やほうれい線を引き上げるように使う。',
        '白いポツポツ（稗粒腫）を防ぐため、使用量は片目米粒大を守りまつ毛の際ギリギリは避けて優しく叩き込む。',
        '30〜50mLの大容量韓国アイクリームなら1本で首の横ジワや口元までケアでき、旅行中の荷物削減に最適。',
      ],
      'zh-CN': [
        '晨间妆前优先擦清爽凝胶型胶原眼霜（如 PRRETI 30mL），等待 2 分钟吸收再上遮瑕最不易卡纹晕妆。',
        '丰润的 EGF 与 MISSHA Primestem100 抗老眼霜留到睡前沿着眼眶骨与法令纹轻柔点涂按摩。',
        '每只眼睛只需米粒大小即可，涂抹时避开睫毛根部边缘以防止油脂过重闷出脂肪粒。',
        '韩系 30–50mL 大容量软管眼霜普遍支持眼颈全脸兼顾，出国只需带一支就能包办眼霜与颈霜。',
      ],
      'zh-TW': [
        '早晨上妝前先薄拍清爽凝膠型 PRRETI 膠原眼霜（30mL），等兩分鐘吸收再補遮瑕可顯著減少眼下卡紋。',
        '濃潤滋養的 EGF 與 MISSHA Primestem100 緊緻眼霜留至睡前使用，順帶照顧乾燥法令紋與頸部橫紋。',
        '雙眼每次僅取米粒大小並輕點於眼眶骨外緣，避開睫毛根部邊界即可大幅降低悶出脂肪粒機率。',
        '韓系 30～50mL 大容量眼頸兼用軟管性價比極高，旅遊一管抵兩瓶，兼顧免稅組合折扣更超值。',
      ],
    },
    comparisonTable: {
      heading: {
        en: 'Korean Eye & Neck Care Creams Compared by Texture & Age Tier',
        ja: '韓国アイクリーム・ネックケア テクスチャー＆価格帯比較表',
        'zh-CN': '韩系热门眼霜与眼颈双用霜肤感对比表',
        'zh-TW': '韓系熱銷眼霜與眼頸雙用霜質地比較表',
      },
      columns: {
        en: ['Product Tier', 'Core Actives', 'Texture & Milia Risk', 'Best Channel & Time of Day'],
        ja: ['製品タイプ', '主な美容成分', '質感・稗粒腫リスク', 'おすすめ時間帯・購入先'],
        'zh-CN': ['产品档位', '核心活性成分', '质地与脂肪粒风险', '推荐早晚时段与渠道'],
        'zh-TW': ['產品定位', '核心有效成分', '質地與脂肪粒風險', '建議早晚時段與通路'],
      },
      rows: {
        en: [
          ['PRRETI Biome Collagen (30 mL)', 'Probiotic biome + marine collagen', 'Light gel-cream; very low milia risk', 'Morning under concealer; Lotte Duty Free'],
          ['PRRETI EGF+ Repair Cream (20 mL)', 'Synthetic EGF + peptide complex', 'Balanced moisture lotion; low risk', 'Night recovery & travel pouches; DFS multi-packs'],
          ['MISSHA Primestem100 Eye (30–50 mL)', 'Angelica stem extract + ceramides', 'Rich elastic balm; moderate if over-applied', 'PM orbital & neck massage / elder gifts; MISSHA'],
        ],
        ja: [
          ['PRRETI バイオームコラーゲン（30mL）', 'バイオーム・低分子コラーゲン', 'みずみずしいジェル・極低リスク', '朝のメイク前用／ロッテ免税店まとめ買い'],
          ['PRRETI EGF+ リペア（20mL）', 'EGF・複合ペプチド', '程よいしっとり乳液感・低リスク', '夜のポイントケア／免税店セット'],
          ['MISSHA プライムステム100（30〜50mL）', 'アンジェリカ幹細胞由来・セラミド', '濃厚密着クリーム（米粒量推奨）', '夜の目元＆首ケア・母へのギフト／MISSHA路面店'],
        ],
        'zh-CN': [
          ['PRRETI 益生菌胶原眼霜 (30mL)', '乳酸菌发酵精粹 + 海洋胶原蛋白', '轻透凝霜，极低脂肪粒风险', '晨间遮瑕打底 / 乐天免税店双支或多支组'],
          ['PRRETI EGF+ 修护眼霜 (20mL)', 'EGF 修护因子 + 多重胜肽', '柔润乳霜质地，吸收快不油腻', '夜间眼周初老与旅行便携 / 免税店组合'],
          ['MISSHA Primestem100 眼霜', '植物干细胞精华 + 神经酰胺', '浓润高弹霜体（严格控制用量）', '睡前全脸抗老兼颈纹 / MISSHA 专卖店送长辈'],
        ],
        'zh-TW': [
          ['PRRETI 益生菌膠原眼霜 (30mL)', '益生菌發酵液＋海洋膠原蛋白', '清爽水凝霜，極不易悶出脂肪粒', '早晨遮瑕前打底／樂天免稅店多入組'],
          ['PRRETI EGF+ 修護眼霜 (20mL)', 'EGF 修護因子＋複合胜肽', '滑順細緻乳霜，潤而不膩', '夜間眼尾細紋與隨身攜帶／免稅店優惠'],
          ['MISSHA Primestem100 眼霜', '植物幹細胞萃取＋神經醯胺', '豐潤彈力膏體（取米粒量即可）', '睡前眼周與頸部拉提・長輩禮盒／MISSHA 門市'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. Lightweight Biome Collagen for Early Prevention',
          body: 'Korean eye creams led by PRRETI Biome Collagen (featured frequently in weekly Lotte Duty Free rankings) rely on fast-absorbing gel-cream emulsions that cool puffy skin within seconds without feeling greasy underneath cushion foundation. Generous 30 mL tubes priced affordably enough to sweep down horizontal neck lines make them an effortless daily staple for travelers in their twenties and thirties.',
        },
        {
          heading: '2. EGF & Stem-Cell Lifting Formulas for Richer Night Care',
          body: 'When deeper fine lines, crepey dry corners, or prestige parent gifting sit at the top of your list, look toward peptide-dense creams such as PRRETI EGF+ Repair (20 mL) and MISSHA Time Revolution Primestem100 Eye Cream. Blending growth-factor peptides with rich barrier ceramides softens dry creases overnight along orbital bones, laugh lines, and dry cold cheeks.',
        },
        {
          heading: '3. Smart Application Habits That Prevent Milia Bumps',
          body: 'Smearing heavy scoops straight under lower lashes is the fastest trigger for tiny white milia bumps and smudged mascara. Measure strictly a single rice-grain dab per eye, pat gently along the firm bony orbital ridge using your softest ring finger rather than dragging delicate eyelid tissue, and store tubes upright outside steamy hotel showers.',
        },
        {
          heading: '4. Why Oversized Korean Eye Creams Double as Full-Face Neck Care',
          body: 'Whereas Western luxury counters routinely charge steep prices for tiny 15 mL eye jars, Korea popularized full-face and neck-compatible 30 mL to 50 mL squeeze tubes. Packing one tube covers delicate eye hollows, dry marionette lines around the mouth, and horizontal smartphone neck creases cleanly without carrying three bulky jars.',
        },
        {
          heading: '5. AM Concealer Prep vs. PM Barrier Seal Split',
          body: 'Does concealer cake under your eyes halfway through cold walks around Bukchon or Hongdae? Swap heavy overnight eye balms out of your daytime bag and tap a water-light film of Biome Collagen eye gel two minutes before concealer application instead. Reserve occlusive EGF and Primestem100 formulas strictly for bedtime massage.',
        },
        {
          heading: '6. Duty-Free Bundles, Airport Rules & Parent Gifting Tips',
          body: 'Wait to verify whether a travel-friendly 20 mL or 30 mL tube counts cleanly toward your 1-liter carry-on zip bag—both fit effortlessly below international 100 mL cabin thresholds. Multi-buy duty-free deals (such as PRRETI 2+ markdowns) drive per-tube prices down substantially for sharing, while boxed MISSHA Primestem100 sets qualify cleanly for 15,000+ KRW immediate road-shop refunds.',
        },
        {
          heading: '7. Date Stamps & Storage Checkpoints on Gifted Eye Creams',
          body: 'Because peptide and EGF actives lose potency faster than basic mineral ointments when stored warm, inspect crimped tube seams carefully for expiration stamps ending in 까지 rather than 제조 manufacturing dates before wrapping gifts. Choose rear-shelf boxes with at least twelve to eighteen months of remaining life so family members enjoy peak elasticity.',
        },
      ],
      ja: [
        {
          heading: '1. 20〜30代の初期ケア＆大容量コスパ派にはコラーゲン系',
          body: 'ロッテ免税店やオリーブヤングでも人気のPRRETI（プレティ）バイオームコラーゲンアイクリームなどは、みずみずしく伸びてべたつかないジェルクリーム設計が大きな魅力です。薄い目元の皮膚にも数秒でスッと馴染むため、油分過多による白いポツポツができにくいのが特徴。しかも30〜50mlとたっぷり入ったチューブが多く、1本10,000〜20,000ウォン前後で買えるため、目元だけでなく乾燥しやすい首元や眉間、額まで惜しみなく使えるコスパの良さでリピーターが続出しています。朝のスキンケアに取り入れても重くならず、年間を通して使いやすい一本です。初めて韓国アイクリームを買う方の入門用としても失敗が少ないです。毎日のケアに無理なく組み込めます。',
        },
        {
          heading: '2. 集中ハリケア・ギフトにはEGF＆高濃縮リペア処方',
          body: '年齢サインや深い乾燥小じわが気になる方や、お母様・ご家族へのきちんとしたお土産には、ミシャの「プライムステム100」やEGF（上皮成長因子）・植物幹細胞エキスを配合した高濃縮アイクリームがおすすめです。こっくりとした濃密なクリームと植物オイルの保護膜が夜の間にじっくり浸透し、翌朝の目元にふっくらとした弾力とツヤを与えます。免税店のオンライン予約や2本セット企画を活用すると定価より3〜4割ほど安く購入でき、箱入りで高級感もあるためギフト映えも抜群です。帰国時の機内持ち込みにも収まるサイズ感で配りやすさも魅力です。オンライン免税店のクーポンを併用するとさらに手頃に購入できます。大切な方への贈り物にもぴったりです。ギフトにも喜ばれる定番品です。',
        },
        {
          heading: '3. 稗粒腫（ひりゅうしゅ）を防ぎ効果を上げる塗り方のコツ',
          body: 'アイクリームは「たくさん塗るほど効く」わけではなく、塗りすぎると目の周りに稗粒腫（白い脂肪の塊）ができたり、メイクがヨレたりする原因になります。1回の使用量は片目につき米粒1個分を目安にし、まつ毛の際ギリギリは避けて目の下の骨（眼窩骨）に沿って薬指でトントンと優しく叩き込むように馴染ませましょう。また、使用後はキャップをしっかり閉め、湿気や湯気の多い浴室ではなく涼しいドレッサーなどに立てて保管すると、繊細なペプチドやEGF成分の鮮度を最後まで保てます。チューブの先端を清潔に保つことも長持ちの秘訣です。指に力を入れすぎず、肌をこすらないことがシワ予防の基本です。最後の一滴まで衛生的に使い切れます。毎日の丁寧なケアが差をつけます。',
        },
        {
          heading: '4. 韓国流「全顔＆首元兼用アイクリーム」が人気の理由',
          body: '欧米の百貨店ブランドが15ml入りの高価なジャータイプを中心にする一方、韓国では30〜50mlの大容量チューブを「目元・ほうれい線・首シワ」に兼用するスタイルが定番化しています。首の横ジワや口元の乾燥は年齢感が出やすい部分ですが、大容量の韓国アイクリームなら1本で顔全体とネックケアまでまとめてカバー可能。旅行中も化粧水＋アイクリーム1本に荷物を減らせるうえ、2〜3本入りのセットを買って友達や家族とシェアするお土産としても大変喜ばれます。15,000ウォン以上で免税対象になる点もまとめ買いに便利です。1本で目元・口元・首までケアできるため旅の荷物も減らせます。コスパ重視の旅行者から支持されています。一本で幅広く使えるのが魅力です。',
        },
        {
          heading: '5. 朝のコンシーラー崩れ防止と夜の集中ケアの使い分け',
          body: '日中に目の下のコンシーラーが乾燥でひび割れたりヨレたりしやすい方は、朝のスキンケアでは重たいオイルバームを避け、みずみずしいコラーゲンジェル系アイクリームを薄く馴染ませて2分ほど置いてからベースメイクに入りましょう。反対に、保湿力が高くこっくりしたEGF・濃密ペプチド系は夜の睡眠中専用にして、目尻からこめかみ、ほうれい線まで引き上げるように塗るのが理想です。朝と夜でテクスチャーを使い分けることで、メイク持ちと夜の集中リペアを両立でき、乾燥が厳しいソウルの冬でも目元のツヤを守れます。季節を問わず朝晩の役割分担を決めると効率よくケアを続けられます。乾燥小じわ対策を効率よく続けられます。目元と首元を同時に整えられます。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 轻龄抗初老与全脸涂抹首选：益生菌胶原蛋白眼霜',
          body: '在乐天免税店与韩国美妆店销量极高的 PRRETI 益生菌胶原蛋白眼霜，主打轻盈水润的凝霜质地，推开后几秒就能吸收且不易闷出脂肪粒。由于韩系眼霜普遍采用 30ml~50ml 大容量软管包装，单支价格多在 1 万至 2 万韩元区间，性价比极高，很多韩国女生会直接用它顺带涂抹颈纹、眉心和抬头纹。早晨妆前薄涂一层也不容易和遮瑕膏搓泥，非常适合 20~30 岁想要预防干纹的年轻旅客或学生党入手。作为日常第一支抗初老眼霜，一年四季使用都不会觉得厚重黏腻，回购率一直居高不下。在 Olive Young 逛店时经常能遇到附赠小样或买一送一的企划装，算下来单价非常亲民，很适合学生党与上班族。无论自用还是送闺蜜都很合适，性价比极高。',
        },
        {
          heading: '2. 熟龄肌与长辈送礼首选：EGF 与高浓缩紧致配方',
          body: '如果希望针对较明显的眼周干纹、松弛，或是准备带回国送给妈妈与长辈，建议选择谜尚 Primestem100 这类蕴含 EGF 修护因子、多重胜肽与植物精华油的浓郁型眼霜。它的膏体更为丰润绵密，夜间涂抹在眼周、法令纹和嘴角区域，能形成长效锁水膜改善熬夜或干燥导致的眼下细纹。购买时可以提前在新罗或乐天网上免税店下单两支装或三支装礼盒，经常能叠加折扣与满减，包装体面又不占行李箱重量。单支 30ml~50ml 的容量也足够长辈用上两三个月，送礼既显档次又非常实用。提前在乐天或新罗网上免税店凑单还能叠加会员积分减免，机场提货后直接放进随身袋带走即可。包装质感大方，送给长辈或亲友非常体面省心。免税店套盒常常比单买划算两三成。',
        },
        {
          heading: '3. 不长脂肪粒、不熏眼的正确涂抹手法',
          body: '眼周肌肤是全脸最薄的区域，眼霜并非涂得越厚越好；单眼只需取一颗米粒大小即可，点涂在眼眶骨上方并用力度最轻的无名指指腹轻弹拍开至吸收。涂抹时注意避开紧贴下睫毛根部的位置，以免膏体顺着眨眼进入眼睛造成熏眼或起雾，也不要大力横向拉扯皮肤。平时用完后务必拧紧管口盖子，尽量放在阴凉干燥的房间桌面而不是充满热蒸汽的洗浴间里，这样才能更好保持高活性胜肽与 EGF 成分的稳定性直到用完最后一滴。每次挤出后顺手擦净管口也能避免二次污染。涂抹时注意不要用力横向拉扯眼皮，顺着眼周轮廓轻轻点压吸收，长期坚持才不容易拉出细纹。放在阴凉抽屉里保存，能更好维持胜肽与胶原活性。每次只需少量点涂，一支能用很久。每天早晚坚持用，细纹更不易加深。',
        },
        {
          heading: '4. 韩国“眼颈全脸通用大管眼霜”的超高性价比逻辑',
          body: '区别于动辄大几百元却只有 15ml 的欧美专柜小罐眼霜，韩国品牌早在几年前就流行将优质眼霜做成 30ml~50ml 的“眼颈全脸通用管”，鼓励消费者毫不心疼地同时涂抹在眼周、法令纹与颈部横纹处。外出旅游时在洗漱包里塞上这样一支，就能同时兼顾眼霜、颈霜甚至局部抗老面霜的功能，大大减少瓶瓶罐罐的重量。买三支装回程刚好可以自留一支、送给闺蜜和长辈各一支，单笔消费满 15000 韩元还能办理退税，实用度与性价比远超普通护手霜伴手礼。对于想精简行李的旅客来说，一支大容量眼颈霜就能替代两三罐局部面霜，性价比和实用度都很高。一支多效的设计特别适合不想带太多瓶瓶罐罐的自由行游客。买来送朋友或自用都非常体面实用。一管多用，性价比非常高。',
        },
        {
          heading: '5. 晨间防遮瑕卡纹 vs 夜间滋养修护的时间分工',
          body: '如果你白天上完遮瑕膏到了下午眼下容易卡出干纹，建议早晨改用清爽凝露质地的胶原蛋白眼霜，薄薄点拍吸收后等待两分钟再上底妆和遮瑕，眼下会明显平整顺滑很多，也不易把睫毛膏晕开。而质地更浓润、油脂含量较高的 EGF 或植物干细胞修护眼霜，则建议留到晚上睡前厚涂并搭配指腹由内向外轻柔提拉，既能避免白天搓泥或晕妆，又能趁夜间黄金修护期让眼周皮肤恢复饱满弹润。早晚分开搭配使用，哪怕在首尔干冷的冬季也能稳住眼周状态。白天防卡纹、夜间重修护的分工方式，能让你在韩国干燥的气候里依然保持眼周水润有神。每天早晚各花三十秒轻拍吸收，眼周和颈部线条会显得更紧致平滑。早晚分开搭配，眼周和颈部都能顾到。这样搭配就能兼顾日间持妆与夜间修护。让眼周肌肤保持饱满年轻。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 輕齡抗初老與頸部保養高 CP 值選：膠原蛋白眼霜',
          body: '於樂天免稅店與韓國美妝店熱賣的 PRRETI 益生菌膠原蛋白眼霜，採用清爽好推的凝霜質地，塗抹後數秒即可吸收且不易造成眼周悶熱或產生小肉芽。加上多數韓系眼霜給足 30ml～50ml 大容量、單價多落在 1 萬至 2 萬韓元左右，拿來順手擦脖子橫紋與抬頭紋也完全不心疼。早晨妝前薄擦一層也不易與眼下遮瑕起屑打架，非常適合想提前預防乾燥細紋的小資族與輕熟齡旅客。作為入門抗初老眼霜，一年四季早晚使用都相當清爽無負擔，回購率一直名列前茅。逛 Olive Young 時常能遇到買一送一或加贈旅行小樣的企劃組，換算下來非常划算，小資族必收。無論買來自己日常保養或送給閨蜜分享都非常合適，CP 值極高。搭配優惠活動入手，CP 值更是滿分。',
        },
        {
          heading: '2. 熟齡肌修護與送禮首選：EGF 及高濃縮緊緻配方',
          body: '若是針對較明顯的乾燥細紋、彈力流失，或是要挑選送給媽媽與長輩的實用伴手禮，推薦選擇 MISSHA Primestem100 等高濃縮胜肽、植物幹細胞或 EGF 修護眼霜。這類配方質地更為豐潤細緻，夜間加強塗抹於眼周、法令紋與木偶紋處，能提供整晚的潤澤修護並淡化乾紋。建議行前先在樂天或新羅網路免稅店比價兩入組或禮盒組，不僅價格比現場優惠許多，外盒質感也相當大方體面；加上 30ml 至 50ml 的充足容量，送給長輩可以安心用上好幾個月，誠意十足。提前在網路免稅店領券折抵後價格更甜，回程在機場領貨就能直接拎上飛機，完全不佔託運重量。外盒包裝大方有質感，當作孝親禮送給媽媽或長輩既體面又實用。免稅店多入禮盒組常比單買優惠兩三成。',
        },
        {
          heading: '3. 避免熏眼與肉芽的正確用量與手法',
          body: '眼周肌膚極薄，擦眼霜切忌貪多塗太厚，每次單眼只需取約一粒米大小即可，點在眼眶骨輪廓處再以力道最輕的無名指指腹輕彈推開。塗抹時務必保留一點距離、避開太靠近下睫毛根部，才不會因為眨眼讓膏體跑進眼內造成熏眼或視線模糊，也應避免用力橫向拉扯肌膚。每次使用後記得蓋緊瓶蓋並擺放在陰涼乾燥處，避免長期放置於高溫潮濕的浴室內，才能確保胜肽與 EGF 成分維持最佳活性，順手擦拭管口也能保持乾淨衛生。塗抹時切記不要用力橫向拉扯眼皮，順著眼眶輕輕點壓吸收，長期下來才不會因為摩擦產生細紋。平時存放在陰涼抽屜避免日曬，更能維持胜肽與膠原成分的穩定活性。每次只需少量點拍，一條就能用上很久。每天早晚持續輕拍，細紋較不易加深。維持緊緻彈潤。',
        },
        {
          heading: '4. 韓系 30ml～50ml「全臉眼頸兼用」設計的實用優勢',
          body: '相較歐美專櫃常見 15ml 小容量高單價眼霜，韓系品牌盛行 30ml 至 50ml 的大容量軟管設計，讓大家可以豪邁地同時塗抹於眼周、法令紋與容易洩漏年齡的頸部橫紋。出國旅遊時只要帶上一條就能包辦眼霜、頸霜與局部抗老乳霜，大幅減輕化妝包負擔。趁免稅店多入組折扣或門市單筆滿 15,000 韓元退稅優惠買回家後，自留一條其餘分送親友，實用性與受歡迎程度往往比普通伴手禮更高，是許多旅韓常客必囤的清單之一。對想減輕行李重量的旅客來說，一條眼頸兼用軟管就能取代好幾罐瓶瓶罐罐，實用度非常高。一條多效的軟管設計特別適合不想帶太多瓶瓶罐罐的自由行旅客。無論自留或當伴手禮分送親友都很體面。一條多效的軟管設計特別省空間。',
        },
        {
          heading: '5. 白天妝前防卡紋與夜間深層修護的搭配節奏',
          body: '白天上妝時若常遇到眼下遮瑕卡粉、出現乾紋的困擾，建議早晨妝前先輕點一層清爽的膠原蛋白凝霜型眼霜，等候約兩分鐘完全吸收後再接續防曬與遮瑕，底妝會顯得服貼許多，也不易讓睫毛膏暈開。而滋潤度較高的 EGF 或濃密胜肽修護眼霜，則留給晚上睡前加強塗抹並輕柔由內往太陽穴提拉按壓，既不會影響白天的持妝表現，又能讓眼周在夜間好好修復彈潤。透過早晚質地分工，即使遇到乾燥暖氣房也能維持水亮雙眼。養成白天輕薄打底、夜晚深層修護的習慣，即使在首爾乾冷季節也能維持眼周平滑亮澤。每天早晚各花三十秒輕拍吸收，眼周與頸部細紋都能維持水潤平滑狀態。早晚分開搭配使用，眼周與頸部都兼顧得到。早晚質地分工，眼周與頸部都能照顧到。讓雙眼保持水潤年輕感。',
        },
      ],
    },
  },
  {
    slug: 'kbeauty-gift-etiquette-and-korean-makeup-trends',
    publishedAt: '2026-10-15',
    updatedAt: '2026-12-03',
    sources: [MISSHA_SKINCARE_SOURCE, DAISO_BEAUTY_SOURCE, KOREA_TAX_REFUND_SOURCE],
    category: 'Trend Report',
    readingMinutes: 4,
    title: {
      en: '2026 Korean Makeup Trends: Dewy Glow Cushions & Featherlight Lash Fixers',
      ja: '2026年韓国メイクトレンド：ツヤ肌グロウクッション＆束感まつ毛マスカラ',
      'zh-CN': '2026 韩系妆容流行趋势：清透水光气垫与纤细定型睫毛膏',
      'zh-TW': '2026 韓系妝容流行趨勢：清透水光氣墊與極細定型睫毛膏',
    },
    summary: {
      en: 'See why sheer glow cushions and waterproof thin-wand mascaras from MISSHA lead Korean makeup preferences this season.',
      ja: '素肌感のあるグロウクッションと極細ブラシのマスカラが選ばれる理由と、崩れにくい仕上げ方のコツを解説します。',
      'zh-CN': '解析水光轻透气垫与超细刷头防水睫毛膏成为本季热门的原因，教你打造自然韩系清透妆。',
      'zh-TW': '解析水光輕透氣墊與極細刷頭防水睫毛膏成為本季熱門的原因，教你打造自然韓系清透妝容。',
    },
    keyTakeaways: {
      en: [
        'Keep sheer Glow Cushion foundations radiant by powdering strictly the T-zone and nasal folds rather than dusting matte powder over cheekbones.',
        'Use a 2 mm micro-wand waterproof mascara and clean tweezers to shape light Seoul idol-style lash clusters cleanly without clumping.',
        'Avoid guessing foundation shades when shopping K-Beauty gifts for recipients unless you confirm their #21 or #23 match first.',
        'Confirm bonus refill cartridges inside cushion compacts at MISSHA road shops before leaving, and carry compact powders inside cabin totes.',
      ],
      ja: [
        'グロウクッションの自然なツヤを生かすため、パウダーはTゾーン・小鼻周り・目元だけに絞ってのせる。',
        '2mm極細ブラシの防水マスカラを一度塗りし、清潔なピンセットで軽く毛先をまとめると韓国風の束感まつ毛が簡単に作れる。',
        'お土産用のファンデやクッションは色外れリスクが高いため、本人に21号・23号の希望を確認できた場合以外はリップやマスカラ等を選ぶ。',
        'クッションファンデ購入時は「レフィル付き（リフィル同梱）」か会計時に確認し、割れやすいコンパクト類は機内手荷物で運ぶ。',
      ],
      'zh-CN': [
        '保留水光气垫原生光泽感的关键，在于散粉只轻定易出油的 T 区和鼻翼，留出颧骨饱满光感。',
        '用 2mm 超细防水睫毛膏从根部单刷一遍并用小镊子轻夹聚拢，即可快速画出干净透亮的韩系太阳花睫毛。',
        '给亲友买伴手礼若未能提前确认对方是 21 号还是 23 号，尽量改送细管睫毛膏、唇膜或护手霜避免色差浪费。',
        '专卖店结账时记得核对气垫外盒内是否附带正装替换芯；粉饼类易碎彩妆尽量放入随身登机包防摔。',
      ],
      'zh-TW': [
        '維持水光氣墊清透感的小技巧在於只替易出油的 T 字部位與鼻翼掃蜜粉，刻意保留顴骨自然微光澤。',
        '使用 2mm 極細防水睫毛膏打底一次並以乾淨小夾子輕收尾端，就能呈現乾淨俐落的韓系太陽花束感睫毛。',
        '替親友挑美妝禮物時除非已確認對方適用 #21 或 #23 色號，否則改送細管睫毛膏、護唇膜等無色差品項最零失誤。',
        '專賣店結帳時務必現場確認氣墊組合是否內含補充蕊；粉狀眼影盤與餅狀彩妝建議改放隨身登機行李保護防碎。',
      ],
    },
    comparisonTable: {
      heading: {
        en: '2026 Korean Makeup & Gift Etiquette Selection Matrix',
        ja: '2026年韓国メイク＆ギフト相手別 失敗しない選び方表',
        'zh-CN': '2026 韩系热门彩妆与送礼对象避雷对照表',
        'zh-TW': '2026 韓系熱門彩妝與贈禮對象避雷對照表',
      },
      columns: {
        en: ['Recipient / Goal', 'Top Safe Picks', 'Typical Seoul Budget', 'Shade & Packing Tip'],
        ja: ['相手・目的', '外さないおすすめ品', '予算の目安', '色選び・パッキング注意点'],
        'zh-CN': ['送礼对象 / 妆容诉求', '不易出错首选单品', '首尔单份参考预算', '色差风险与携物提示'],
        'zh-TW': ['贈禮對象 / 妝容需求', '低失誤首選品項', '首爾單份預算參考', '色差風險與攜帶提示'],
      },
      rows: {
        en: [
          ['Coworkers / Group Gifts', 'DAISO tools, lip balms, soothing masks', '2,000–5,000 KRW each', 'Zero shade guesswork; super lightweight'],
          ['Close Makeup Friends', 'MISSHA Ultra Thin Pen Liner & Mascara', '8,000–15,000 KRW', 'Choose dark brown/black; fits cabin 1 L bag'],
          ['Pre-Matched Base Gift', 'MISSHA Glow Cushion Light + refill', '18,000–28,000 KRW', 'Confirm #21 vs. #23; verify refill sealed inside'],
          ['Parents / Elders', 'Boxed Primestem100 or Sulwhasoo Serum', '38,000–55,000+ KRW', 'Zero shade risk; check duty-free vs. 1+1 math'],
        ],
        ja: [
          ['職場・グループ配り土産', 'ダイソー洗顔パフ、スポットパッチ、リップ', '1人 2,000〜5,000ウォン', '色選び不要で誰にでも渡しやすく軽量'],
          ['コスメ好きの友人', 'MISSHA 極細ペンライナー・薄型マスカラ', '8,000〜15,000ウォン', 'ブラック・ブラウン定番色なら外れにくく持込可'],
          ['リクエスト済みのベースギフト', 'MISSHA グロウクッションライト（レフィル付）', '18,000〜28,000ウォン', '21/23号事前確認＋レフィル同梱チェック'],
          ['母・目上の家族向け', 'プライムステム100・雪花秀導入エッセンス箱', '38,000〜55,000ウォン〜', '色悩みゼロ・空港受取なら箱潰れなし'],
        ],
        'zh-CN': [
          ['同事 / 批量伴手礼', '大创洁面海绵、痘痘贴、润唇膜', '人均 2,000–5,000 韩元', '无色号踩雷烦恼、轻量极易分装'],
          ['爱化妆的闺蜜好友', 'MISSHA 极细防水眼线笔 / 细刷睫毛膏', '8,000–15,000 韩元', '选黑或深棕最百搭，可直接放进 1L 登机袋'],
          ['明确要色号的底妆礼', 'MISSHA 轻透气垫（含替换芯礼盒）', '18,000–28,000 韩元', '先核对 21/23 号，结账确认内附替换芯'],
          ['长辈 / 重要亲友礼盒', 'Primestem100 面霜或雪花秀润燥礼盒', '38,000–55,000+ 韩元', '免试色体面大盒，免税自提防挤压盒角'],
        ],
        'zh-TW': [
          ['同事／群體感謝伴手禮', '大創潔顏海綿、隱形痘痘貼、護唇膜', '每人 2,000～5,000 韓元', '零色差風險且輕巧極好收納分送'],
          ['熱愛彩妝的閨蜜摯友', 'MISSHA 極細防水眼線筆／超細睫毛膏', '8,000～15,000 韓元', '深棕與純黑色最百搭、直接收進 1L 透明袋'],
          ['已確認色號的底妝禮物', 'MISSHA 光透輕氣墊（含補充蕊組）', '18,000～28,000 韓元', '先確認 #21 或 #23，當場檢查盒內補充蕊'],
          ['媽媽／長輩體面禮盒', 'Primestem100 乳霜或雪花秀經典禮盒', '38,000～55,000+ 韓元', '無須煩惱色號・免稅取貨盒角挺括不受損'],
        ],
      },
    },
    sections: {
      en: [
        {
          heading: '1. Glow Cushion Light: Glass-Skin Radiance Without Caking',
          body: 'Heavy matte foundations have ceded center stage across Seoul boutiques to ultra-sheer, bouncy cushions such as MISSHA Glow Cushion Light and Stay Cushion. Instead of stamping thick pigment straight onto dry cheekbones, press a clean puff into the mesh, tap off excess inside the compact lid, and blend from the center nose bridge outward so pores look softly diffused with natural hydration.',
        },
        {
          heading: '2. Ultra-Thin Waterproof Mascaras & Precision Brush Liners',
          body: 'Current Korean eye makeup emphasizes clean, open lash visibility rather than thick smoky shadows. Micro-slim 2 to 2.5 mm wands—featured prominently in MISSHA’s bestselling Ultra Powerproof Thin Mascara and Curl Up Fixer—sweep cleanly through sparse corner lashes and delicate lower roots without smearing. Pair with waterproof fine brush-tip pen liners along the tightline for subtle smudge-proof lift.',
        },
        {
          heading: '3. How Seoul Artists Shape Soft Idol-Style Lash Clusters',
          body: 'Rather than gluing stiff strip falsies before a long day out in Hongdae, Korean makeup artists curl clean dry lashes firmly from the root, apply one smooth coat of slim fixer mascara upward, and pinch three or four damp tips gently together using rounded clean tweezers before the wax dries. This creates airy, star-like separation that brightens eyes naturally in daylight selfies.',
        },
        {
          heading: '4. Targeted Setting Powder & Lip Blur Pairing for All-Day Wear',
          body: 'Preserving dewy cheek sheen without turning shiny along the forehead means ditching all-over powder puffs. Sweep invisible loose translucent powder strictly across oily T-zones, around nasal wings, and lightly over lid creases before liner—leaving upper cheekbones glowing freely. Top everything off with a blurred velvet lip tint or peptide gloss for comfortable hydration through cafe stops.',
        },
        {
          heading: '5. K-Beauty Gift Etiquette: Avoiding Shade & Sensitivity Missteps',
          body: 'Buying cosmetics for friends back home comes with polite unspoken rules: never guess someone’s cushion or BB cream number blindly unless you know whether they wear Korean #21 Light Beige or #23 Natural Beige, and skip heavy fragrances or peel-strong acids for unfamiliar skin types. Slim mascaras, neutral brown pen liners, soothing Cica patches, and honey lip masks deliver thoughtful Seoul trend appeal with zero shade mismatch.',
        },
        {
          heading: '6. Refill Box Verification, Fragile Compacts & Airport Packing',
          body: 'Before stepping away from any Myeongdong or duty-free register, check cushion cartons carefully—many Korean sets bundle a full-size refill cartridge tucked beside the mirror compact inside one sealed box. At packing time, remember dry pressed palettes and powder compacts suffer zero cabin liquid restrictions yet shatter easily inside checked luggage belts, so carry fragile compacts padded inside your cabin tote while packing sealed mascara tubes comfortably in your 1-liter zip bag.',
        },
        {
          heading: '7. Mixing Budgets Smoothly Across DAISO & MISSHA Counters',
          body: 'Combining shade-free trend items from DAISO with precision eye liners and glow cushions at MISSHA keeps gift shopping stress low and totals modest. Pair 1,000–3,000 KRW silicone brush cleaners or soothing masks cleanly with a 12,000 KRW dark brown thin mascara—and bring your physical passport to apply instant road-shop VAT deductions on 15,000+ KRW receipts.',
        },
      ],
      ja: [
        {
          heading: '1. 厚塗り感のない「グロウクッション」で作る素肌ツヤ',
          body: '現在のソウルでは、厚塗りのマット肌よりも薄付きで内側から発光するような「グロウクッション」が主流です。ミシャのグロウクッションライトなどをパフにごく少量取り、蓋の裏で余分なファンデをトントンと馴染ませてから頬の中心より外側へ薄く広げるのがコツ。毛穴や色ムラを自然にぼかしながら、小鼻周りや口角にヨレが溜まりにくく、時間が経ってもくすみにくい透明感のあるツヤ肌に仕上がります。店舗で色選びをする際は、手の甲ではなくフェイスラインに塗って首の色との差を確認すると白浮きを防げます。店舗で色を選ぶ際は自然光に近い場所で馴染みを確認すると失敗しにくいです。自然なツヤ肌で写真映えも抜群です。薄付きで自然なツヤが続きます。',
        },
        {
          heading: '2. 極細ブラシマスカラ＆ウォータープルーフライナーで繊細な目元',
          body: '今の韓国アイメイクは濃いアイシャドウを何色も重ねるより、まつ毛の繊細な束感と極細ラインで目力を引き出すスタイルがトレンドです。直径2〜2.5mmほどの極細ブラシマスカラなら、塗りにくい目頭や短いうぶ毛のような下まつ毛もダマにならず根元から美しくセパレートできます。さらに耐水性・耐皮脂性の高い筆ペンタイプのウォータープルーフライナーでまつ毛の隙間を埋め、目尻を2〜3mmだけ自然に伸ばせば、湿気や涙に強く夕方まで滲まない上品な目元を一日中キープできます。お湯落ちタイプかウォータープルーフかをパッケージで確認して選びましょう。1本1,000円台から試せる手頃さも魅力です。ドラッグストアで手軽に購入できます。自然な仕上がりで初心者にもおすすめです。',
        },
        {
          heading: '3. 崩れを防ぎながらツヤを残す部分パウダー＆リップの仕上げ術',
          body: 'グロウ系クッションのせっかくの美しいツヤを消さないためには、フェイスパウダーを顔全体にバサッと塗らないことが重要です。小さめのブラシを使い、テカリやすいTゾーン、小鼻の脇、そしてアイメイクが滲みやすい目の下と眉周りだけに少量の透明パウダーを乗せ、頬骨の高い位置のツヤはあえて残しましょう。仕上げに唇の輪郭をぼかすベルベットティントや、ぷるんとしたペプチド配合グロスを重ねれば、弘大や聖水洞のカフェにも馴染む抜け感のある韓国風デイリーメイクが完成します。お直し前にティッシュで軽く皮脂を押さえるとムラなく仕上がります。厚塗りにならず清潔感のある印象を保てます。日中のメイク直しも時短で済みます。皮脂を抑えてツヤを長持ちさせます。',
        },
        {
          heading: '4. 極細マスカラで作る自然な束感まつ毛のテクニック',
          body: '重たいつけまつ毛の代わりに、自まつ毛を活かして作る韓国アイドル風の「束感まつ毛」が幅広い世代に人気です。まずビューラーで根元からしっかりまつ毛を上げたあと、極細ウォータープルーフマスカラ（またはカールフィクサー）を根元から毛先へスッと1度塗りし、乾ききる前に清潔なピンセットや毛抜きで隣り合う毛先を3〜4本ずつ軽くつまんでまとめます。これだけでアイシャドウを淡いベージュ1色にしても瞳の縦幅がくっきり強調され、写真写りも格段にアップします。初心者でも2mm前後の極細ブラシなら下まつ毛まで綺麗に塗れます。まつ毛を傷めにくい処方を選ぶと安心です。初心者でも綺麗な束感を作れます。毎日のメイクがぐっと楽になります。',
        },
        {
          heading: '5. クッションファンデは「レフィル（リフィル）付き」を確認して購入',
          body: '韓国の路面店やオリーブヤング、免税店では、本品ケースの中に詰め替え用レフィル（리필）が1個同梱されている企画パッケージがよく販売されています。見た目の箱が同じでも単品のことがあるため、値札やパッケージ表面の「+리필（リフィル付き）」表記を必ず確認してからレジへ向かいましょう。自分に合った色番（韓国では21号が標準的な明るめ、23号が自然な肌色）が見つかったらレフィル付きセットや追加リフィルを1〜2個まとめ買いしておくと、帰国後も半年ほど同じベースメイクを続けられます。購入前に外箱底面の使用期限（까지）もあわせて確認しておくと安心です。自分用にもお土産用にもまとめ買いしやすいです。免税手続きも忘れず活用しましょう。',
        },
      ],
      'zh-CN': [
        {
          heading: '1. 轻薄服帖的水光气垫取代厚重假面底妆',
          body: '如今首尔街头更流行“妈生好皮”般的薄透水光妆效，厚重高遮瑕的哑光假面感已不再受宠。以谜尚 Glow Cushion Light 这类轻薄水光气垫为例，用粉扑轻按取粉后先在气垫内盖背面拍匀，再从苹果肌中心向外轻拍铺开，既能自然柔焦毛孔，又不会在鼻翼或法令纹卡出厚重粉痕。在明洞或圣水洞试色时，建议将粉底直接拍在下颌线靠近脖子的位置比对，避开手背试色带来的色差，才能挑出最贴合本命肤色的自然色号。上妆前搭配清爽型保湿妆前乳，即便在韩国干燥的室外逛一整天，水光质感依然透亮不暗沉，轻松拍出通透奶油肌。试色时如果门店灯光偏黄，建议走到门口自然光下再照一次镜子，确认和脖子没有明显色差再下手。自然清透的水光感在首尔阳光下拍照特别显气色，不会有假白面具感。',
        },
        {
          heading: '2. 极细刷头防水睫毛膏与精准眼线液笔',
          body: '本季韩系眼妆讲究“干净、根根分明、有呼吸感”，不再堆砌大片深色烟熏眼影。直径仅约 2~2.5 毫米的超细刷头睫毛膏能轻松照顾到眼头和下睫毛，刷出清晰纤长的太阳花效果而不容易粘连成苍蝇腿。再搭配防水抗油的极细毛笔头眼线液笔，只贴着睫毛根部填充内眼线并顺着眼型拉长 2 毫米左右，即使全天在首尔户外暴走吹风或吃热辣美食，眼尾依然干爽利落、不易晕染成熊猫眼。在 Olive Young 常见到 1 万多韩元起的买赠套装，体积小巧好塞行李，买来当伴手礼送给闺蜜也非常受欢迎，性价比远超专柜大牌。选购时可以留意包装上是否标注温水可卸或强效防水，根据自己平时的卸妆习惯和行程天气来挑更省心。开架价格亲民，即使多买两支不同色号眼线笔换着画也完全不心疼。',
        },
        {
          heading: '3. 局部定妆保留高光区的水光氛围技巧',
          body: '想让水光底妆既能撑到晚上聚餐又不显得满脸油光，定妆时千万不要全脸猛扑蜜粉。只需用小号松散眼影刷或局部散粉刷，在容易出油的额头 T 区、鼻翼两侧、眉毛及下眼睑轻轻扫一层透明定妆蜜粉，刻意保留颧骨上方与鼻梁的自然水光折光感即可。最后涂上一抹滋润型肽感唇釉或柔雾唇泥把边缘自然晕开，就能轻松拿捏从早到晚都高级耐看的韩系日常清透妆。随身包里带一块干净气垫粉扑和吸油面纸，午后先轻按吸掉多余油分再微调补妆，底妆就能一直保持刚出门时的干净服帖，完全不会越补越厚重。如果带去咖啡馆或餐厅补妆，切记先用纸巾轻按吸掉鼻翼油光再拍气垫，才不会越补越斑驳。随身带一小支保湿润唇膏随时点涂，全天妆容都会显得温柔有质感。全天保持干净清透的韩系伪素颜感。',
        },
        {
          heading: '4. 韩国化妆师都在用的“微细刷头太阳花睫毛”画法',
          body: '现在韩国女生更少贴整排厚重僵硬的假睫毛，而是讲究用原生睫毛做出空气感束状效果。第一步先用睫毛夹从根部三段式夹翘，接着用 2mm 极细防水定型睫毛膏从根部向上轻刷一遍固定弧度；趁膏体还处于半干微粘状态时，用干净的小镊子将相邻的几根睫毛尖轻轻捏合在一起，立刻就能形成自然灵动的束感。哪怕眼影只涂一层清淡的裸杏色打底，双眼也会显得非常有神且放大一圈。晚上卸妆时记得用眼唇专用卸妆液浸湿化妆棉轻敷十秒再擦拭，避免反复揉搓导致原生睫毛脱落，日常新手多练两次就能轻松掌握。哪怕是平时很少化眼妆的新手，只要用这种极细刷头少量多次轻刷，也能画出自然干净的放大眼妆。搭配温和卸妆液轻松溶解防水膏体，长期使用也不怕损伤原生睫毛。多练习两次就能轻松刷出自然太阳花睫毛。',
        },
        {
          heading: '5. 买气垫前别忘了确认盒内是否附带替换芯（리필）',
          body: '在首尔品牌专卖店、Olive Young 或免税店选购气垫时，结账前一定要留意包装盒正面有没有标注“+ 리필（含替换芯）”字样。很多韩国品牌套盒都是“一正装 + 一替换芯”，价格往往只比单买贵一点点，算下来非常划算；另外韩系常见色号中 21 号偏白皙、23 号偏自然健康，试准自己最贴合的色号后，不妨顺手多带一两盒替换芯并记得单笔满 15000 韩元办理退税，回国后半年都不用愁底妆续补。购买前还可以顺便确认盒底生产批号与保质期，无论自用囤货还是送给亲友都非常划算体面。结账前顺手确认包装底部的“까지（有效期至）”日期，遇到 1+1 组合还能和旅伴一起拼单更划算。遇到免税店多件折扣时一起带走，回国半年都能维持韩系精致妆效。',
        },
      ],
      'zh-TW': [
        {
          heading: '1. 輕薄服貼的水光氣墊打造原生透亮肌',
          body: '近期首爾街頭主流已從厚重霧面轉向「原生好皮」般的輕薄水光妝感。以 MISSHA Glow Cushion Light 為代表的新一代水光氣墊粉質極細，粉撲沾取少量後先在氣墊內蓋背面拍勻，再由臉頰中央向外輕拍推開，就能自然修飾毛孔與暗沉，待在冷氣房整天也不易卡粉斑駁。在韓國門市試色時，記得直接拍在下顎線與脖子交界處比對色號，才不會因手背膚色較深而買到過白或偏灰的粉底；妝前搭配清爽保濕精華打底，即使在首爾乾冷街頭逛一整天，水光光澤依然透亮服貼，輕鬆呈現原生好膚質。試色時若店內燈光偏黃，建議走到門口自然光下再照一次鏡子，確認跟脖子沒有色差後再結帳。自然透亮的水光妝感在首爾街頭拍照特別顯氣色，完全不會有厚重假面感。',
        },
        {
          heading: '2. 極細刷頭防水睫毛膏與抗暈眼線液筆',
          body: '本季韓系眼妝強調乾淨精緻的輪廓感，比起濃重煙燻眼影更重視睫毛的存在感。直徑約 2～2.5mm 的極細刷頭睫毛膏能精準刷到眼頭與下睫毛細節，打造根根分明的纖長效果且不易結塊；搭配防水抗汗的極細毛筆頭眼線液筆填補內眼線、於眼尾自然平拉微調弧度，從早逛街到晚上吃烤肉都不怕暈成熊貓眼。這類極細睫毛膏在韓國藥妝店多半落在 1 萬多韓元區間，遇上企劃組還會加贈迷你睫毛夾或卸妝棉，輕巧好帶又實用，也是非常受歡迎的美妝伴手禮。選購時可留意包裝是否標示溫水可卸或抗油防水，依照自己的卸妝習慣與行程天氣挑選最省心。韓系開架價格親切，就算多挑幾支不同色號的眼線液筆替換使用也不心疼。開架價格實惠，買來送禮或自用都相當適合。買來送禮或自用都很合適。',
        },
        {
          heading: '3. 局部定妝留住光澤感的持久秘訣',
          body: '想兼顧水光肌質感與全天持妝度，定妝蜜粉切記不要全臉厚拍，否則會把水光氣墊的光澤感完全蓋掉。建議改用小支鬆散刷具，僅輕掃在容易出油的 T 字部位、鼻翼兩側、眉周與下眼皮，刻意保留顴骨高點與鼻樑的自然透亮光澤。最後點綴一支水潤透亮唇釉或柔霧唇泥將邊緣暈染開來，就能輕鬆完成自然清爽又減齡的韓系日常妝容。隨身攜帶一塊替換粉撲與吸油面紙，午後先輕壓吸走多餘油光再局部補拍氣墊，就能立刻恢復剛完妝的潔淨精緻感，完全不怕越補越厚重。在外喝咖啡或用餐後想補妝，記得先用面紙輕壓吸掉鼻翼油光再拍上氣墊，妝面才能保持潔淨。隨身再帶一支保濕潤唇膏隨時點綴，整天妝容都會顯得溫柔又有好質感。全天維持自然透亮的韓系偽素顏好氣色。全天保持自然清透妝感。',
        },
        {
          heading: '4. 不用貼假睫毛也能畫出的韓系束感睫毛技巧',
          body: '韓國彩妝師近期普遍偏好先將原生睫毛從根部三段式夾翹，再以 2mm 極細防水定型睫毛膏薄刷一層打底定型；接著趁膏體未全乾、仍帶點微黏性時，用乾淨的小夾子將相鄰三到四根睫毛尖端輕輕夾合，就能做出宛如天生的空氣感束狀睫毛。這樣就算眼影只用一顆清淡大地色打底，也能讓雙眼立刻顯得深邃有神；晚上卸妝時記得先用眼唇專用卸妝液浸濕化妝棉濕敷十秒再輕拭，避免大力拉扯，更能保護原生睫毛強韌不斷裂，新手練習幾次就能輕鬆上手。就算是平常較少畫眼妝的新手，只要用極細刷頭少量多次輕刷，也能輕鬆畫出自然放大雙眼的效果。搭配溫和眼唇卸妝液輕鬆溶解防水膏體，長期使用也不怕拉扯傷害原生睫毛。多練習幾次就能輕鬆刷出根根分明的束感睫毛。打造自然有神的日常眼妝。',
        },
        {
          heading: '5. 購買韓系氣墊前先確認是否附贈補充蕊（리필）',
          body: '在首爾品牌門市或 Olive Young 結帳前，建議仔細確認包裝正面是否標示「+ 리필（附補充蕊）」。許多韓系氣墊企劃禮盒都會內含一正貨與一補充蕊，換算下來單價比台灣買划算許多；韓系底妝通常 21 號偏白皙、23 號偏自然膚色，挑定最適合自己的色號後多帶一盒補充蕊並湊滿 15,000 韓元辦理退稅，回台後半年都能輕鬆延續首爾水光妝感。結帳前也別忘了順手檢查外盒底部的製造日期與保存期限，無論自用囤貨或送給親友都相當體面划算。結帳前順手確認盒底「까지（有效期限至）」日期，遇上「1+1」活動還能跟旅伴一起湊單更划算。遇上免稅店或門市多件折扣時順手囤貨，回台灣半年都能延續首爾水光妝感。別忘了攜帶護照辦理退稅，買起來更省荷包。',
        },
      ],
    },
  },
];
