import { describe, expect, it, vi } from 'vitest';

const permanentRedirectMock = vi.fn(() => {
  throw new Error('NEXT_REDIRECT:/en');
});

vi.mock('next/navigation', () => ({
  permanentRedirect: permanentRedirectMock,
}));

describe('RootPage & next.config security', () => {
  it('permanently redirects / to /en instead of rendering duplicate English HTML', async () => {
    const { default: RootPage } = await import('../page');
    expect(() => RootPage()).toThrow('NEXT_REDIRECT:/en');
    expect(permanentRedirectMock).toHaveBeenCalledWith('/en');
  });

  it('disables X-Powered-By and configures all 5 security response headers', async () => {
    const { default: nextConfig } = await import('../../../next.config');
    expect(nextConfig.poweredByHeader).toBe(false);

    const headerRules = await nextConfig.headers?.();
    expect(headerRules && headerRules.length).toBeGreaterThan(0);
    const headerKeys = headerRules?.[0]?.headers.map((h) => h.key) ?? [];
    expect(headerKeys).toEqual(
      expect.arrayContaining([
        'X-Content-Type-Options',
        'X-Frame-Options',
        'Referrer-Policy',
        'Permissions-Policy',
        'Content-Security-Policy',
      ])
    );
  });
});
