import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { TaxRefundCalculator } from '@/components/tax-refund-calculator';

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
});
