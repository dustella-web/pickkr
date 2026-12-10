import { describe, expect, it } from 'vitest';
import sitemap from '../sitemap';
import { escapeXmlUrl } from '@/lib/seo/metadata';

describe('sitemap XML safety', () => {
  it('escapes unescaped XML characters in URLs without double-escaping existing entities', () => {
    const raw =
      'https://images.unsplash.com/photo-1554310603-d39d43033735?auto=format&fit=crop&w=1200&h=630&q=80';
    expect(escapeXmlUrl(raw)).toBe(
      'https://images.unsplash.com/photo-1554310603-d39d43033735?auto=format&amp;fit=crop&amp;w=1200&amp;h=630&amp;q=80'
    );
    expect(escapeXmlUrl(escapeXmlUrl(raw))).toBe(
      'https://images.unsplash.com/photo-1554310603-d39d43033735?auto=format&amp;fit=crop&amp;w=1200&amp;h=630&amp;q=80'
    );
    expect(escapeXmlUrl('https://example.com/?a=1&b=<2>"3\'')).toBe(
      'https://example.com/?a=1&amp;b=&lt;2&gt;&quot;3&apos;'
    );
  });

  it('emits 128 sitemap entries including tools/tax-refund-calculator with zero unescaped ampersands in image URLs', async () => {
    const entries = await sitemap();
    expect(entries).toHaveLength(128);
    expect(entries.some((e) => e.url.endsWith('/en/tools/tax-refund-calculator'))).toBe(true);

    const imageEntries = entries.flatMap((entry) => entry.images ?? []);
    expect(imageEntries.length).toBeGreaterThan(0);

    for (const imageUrl of imageEntries) {
      expect(imageUrl).not.toMatch(/&(?!amp;|lt;|gt;|quot;|apos;)/);
    }
  });
});
