import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { GuideVisualChart, selectGuideChartType } from '@/components/guide-visual-chart';
import { PUBLIC_LOCALES } from '@/lib/i18n/messages';

describe('GuideVisualChart', () => {
  it('routes slugs and categories to appropriate data chart variants', () => {
    expect(selectGuideChartType('korea-duty-free-and-tax-refund-tips', 'Travel Guide')).toBe(
      'tax-refund-brackets'
    );
    expect(selectGuideChartType('airport-liquid-rules-and-packing-kbeauty', 'Travel Guide')).toBe(
      'tax-refund-brackets'
    );
    expect(selectGuideChartType('kbeauty-skincare-ingredients-guide', 'Ingredient Guide')).toBe(
      'ingredient-matrix'
    );
    expect(selectGuideChartType('seoul-kbeauty-shopping-channels-compared', 'Shopping Guide')).toBe(
      'channel-pricing'
    );
  });

  it('renders accessible inline SVG visual charts across all 3 chart types and 4 locales', () => {
    const samples = [
      { slug: 'seoul-kbeauty-shopping-channels-compared', category: 'Shopping Guide' },
      { slug: 'korea-duty-free-and-tax-refund-tips', category: 'Travel Guide' },
      { slug: 'kbeauty-skincare-ingredients-guide', category: 'Ingredient Guide' },
    ];

    for (const locale of PUBLIC_LOCALES) {
      for (const sample of samples) {
        const html = renderToStaticMarkup(
          createElement(GuideVisualChart, {
            slug: sample.slug,
            category: sample.category,
            locale,
          })
        );
        expect(html).toContain('<svg');
        expect(html).toContain('viewBox="0 0 700 165"');
        expect(html).toContain('x="225"');
        expect(html).toContain('role="img"');
        expect(html).toContain('<title>');
        expect(html).toContain('<desc>');
      }
    }
  });
});
