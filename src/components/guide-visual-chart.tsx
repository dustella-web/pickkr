import type { PublicLocale } from '@/lib/i18n/messages';

export type GuideChartType = 'channel-pricing' | 'tax-refund-brackets' | 'ingredient-matrix';

/**
 * Selects the most relevant data visualization chart variant for a guide slug and category.
 */
export function selectGuideChartType(slug: string, category: string): GuideChartType {
  if (
    slug.includes('tax-refund') ||
    slug.includes('liquid') ||
    slug.includes('packing') ||
    slug.includes('souvenir') ||
    category === 'Travel Guide'
  ) {
    return 'tax-refund-brackets';
  }
  if (
    slug.includes('ingredient') ||
    slug.includes('barrier') ||
    slug.includes('sunscreen') ||
    slug.includes('pdrn') ||
    slug.includes('collagen') ||
    slug.includes('cleansing') ||
    slug.includes('reedle') ||
    slug.includes('eye-cream') ||
    category === 'Ingredient Guide' ||
    category === 'Skin Concern'
  ) {
    return 'ingredient-matrix';
  }
  return 'channel-pricing';
}

interface ChartText {
  title: string;
  desc: string;
  bars: Array<{ label: string; valueLabel: string; width: number; color: string }>;
  caption: string;
}

function getChannelPricingChart(locale: PublicLocale): ChartText {
  const map: Record<PublicLocale, ChartText> = {
    en: {
      title: 'Korea K-Beauty Typical Basket Unit Cost by Shopping Channel',
      desc: 'Horizontal comparison chart showing typical traveler spend tiers across DAISO Korea, MISSHA, Olive Young, and Lotte Duty Free.',
      bars: [
        { label: 'DAISO Korea (Tools / Minis)', valueLabel: '1,000–5,000 KRW', width: 70, color: '#0064e0' },
        { label: 'MISSHA (Road-Shop + Refund)', valueLabel: '14,000–55,000 KRW', width: 175, color: '#0a1317' },
        { label: 'Olive Young (1+1 Big Sale Sets)', valueLabel: '18,000–45,000 KRW', width: 155, color: '#4b4c4f' },
        { label: 'Lotte DFS (Prestige Duo Packs)', valueLabel: '$18–$95+ (Pre-Tax)', width: 250, color: '#5d6c7b' },
      ],
      caption: 'PickKR Index Benchmark — check unit volume (ml) and gift set inclusions before checkout.',
    },
    ja: {
      title: '韓国主要チャネル別の目安価格帯（1商品あたり）',
      desc: '韓国ダイソー、MISSHA、オリーブヤング、ロッテ免税店の価格帯比較グラフ。',
      bars: [
        { label: '韓国ダイソー（小物・ミニ）', valueLabel: '1,000〜5,000ウォン', width: 70, color: '#0064e0' },
        { label: 'MISSHA（路面店・セール）', valueLabel: '14,000〜55,000ウォン', width: 175, color: '#0a1317' },
        { label: 'オリヤン（1+1企画中心）', valueLabel: '18,000〜45,000ウォン', width: 155, color: '#4b4c4f' },
        { label: 'ロッテ免税店（2本組中心）', valueLabel: '$18〜$95+（免税）', width: 250, color: '#5d6c7b' },
      ],
      caption: 'PickKR 現地価格ベンチマーク（購入前に容量ml・リフィル有無を確認してください）',
    },
    'zh-CN': {
      title: '韩国四大美妆选购渠道常见单品价格带对比',
      desc: '对比韩国大创、谜尚路面店、Olive Young 企划与乐天免税店的主流支出区间。',
      bars: [
        { label: '韩国大创（工具/试用）', valueLabel: '1,000–5,000 韩元', width: 70, color: '#0064e0' },
        { label: 'MISSHA 专卖店（大促）', valueLabel: '14,000–55,000 韩元', width: 175, color: '#0a1317' },
        { label: 'Olive Young（1+1 企划）', valueLabel: '18,000–45,000 韩元', width: 155, color: '#4b4c4f' },
        { label: '乐天免税店（双支套组）', valueLabel: '$18–$95+ 美元免税', width: 250, color: '#5d6c7b' },
      ],
      caption: 'PickKR 渠道价格基准参考：建议同时比较净含量（ml）与附赠中样件数。',
    },
    'zh-TW': {
      title: '韓國四大美妝購物通路常見價位帶橫向對比',
      desc: '比較韓國大創、MISSHA 門市、Olive Young 企劃組與樂天免稅店的代表售價帶。',
      bars: [
        { label: '韓國大創（美妝蛋/試用）', valueLabel: '1,000–5,000 韓元', width: 70, color: '#0064e0' },
        { label: 'MISSHA 門市（活動折扣）', valueLabel: '14,000–55,000 韓元', width: 175, color: '#0a1317' },
        { label: 'Olive Young（1+1 組）', valueLabel: '18,000–45,000 韓元', width: 155, color: '#4b4c4f' },
        { label: '樂天免稅店（專櫃雙入）', valueLabel: '$18–$95+ 美元免稅', width: 250, color: '#5d6c7b' },
      ],
      caption: 'PickKR 通路比價基準：下單前務必對比單瓶容量（ml）與附贈補充包數量。',
    },
  };
  return map[locale];
}

function getTaxRefundChart(locale: PublicLocale): ChartText {
  const map: Record<PublicLocale, ChartText> = {
    en: {
      title: 'Korea Tourist VAT Refund & Airport Allowance Milestones',
      desc: 'Stepped visualization of Korea VAT refund thresholds: 15,000 KRW minimum, 999,999 KRW in-store instant cap, and 5,000,000 KRW stay limit.',
      bars: [
        { label: '30,000 KRW Basket', valueLabel: '~2,000 KRW back (6.7%)', width: 150, color: '#5d6c7b' },
        { label: '100,000 KRW Basket', valueLabel: '~6,000 KRW back (6.0%)', width: 140, color: '#4b4c4f' },
        { label: '250,000 KRW Basket', valueLabel: '~17,000 KRW back (6.8%)', width: 170, color: '#0a1317' },
        { label: '500,000 KRW Basket', valueLabel: '~35,000 KRW back (7.0%)', width: 195, color: '#0064e0' },
      ],
      caption: 'In-store instant limit: 15,000–999,999 KRW/receipt (max 5,000,000 KRW per stay; physical passport required).',
    },
    ja: {
      title: '韓国 外国人観光客 段階別VAT還付額の目安',
      desc: '購入金額別の目安還付率（3万・10万・25万・50万ウォン）と即時免税上限を示すグラフ。',
      bars: [
        { label: '30,000ウォン会計', valueLabel: '約2,000ウォン還付 (6.7%)', width: 150, color: '#5d6c7b' },
        { label: '100,000ウォン会計', valueLabel: '約6,000ウォン還付 (6.0%)', width: 140, color: '#4b4c4f' },
        { label: '250,000ウォン会計', valueLabel: '約17,000ウォン還付 (6.8%)', width: 170, color: '#0a1317' },
        { label: '500,000ウォン会計', valueLabel: '約35,000ウォン還付 (7.0%)', width: 195, color: '#0064e0' },
      ],
      caption: '店舗即時還付の対象：1会計 15,000〜999,999ウォン（滞在累計500万ウォンまで／原本提示）。',
    },
    'zh-CN': {
      title: '韩国街头门店阶梯退税参考比例（按单笔含税额）',
      desc: '展示 3 万、10 万、25 万与 50 万韩元消费对应的参考退税金额与实得比例。',
      bars: [
        { label: '单笔 30,000 韩元', valueLabel: '约退 2,000 韩元 (6.7%)', width: 150, color: '#5d6c7b' },
        { label: '单笔 100,000 韩元', valueLabel: '约退 6,000 韩元 (6.0%)', width: 140, color: '#4b4c4f' },
        { label: '单笔 250,000 韩元', valueLabel: '约退 17,000 韩元 (6.8%)', width: 170, color: '#0a1317' },
        { label: '单笔 500,000 韩元', valueLabel: '约退 35,000 韩元 (7.0%)', width: 195, color: '#0064e0' },
      ],
      caption: '门店即时退税范围：单笔 15,000–999,999 韩元（整趟入境累计上限 5,000,000 韩元，须持原件护照）。',
    },
    'zh-TW': {
      title: '韓國合作的門市各消費金額參考退稅率對照',
      desc: '圖解單筆 3 萬、10 萬、25 萬與 50 萬韓元之預估加值稅退還額度與實質比例。',
      bars: [
        { label: '單筆 30,000 韓元', valueLabel: '約退 2,000 韓元 (6.7%)', width: 150, color: '#5d6c7b' },
        { label: '單筆 100,000 韓元', valueLabel: '約退 6,000 韓元 (6.0%)', width: 140, color: '#4b4c4f' },
        { label: '單筆 250,000 韓元', valueLabel: '約退 17,000 韓元 (6.8%)', width: 170, color: '#0a1317' },
        { label: '單筆 500,000 韓元', valueLabel: '約退 35,000 韓元 (7.0%)', width: 195, color: '#0064e0' },
      ],
      caption: '現場即時退稅門檻：15,000–999,999 韓元／筆（單次入境累計上限 5,000,000 韓元，須備實體護照）。',
    },
  };
  return map[locale];
}

function getIngredientMatrixChart(locale: PublicLocale): ChartText {
  const map: Record<PublicLocale, ChartText> = {
    en: {
      title: 'Traveler Skin Comfort & Barrier Hydration Profile by K-Beauty Active',
      desc: 'Comparative chart rating Cica/Mugwort, Ceramide+B5, Low-MW Hyaluronic Acid, and Spicule/Retinol by barrier tolerance during flights.',
      bars: [
        { label: 'Ceramide + Panthenol B5', valueLabel: 'High Barrier Recovery · All Skin', width: 240, color: '#0064e0' },
        { label: 'Centella (Cica) / Mugwort', valueLabel: 'Redness Soothing · Sensitive', width: 225, color: '#0a1317' },
        { label: 'Low-MW Hyaluronic + PDRN', valueLabel: 'Plump Glow · Dehydrated', width: 210, color: '#4b4c4f' },
        { label: 'Spicule / Mild Retinoid', valueLabel: 'Texture Renewal · Pace Slowly', width: 135, color: '#5d6c7b' },
      ],
      caption: 'Travel tip: Prioritize soothing barrier actives in-flight; save stronger exfoliating textures for calm evenings.',
    },
    ja: {
      title: '旅先の肌安定度＆保湿バランス（主要K-Beauty成分別）',
      desc: '乾燥や寒暖差の大きい韓国旅行中の肌への穏やかさと保湿力（セラミド・シカ・PDRN・美容針）を比較。',
      bars: [
        { label: 'セラミド＋パンテノールB5', valueLabel: '高バリア保護・全肌質対応', width: 240, color: '#0064e0' },
        { label: 'ツボクサ(シカ)・ヨモギ', valueLabel: '赤み鎮静・ゆらぎ肌向け', width: 225, color: '#0a1317' },
        { label: '低分子ヒアルロン酸・PDRN', valueLabel: '水分ツヤ・インナードライ', width: 210, color: '#4b4c4f' },
        { label: '微細美容針・低濃度レチノール', valueLabel: '角質キメケア・間隔調整推奨', width: 135, color: '#5d6c7b' },
      ],
      caption: '旅のヒント：移動日は鎮静・保湿重視に徹し、刺激系成分は肌状態が安定した夜に単独使用を。',
    },
    'zh-CN': {
      title: '赴韩旅途常见热门护肤成分：屏障亲和度对比',
      desc: '对比神经酰胺 B5、积雪草艾草、低分子玻尿酸 PDRN 与微晶 A 醇类在干燥气候下的温和耐受度。',
      bars: [
        { label: '神经酰胺 + 泛醇 B5', valueLabel: '极佳锁水修护 · 全肤质', width: 240, color: '#0064e0' },
        { label: '积雪草 (Cica) / 艾草', valueLabel: '褪红舒缓 · 敏感换季首选', width: 225, color: '#0a1317' },
        { label: '低分子玻尿酸 + PDRN', valueLabel: '透亮弹润 · 干燥缺水肌', width: 210, color: '#4b4c4f' },
        { label: '微晶导入 / 温和 A 醇', valueLabel: '平滑毛孔 · 注意控制频率', width: 135, color: '#5d6c7b' },
      ],
      caption: '旅途提示：飞行及户外寒风日优先打底舒缓屏障，强效焕肤成分建议错夜单独测试。',
    },
    'zh-TW': {
      title: '訪韓旅途中各大熱門韓妝成分之肌膚溫和度對照',
      desc: '依長途搭機與乾燥氣候下之肌膚耐受性，比較神經醯胺 B5、積雪草艾草、玻尿酸 PDRN 與微晶類成分。',
      bars: [
        { label: '神經醯胺＋維他命 B5', valueLabel: '深層屏障修護・全膚質適用', width: 240, color: '#0064e0' },
        { label: '積雪草 (Cica)／艾草', valueLabel: '舒緩泛紅不適・敏弱肌首選', width: 225, color: '#0a1317' },
        { label: '低分子玻尿酸＋PDRN', valueLabel: '補水澎潤光澤・缺水乾燥肌', width: 210, color: '#4b4c4f' },
        { label: '微晶導入／溫和 A 醇', valueLabel: '細緻毛孔紋理・建議漸進測試', width: 135, color: '#5d6c7b' },
      ],
      caption: '旅途筆記：機艙與乾冷天候先以修護保濕打底，強效機能型精華建議錯開天數獨立體驗。',
    },
  };
  return map[locale];
}

/**
 * Renders an inline accessible SVG data chart tailored to a guide's topic and locale.
 */
export function GuideVisualChart({
  slug,
  category,
  locale,
}: {
  slug: string;
  category: string;
  locale: PublicLocale;
}) {
  const variant = selectGuideChartType(slug, category);
  const data =
    variant === 'tax-refund-brackets'
      ? getTaxRefundChart(locale)
      : variant === 'ingredient-matrix'
        ? getIngredientMatrixChart(locale)
        : getChannelPricingChart(locale);

  return (
    <figure className="mt-8 rounded-[24px] border border-[#dee3e9] bg-[#f8fafc] p-5 md:p-6">
      <figcaption className="text-sm font-bold text-[#0a1317] md:text-base">
        {data.title}
      </figcaption>
      <svg
        role="img"
        aria-label={data.title}
        viewBox="0 0 640 165"
        className="mt-3 h-auto w-full"
      >
        <title>{data.title}</title>
        <desc>{data.desc}</desc>
        {data.bars.map((bar, idx) => {
          const y = 16 + idx * 36;
          return (
            <g key={bar.label}>
              <text x="0" y={y + 14} fill="#1c1e21" fontSize="12" fontWeight="700">
                {bar.label}
              </text>
              <rect
                x="195"
                y={y}
                width={bar.width}
                height="20"
                rx="6"
                fill={bar.color}
              />
              <text
                x={205 + bar.width}
                y={y + 14}
                fill="#4b4c4f"
                fontSize="11.5"
                fontWeight="700"
              >
                {bar.valueLabel}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-xs leading-5 text-[#5d6c7b]">{data.caption}</p>
    </figure>
  );
}
