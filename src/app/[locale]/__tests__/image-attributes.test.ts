import { createElement, isValidElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ProductImage } from '@/components/product-image';
import LocaleHomePage from '../page';
import GuidesIndexPage from '../guides/page';
import GuideDetailPage from '../guides/[slug]/page';
import ChannelTop20Page from '../channel/[channel]/page';

interface ImgProps {
  src?: string;
  alt?: string;
  width?: number | string;
  height?: number | string;
  loading?: string;
  decoding?: string;
  srcSet?: string;
  sizes?: string;
  fetchPriority?: string;
}

function collectImgs(node: ReactNode, results: ImgProps[] = []): ImgProps[] {
  if (!node || typeof node === 'string' || typeof node === 'number' || typeof node === 'boolean') {
    return results;
  }
  if (Array.isArray(node)) {
    for (const child of node) {
      collectImgs(child, results);
    }
    return results;
  }
  if (isValidElement(node)) {
    const props = node.props as ImgProps & { children?: ReactNode };
    if (node.type === 'img') {
      results.push({
        src: props.src,
        alt: props.alt,
        width: props.width,
        height: props.height,
        loading: props.loading,
        decoding: props.decoding,
        srcSet: props.srcSet,
        sizes: props.sizes,
        fetchPriority: props.fetchPriority,
      });
    }
    if (props.children !== undefined) {
      collectImgs(props.children, results);
    }
  }
  return results;
}

describe('public image dimensions and loading attributes', () => {
  it('renders ProductImage with default 400x400 dimensions, lazy loading, and async decoding', () => {
    const html = renderToStaticMarkup(
      createElement(ProductImage, {
        src: 'https://example.com/product.jpg',
        alt: 'Sample Product',
        fallbackLabel: 'Brand',
      })
    );
    expect(html).toContain('width="400"');
    expect(html).toContain('height="400"');
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('decoding="async"');

    const customHtml = renderToStaticMarkup(
      createElement(ProductImage, {
        src: 'https://example.com/hero.jpg',
        alt: 'Hero Product',
        fallbackLabel: 'Brand',
        loading: 'eager',
        fetchPriority: 'high',
        width: 56,
        height: 56,
      })
    );
    expect(customHtml).toContain('width="56"');
    expect(customHtml).toContain('height="56"');
    expect(customHtml).toContain('loading="eager"');
    expect(customHtml).toMatch(/fetchpriority="high"/i);

    const fallbackHtml = renderToStaticMarkup(
      createElement(ProductImage, {
        src: null,
        alt: 'Fallback Product',
        fallbackLabel: 'PickKR Brand',
      })
    );
    expect(fallbackHtml).toContain('text-[#4b4c4f]');
    expect(fallbackHtml).not.toContain('text-[#5d6c7b]');
  });

  it('sets fetchPriority="high" only on the first hero #1 image and lazy-loads secondary hero thumbnails', async () => {
    const homeTree = await LocaleHomePage({ params: Promise.resolve({ locale: 'en' }) });
    const html = renderToStaticMarkup(homeTree);
    expect(html.match(/<img[^>]*fetchpriority="high"/gi)?.length).toBe(1);
    expect(html.match(/<img[^>]*loading="eager"/gi)?.length).toBe(1);
  });

  it('adds width, height, decoding, srcSet, and lazy loading to guide cover images across public pages', async () => {
    const homeTree = await LocaleHomePage({ params: Promise.resolve({ locale: 'en' }) });
    const homeImgs = collectImgs(homeTree);
    expect(homeImgs.length).toBeGreaterThan(0);
    for (const img of homeImgs) {
      expect(img.width).toBe(1200);
      expect(img.height).toBe(630);
      expect(img.loading).toBe('lazy');
      expect(img.decoding).toBe('async');
      expect(img.srcSet).toContain('400w');
      expect(img.sizes).toBeTruthy();
    }

    const guidesTree = await GuidesIndexPage({ params: Promise.resolve({ locale: 'en' }) });
    const guidesImgs = collectImgs(guidesTree);
    expect(guidesImgs.length).toBeGreaterThan(2);
    guidesImgs.forEach((img, idx) => {
      expect(img.width).toBe(1200);
      expect(img.height).toBe(630);
      expect(img.decoding).toBe('async');
      expect(img.loading).toBe(idx < 2 ? 'eager' : 'lazy');
    });

    const detailTree = await GuideDetailPage({
      params: Promise.resolve({ locale: 'en', slug: 'seoul-kbeauty-shopping-channels-compared' }),
    });
    const detailImgs = collectImgs(detailTree);
    expect(detailImgs.length).toBeGreaterThan(1);
    expect(detailImgs[0].width).toBe(1200);
    expect(detailImgs[0].height).toBe(630);
    expect(detailImgs[0].decoding).toBe('async');
    for (const relatedImg of detailImgs.slice(1)) {
      expect(relatedImg.width).toBe(1200);
      expect(relatedImg.height).toBe(630);
      expect(relatedImg.loading).toBe('lazy');
      expect(relatedImg.decoding).toBe('async');
    }

    const channelTree = await ChannelTop20Page({
      params: Promise.resolve({ locale: 'en', channel: 'lottedfs' }),
    });
    const channelImgs = collectImgs(channelTree);
    expect(channelImgs.length).toBeGreaterThan(0);
    for (const img of channelImgs) {
      expect(img.width).toBe(1200);
      expect(img.height).toBe(630);
      expect(img.loading).toBe('lazy');
      expect(img.decoding).toBe('async');
    }
  });
});
