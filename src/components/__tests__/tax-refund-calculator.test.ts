import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { TaxRefundCalculator } from '@/components/tax-refund-calculator';
import TaxRefundCalculatorPage from '@/app/[locale]/tools/tax-refund-calculator/page';

const SAMPLE_RATES = { KRW: 1, USD: 0.00072, JPY: 0.11, CNY: 0.0052, TWD: 0.023 };

describe('TaxRefundCalculator component', () => {
  it('renders paired form labels, preset controls, focus-visible styling, and SVG bar chart in EN', () => {
    const html = renderToStaticMarkup(
      createElement(TaxRefundCalculator, {
        locale: 'en',
        exchangeRates: SAMPLE_RATES,
      })
    );

    expect(html).toContain('<label for="tax-purchase-krw"');
    expect(html).toContain('<label for="tax-prior-stay-krw"');
    expect(html).toContain('max="100000000"');
    expect(html).toContain('aria-live="polite"');
    expect(html).toContain('border-[#768492]');
    expect(html).not.toContain('border-[#ced0d4]');
    expect(html).toContain('focus-visible:ring-2');
    expect(html).toContain('role="img"');
    expect(html).toContain('<svg');
    expect(html).toContain('85,000');
  });

  it('localizes labels, currency conversion, and chart descriptions for Japanese visitors', () => {
    const html = renderToStaticMarkup(
      createElement(TaxRefundCalculator, {
        locale: 'ja',
        exchangeRates: SAMPLE_RATES,
      })
    );

    expect(html).toContain('購入予定金額');
    expect(html).toContain('¥');
    expect(html).toContain('<svg');
  });

  it('renders 2026 medical VAT refund termination notice and channel links on TaxRefundCalculatorPage', async () => {
    const enTree = await TaxRefundCalculatorPage({ params: Promise.resolve({ locale: 'en' }) });
    const enHtml = renderToStaticMarkup(enTree);
    const enMain = enHtml.slice(enHtml.indexOf('<main'), enHtml.indexOf('</main>'));
    expect(enMain).toContain('December 31, 2025');
    expect(enMain).toContain('href="/en/channel/lottedfs"');
    expect(enMain).toContain('href="/en/channel/missha"');
    expect(enMain).toContain('href="/en/channel/daisomall"');

    for (const locale of ['ja', 'zh-CN', 'zh-TW'] as const) {
      const tree = await TaxRefundCalculatorPage({ params: Promise.resolve({ locale }) });
      const html = renderToStaticMarkup(tree);
      const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
      expect(main).toContain('2025年12月31日');
      expect(main).toContain(`href="/${locale}/channel/lottedfs"`);
      expect(main).toContain(`href="/${locale}/channel/missha"`);
      expect(main).toContain(`href="/${locale}/channel/daisomall"`);
    }
  });
});
