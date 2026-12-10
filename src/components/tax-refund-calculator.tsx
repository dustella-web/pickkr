'use client';

import { useMemo, useState } from 'react';
import { LOCALE_CURRENCY, type ExchangeRateMap } from '@/lib/i18n/currency';
import { convertPrice, formatByCurrency } from '@/lib/i18n/format-price';
import type { PublicLocale } from '@/lib/i18n/messages';
import {
  TAX_REFUND_STAY_CAP_KRW,
  calculateKoreaTaxRefund,
} from '@/lib/content/tax-refund-calculator';

interface CalculatorCopy {
  heading: string;
  subtitle: string;
  presetLabel: string;
  presets: Array<{ label: string; amount: number }>;
  purchaseLabel: string;
  priorStayLabel: string;
  priorStayHint: string;
  dutyFreeRateLabel: string;
  statusInstant: string;
  statusBelowMin: string;
  statusAirportOnly: string;
  estRefundLabel: string;
  roadShopNetLabel: string;
  dutyFreeNetLabel: string;
  stayCapLabel: string;
  stayCapWarning: string;
  winnerDutyFree: string;
  winnerRoadShop: string;
  winnerTie: string;
  chartTitle: string;
  chartDesc: string;
  chartSticker: string;
  chartRoadNet: string;
  chartDfsNet: string;
}

const COPY: Record<PublicLocale, CalculatorCopy> = {
  en: {
    heading: 'Interactive Korea Tax Refund & Duty-Free Calculator',
    subtitle:
      'Compare instant road-shop VAT refunds (15,000–999,999 KRW per receipt) against online duty-free member discounts and check your 5,000,000 KRW trip cap.',
    presetLabel: 'Sample Shopping Baskets',
    presets: [
      { label: 'DAISO Haul (20,000 KRW)', amount: 20_000 },
      { label: 'Olive Young (85,000 KRW)', amount: 85_000 },
      { label: 'MISSHA Routine (180,000 KRW)', amount: 180_000 },
      { label: 'Luxury Counter (1,200,000 KRW)', amount: 1_200_000 },
    ],
    purchaseLabel: 'Single Receipt Amount (KRW)',
    priorStayLabel: 'Prior Instant-Refund Spend This Trip (KRW)',
    priorStayHint: 'Maximum 5,000,000 KRW cumulative per stay in Korea',
    dutyFreeRateLabel: 'Typical Online Duty-Free Discount (%)',
    statusInstant: 'Eligible for Immediate In-Store VAT Refund (Show Physical Passport)',
    statusBelowMin: 'Below 15,000 KRW Minimum — Combine Items Into One Receipt',
    statusAirportOnly: 'Exceeds In-Store Instant Limit — Claim at Airport Customs Desk',
    estRefundLabel: 'Estimated VAT Refund',
    roadShopNetLabel: 'Road-Shop Net Paid',
    dutyFreeNetLabel: 'Duty-Free Est. Net',
    stayCapLabel: 'Remaining Trip Instant-Refund Cap',
    stayCapWarning: 'Exceeds 5,000,000 KRW cumulative in-store limit — claim excess at airport kiosk.',
    winnerDutyFree: 'Online Duty-Free saves more',
    winnerRoadShop: 'Road-Shop + Instant Refund wins',
    winnerTie: 'Both channels cost the same',
    chartTitle: 'Net Checkout Cost Comparison (KRW)',
    chartDesc: 'Horizontal bar chart comparing retail sticker price, road-shop net after VAT refund, and estimated duty-free net.',
    chartSticker: 'Retail Sticker',
    chartRoadNet: 'Road-Shop Net',
    chartDfsNet: 'Duty-Free Net',
  },
  ja: {
    heading: '韓国 免税・即時還付＆免税店 比較シミュレーター',
    subtitle:
      '1会計 15,000〜999,999ウォンの店舗即時還付（要パスポート原本）とオンライン免税店の会員割引を比較し、1滞在あたり5,000,000ウォン上限の残額を確認できます。',
    presetLabel: '買い物カゴの目安プリセット',
    presets: [
      { label: 'ダイソーまとめ買い (20,000ウォン)', amount: 20_000 },
      { label: 'オリヤン定番 (85,000ウォン)', amount: 85_000 },
      { label: 'MISSHAセット (180,000ウォン)', amount: 180_000 },
      { label: 'デパコス高額購入 (1,200,000ウォン)', amount: 1_200_000 },
    ],
    purchaseLabel: '購入予定金額（1会計・ウォン）',
    priorStayLabel: '今回の滞在での即時還付 累計利用額（ウォン）',
    priorStayHint: '1回の韓国滞在につき累計 5,000,000ウォンまで',
    dutyFreeRateLabel: 'オンライン免税店の想定割引率 (%)',
    statusInstant: '対象店舗レジにて即時免税の対象（パスポート原本が必要）',
    statusBelowMin: '最低金額 15,000ウォン未満 — 会計をまとめる必要があります',
    statusAirportOnly: '1回の上限額（100万ウォン）超過 — 店頭で書類を受け取り空港で手続き',
    estRefundLabel: '想定還付・免税額',
    roadShopNetLabel: '路面店 実質支払額',
    dutyFreeNetLabel: '免税店 想定支払額',
    stayCapLabel: '滞在中の即時免税 残り枠',
    stayCapWarning: '滞在累計5,000,000ウォン上限を超えるため、超過分は空港税関で手続きしてください。',
    winnerDutyFree: 'オンライン免税店が割安',
    winnerRoadShop: '路面店＋即時免税が割安',
    winnerTie: '実質負担額は同等です',
    chartTitle: '実質支払額の比較 (KRW)',
    chartDesc: '定価、即時還付後の路面店実質支払額、免税店想定額を比較する横棒グラフ。',
    chartSticker: '韓国店頭定価',
    chartRoadNet: '路面店 実質額',
    chartDfsNet: '免税店 想定額',
  },
  'zh-CN': {
    heading: '韩国购物退税与免税店比价计算器',
    subtitle:
      '输入单笔韩元消费与免税店会员折扣率，即时测算 15,000–999,999 韩元门店即时退税后实际净价，并自动核算每次赴韩 5,000,000 韩元累计退税余额。',
    presetLabel: '常见旅游购物篮预设',
    presets: [
      { label: '大创平价袋 (20,000 韩元)', amount: 20_000 },
      { label: 'Olive Young (85,000 韩元)', amount: 85_000 },
      { label: 'MISSHA 套组 (180,000 韩元)', amount: 180_000 },
      { label: '高单价专柜 (1,200,000 韩元)', amount: 1_200_000 },
    ],
    purchaseLabel: '单笔消费金额（韩元 KRW）',
    priorStayLabel: '本次赴韩已使用的即时退税累计额（韩元）',
    priorStayHint: '单次入境韩国累计门店即时退税上限为 5,000,000 韩元',
    dutyFreeRateLabel: '线上免税店参考折扣力度 (%)',
    statusInstant: '符合门店即时退税条件（结账请出示实体护照原件）',
    statusBelowMin: '未达 15,000 韩元退税门槛 — 建议凑单合并结账',
    statusAirportOnly: '单笔满 1,000,000 韩元以上 — 需在收银台领单并至机场办理退税',
    estRefundLabel: '预估退税金额',
    roadShopNetLabel: '门店退税后实付',
    dutyFreeNetLabel: '免税店预估到手',
    stayCapLabel: '本次行程剩余即时退税额度',
    stayCapWarning: '已超过 5,000,000 韩元门店累计上限，超出消费请改走机场柜台退税。',
    winnerDutyFree: '线上免税店更划算',
    winnerRoadShop: '路面店 + 即时退税更划算',
    winnerTie: '两渠道净成本相同',
    chartTitle: '净支出对比（韩元）',
    chartDesc: '比较原价标签、门店即时退税后净额与免税店预估成交价的横向条形图。',
    chartSticker: '门店标价',
    chartRoadNet: '退税后实付',
    chartDfsNet: '免税店预估',
  },
  'zh-TW': {
    heading: '韓國購物即時退稅與免稅店比價試算器',
    subtitle:
      '輸入單筆韓元消費與免稅店會員折扣幅度，即時估算 15,000–999,999 韓元門市退稅後淨價，並追蹤單次訪韓 5,000,000 韓元累計退稅額度。',
    presetLabel: '旅客常見採購籃預設',
    presets: [
      { label: '大創採購 (20,000 韓元)', amount: 20_000 },
      { label: 'Olive Young (85,000 韓元)', amount: 85_000 },
      { label: 'MISSHA 組 (180,000 韓元)', amount: 180_000 },
      { label: '高單價專櫃 (1,200,000 韓元)', amount: 1_200_000 },
    ],
    purchaseLabel: '單筆消費金額（韓元 KRW）',
    priorStayLabel: '本次入境已累積門市退稅金額（韓元）',
    priorStayHint: '單次赴韓累計現場即時退稅上限為 5,000,000 韓元',
    dutyFreeRateLabel: '線上免稅店會員參考折扣 (%)',
    statusInstant: '符合合作門市現場即時退稅資格（需出示護照正本）',
    statusBelowMin: '未滿 15,000 韓元最低門檻 — 建議合併結帳湊單',
    statusAirportOnly: '單筆滿 1,000,000 韓元以上 — 請領取退稅單並至機場海關辦理',
    estRefundLabel: '預估可退稅額',
    roadShopNetLabel: '門市退稅後實付',
    dutyFreeNetLabel: '免稅店預估實付',
    stayCapLabel: '本次行程剩餘即時退稅額度',
    stayCapWarning: '已超過 5,000,000 韓元門市累計額度，請於出境時改走機場退稅櫃檯。',
    winnerDutyFree: '線上免稅店更省錢',
    winnerRoadShop: '路面店＋即時退稅較划算',
    winnerTie: '兩通路實付金額相近',
    chartTitle: '實際淨支出比較 (KRW)',
    chartDesc: '對比門市原價、扣抵退稅後實付金額與免稅店預估價格之橫條圖。',
    chartSticker: '門市標價',
    chartRoadNet: '退稅後淨價',
    chartDfsNet: '免稅店預估',
  },
};

export function TaxRefundCalculator({
  locale,
  exchangeRates,
}: {
  locale: PublicLocale;
  exchangeRates: ExchangeRateMap;
}) {
  const copy = COPY[locale];
  const targetCurrency = LOCALE_CURRENCY[locale];

  const [purchaseInput, setPurchaseInput] = useState('85000');
  const [priorStayInput, setPriorStayInput] = useState('0');
  const [dutyFreePct, setDutyFreePct] = useState(20);

  const result = useMemo(
    () =>
      calculateKoreaTaxRefund({
        purchaseKrw: Number(purchaseInput) || 0,
        priorStaySpentKrw: Number(priorStayInput) || 0,
        dutyFreeDiscountPct: dutyFreePct,
      }),
    [purchaseInput, priorStayInput, dutyFreePct]
  );

  const fmtLocal = (krw: number) =>
    formatByCurrency(convertPrice(krw, 'KRW', targetCurrency, exchangeRates), targetCurrency);

  const maxChartValue = Math.max(1, result.purchaseKrw);
  const stickerWidth = Math.round((result.purchaseKrw / maxChartValue) * 300);
  const roadNetWidth = Math.round((result.netStoreKrw / maxChartValue) * 300);
  const dfsNetWidth = Math.round((result.estimatedDutyFreeKrw / maxChartValue) * 300);
  const stayUsedPct = Math.min(
    100,
    Math.round(((TAX_REFUND_STAY_CAP_KRW - result.stayCapRemainingKrw) / TAX_REFUND_STAY_CAP_KRW) * 100)
  );

  const statusText =
    result.eligibility === 'below_minimum'
      ? copy.statusBelowMin
      : result.eligibility === 'airport_only'
        ? copy.statusAirportOnly
        : copy.statusInstant;

  const channelVerdict =
    result.betterChannel === 'duty_free'
      ? `${copy.winnerDutyFree} (${formatByCurrency(result.channelSavingsKrw, 'KRW')} / ${fmtLocal(result.channelSavingsKrw)})`
      : result.betterChannel === 'road_shop'
        ? `${copy.winnerRoadShop} (${formatByCurrency(result.channelSavingsKrw, 'KRW')} / ${fmtLocal(result.channelSavingsKrw)})`
        : copy.winnerTie;

  return (
    <section className="rounded-[28px] border border-[#dee3e9] bg-white p-6 md:p-8">
      <h2 className="text-xl font-bold tracking-tight text-[#0a1317] md:text-2xl">
        {copy.heading}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-[#4b4c4f]">{copy.subtitle}</p>

      {/* Preset Chips */}
      <div className="mt-5">
        <p className="text-xs font-bold uppercase tracking-wide text-[#5d6c7b]">
          {copy.presetLabel}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {copy.presets.map((preset) => {
            const active = result.purchaseKrw === preset.amount;
            return (
              <button
                key={preset.amount}
                type="button"
                onClick={() => setPurchaseInput(String(preset.amount))}
                className={`inline-flex min-h-[32px] items-center rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0064e0] ${
                  active
                    ? 'border-[#0a1317] bg-[#0a1317] text-white'
                    : 'border-[#ced0d4] bg-[#f8fafc] text-[#1c1e21] hover:border-[#0a1317]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Input Controls */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div>
          <label htmlFor="tax-purchase-krw" className="block text-xs font-bold text-[#1c1e21]">
            {copy.purchaseLabel}
          </label>
          <input
            id="tax-purchase-krw"
            type="number"
            min={0}
            step={1000}
            value={purchaseInput}
            onChange={(e) => setPurchaseInput(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#ced0d4] bg-white px-3.5 py-2.5 text-sm font-bold tabular-nums text-[#0a1317] focus-visible:border-[#0064e0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0064e0]"
          />
        </div>

        <div>
          <label htmlFor="tax-prior-stay-krw" className="block text-xs font-bold text-[#1c1e21]">
            {copy.priorStayLabel}
          </label>
          <input
            id="tax-prior-stay-krw"
            type="number"
            min={0}
            step={10000}
            value={priorStayInput}
            onChange={(e) => setPriorStayInput(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#ced0d4] bg-white px-3.5 py-2.5 text-sm font-bold tabular-nums text-[#0a1317] focus-visible:border-[#0064e0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0064e0]"
          />
          <p className="mt-1 text-[11px] text-[#5d6c7b]">{copy.priorStayHint}</p>
        </div>

        <div>
          <label htmlFor="tax-dfs-discount-pct" className="block text-xs font-bold text-[#1c1e21]">
            {copy.dutyFreeRateLabel}: <span className="text-[#0064e0]">{dutyFreePct}%</span>
          </label>
          <input
            id="tax-dfs-discount-pct"
            type="range"
            min={0}
            max={40}
            step={5}
            value={dutyFreePct}
            onChange={(e) => setDutyFreePct(Number(e.target.value))}
            className="mt-3 w-full accent-[#0064e0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0064e0]"
          />
          <div className="mt-1 flex justify-between text-[11px] tabular-nums text-[#5d6c7b]">
            <span>0%</span>
            <span>20%</span>
            <span>40%</span>
          </div>
        </div>
      </div>

      {/* Live Output Summary */}
      <div className="mt-6 rounded-[20px] border border-[#dee3e9] bg-[#f8fafc] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dee3e9] pb-3">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              result.eligibility === 'below_minimum'
                ? 'bg-[#fef3c7] text-[#92400e]'
                : result.eligibility === 'airport_only'
                  ? 'bg-[#e8f1fd] text-[#004ba8]'
                  : 'bg-[#e6f4ea] text-[#137333]'
            }`}
          >
            {statusText}
          </span>
          <span className="text-xs font-bold text-[#0064e0]">{channelVerdict}</span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-[#dee3e9] bg-white p-3.5">
            <span className="text-xs font-bold text-[#5d6c7b]">{copy.estRefundLabel}</span>
            <p className="mt-1 text-xl font-bold tabular-nums text-[#0a1317]">
              {formatByCurrency(result.refundKrw, 'KRW')}
            </p>
            <span className="text-xs tabular-nums text-[#5d6c7b]">
              ({fmtLocal(result.refundKrw)} · ~{result.effectiveRefundPct}%)
            </span>
          </div>

          <div className="rounded-xl border border-[#dee3e9] bg-white p-3.5">
            <span className="text-xs font-bold text-[#5d6c7b]">{copy.roadShopNetLabel}</span>
            <p className="mt-1 text-xl font-bold tabular-nums text-[#0a1317]">
              {formatByCurrency(result.netStoreKrw, 'KRW')}
            </p>
            <span className="text-xs tabular-nums text-[#5d6c7b]">
              ({fmtLocal(result.netStoreKrw)})
            </span>
          </div>

          <div className="rounded-xl border border-[#dee3e9] bg-white p-3.5">
            <span className="text-xs font-bold text-[#5d6c7b]">{copy.dutyFreeNetLabel}</span>
            <p className="mt-1 text-xl font-bold tabular-nums text-[#0064e0]">
              {formatByCurrency(result.estimatedDutyFreeKrw, 'KRW')}
            </p>
            <span className="text-xs tabular-nums text-[#5d6c7b]">
              ({fmtLocal(result.estimatedDutyFreeKrw)})
            </span>
          </div>

          <div className="rounded-xl border border-[#dee3e9] bg-white p-3.5">
            <span className="text-xs font-bold text-[#5d6c7b]">{copy.stayCapLabel}</span>
            <p className="mt-1 text-xl font-bold tabular-nums text-[#0a1317]">
              {formatByCurrency(result.stayCapRemainingKrw, 'KRW')}
            </p>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#e4e9ef]">
              <div
                className={`h-full rounded-full ${result.exceedsStayCap ? 'bg-[#e11d48]' : 'bg-[#0064e0]'}`}
                style={{ width: `${stayUsedPct}%` }}
              />
            </div>
          </div>
        </div>

        {result.exceedsStayCap && (
          <p className="mt-3 rounded-lg bg-[#fce8e6] px-3 py-2 text-xs font-bold text-[#b31412]">
            {copy.stayCapWarning}
          </p>
        )}

        {/* Data-driven Inline SVG Bar Chart */}
        <div className="mt-5 rounded-xl border border-[#dee3e9] bg-white p-4">
          <p className="text-xs font-bold text-[#0a1317]">{copy.chartTitle}</p>
          <svg
            role="img"
            aria-label={copy.chartTitle}
            viewBox="0 0 560 120"
            className="mt-2 h-auto w-full max-w-[560px]"
          >
            <title>{copy.chartTitle}</title>
            <desc>{copy.chartDesc}</desc>
            {/* Row 1: Sticker */}
            <text x="0" y="24" fill="#4b4c4f" fontSize="12" fontWeight="700">
              {copy.chartSticker}
            </text>
            <rect x="130" y="10" width={Math.max(4, stickerWidth)} height="18" rx="6" fill="#5d6c7b" />
            <text x="440" y="24" fill="#0a1317" fontSize="12" fontWeight="700">
              {formatByCurrency(result.purchaseKrw, 'KRW')}
            </text>

            {/* Row 2: Road-Shop Net */}
            <text x="0" y="60" fill="#4b4c4f" fontSize="12" fontWeight="700">
              {copy.chartRoadNet}
            </text>
            <rect x="130" y="46" width={Math.max(4, roadNetWidth)} height="18" rx="6" fill="#0a1317" />
            <text x="440" y="60" fill="#0a1317" fontSize="12" fontWeight="700">
              {formatByCurrency(result.netStoreKrw, 'KRW')}
            </text>

            {/* Row 3: Duty-Free Net */}
            <text x="0" y="96" fill="#4b4c4f" fontSize="12" fontWeight="700">
              {copy.chartDfsNet}
            </text>
            <rect x="130" y="82" width={Math.max(4, dfsNetWidth)} height="18" rx="6" fill="#0064e0" />
            <text x="440" y="96" fill="#0064e0" fontSize="12" fontWeight="700">
              {formatByCurrency(result.estimatedDutyFreeKrw, 'KRW')}
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
