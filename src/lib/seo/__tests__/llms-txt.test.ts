import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { GUIDE_ARTICLES } from '@/lib/content/guides';
import { PUBLIC_LOCALES } from '@/lib/i18n/messages';

describe('public/llms.txt', () => {
  const llmsPath = path.join(process.cwd(), 'public', 'llms.txt');
  const content = fs.readFileSync(llmsPath, 'utf-8');

  it('starts with # PickKR H1 and blockquote summary', () => {
    const lines = content.trim().split('\n');
    expect(lines[0]).toBe('# PickKR');
    expect(content).toContain('\n> ');
    expect(content.length).toBeGreaterThanOrEqual(50);
  });

  it('uses standard Markdown [Title](https://pickkr.vercel.app/...) links on every bullet under H2 sections', () => {
    const bulletLines = content
      .split('\n')
      .filter((line) => line.startsWith('- '));

    expect(bulletLines.length).toBeGreaterThanOrEqual(25);
    for (const bullet of bulletLines) {
      expect(bullet).toMatch(/^- \[[^\]]+\]\(https:\/\/pickkr\.vercel\.app\/[^)]*\)/);
    }
  });

  it('covers all 4 locales, 3 channels, all 21 guide slugs, methodology, sitemap, and robots', () => {
    for (const locale of PUBLIC_LOCALES) {
      expect(content).toContain(`https://pickkr.vercel.app/${locale}`);
      expect(content).toContain(`https://pickkr.vercel.app/${locale}/guides`);
    }
    for (const ch of ['lottedfs', 'missha', 'daisomall']) {
      expect(content).toContain(`https://pickkr.vercel.app/en/channel/${ch}`);
    }
    expect(GUIDE_ARTICLES.length).toBeGreaterThanOrEqual(21);
    for (const guide of GUIDE_ARTICLES) {
      expect(content).toContain(`https://pickkr.vercel.app/en/guides/${guide.slug}`);
    }
    expect(content).toContain('https://pickkr.vercel.app/en/tools/tax-refund-calculator');
    expect(content).toContain('https://pickkr.vercel.app/en/legal/about#ranking-sources');
    expect(content).toContain('https://pickkr.vercel.app/sitemap.xml');
    expect(content).toContain('https://pickkr.vercel.app/robots.txt');
  });
});
