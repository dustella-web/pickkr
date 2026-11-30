import { isValidElement, type ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import GuideDetailPage from '../guides/[slug]/page';
import LegalPage from '../legal/[slug]/page';

interface AnchorProps {
  href?: string;
  target?: string;
  rel?: string;
}

function collectExternalAnchors(node: ReactNode, results: AnchorProps[] = []): AnchorProps[] {
  if (!node || typeof node === 'string' || typeof node === 'number' || typeof node === 'boolean') {
    return results;
  }
  if (Array.isArray(node)) {
    for (const child of node) {
      collectExternalAnchors(child, results);
    }
    return results;
  }
  if (isValidElement(node)) {
    const props = node.props as AnchorProps & { children?: ReactNode };
    if (node.type === 'a' && typeof props.href === 'string' && /^https?:\/\//.test(props.href)) {
      results.push({ href: props.href, target: props.target, rel: props.rel });
    }
    if (props.children !== undefined) {
      collectExternalAnchors(props.children, results);
    }
  }
  return results;
}

describe('external links security attributes', () => {
  it('adds target="_blank" and rel="noopener noreferrer" to guide official sources', async () => {
    const tree = await GuideDetailPage({
      params: Promise.resolve({ locale: 'en', slug: 'korea-duty-free-and-tax-refund-tips' }),
    });
    const anchors = collectExternalAnchors(tree);
    expect(anchors.length).toBeGreaterThan(0);
    for (const anchor of anchors) {
      expect(anchor.target, `Missing target on ${anchor.href}`).toBe('_blank');
      expect(anchor.rel, `Missing rel on ${anchor.href}`).toBe('noopener noreferrer');
    }
  });

  it('adds target="_blank" and rel="noopener noreferrer" to legal page sectionLinks', async () => {
    for (const slug of ['about', 'privacy'] as const) {
      const tree = await LegalPage({
        params: Promise.resolve({ locale: 'en', slug }),
      });
      const anchors = collectExternalAnchors(tree);
      expect(anchors.length, `Expected external links on legal/${slug}`).toBeGreaterThan(0);
      for (const anchor of anchors) {
        expect(anchor.target, `Missing target on ${anchor.href}`).toBe('_blank');
        expect(anchor.rel, `Missing rel on ${anchor.href}`).toBe('noopener noreferrer');
      }
    }
  });
});
