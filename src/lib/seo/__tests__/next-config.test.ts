import { describe, expect, it } from 'vitest';
import nextConfig from '../../../../next.config';

describe('nextConfig security headers', () => {
  it('emits all 6 security headers including HSTS with preload directive', async () => {
    const headerRules = await nextConfig.headers?.();
    expect(headerRules).toBeDefined();
    expect(headerRules!.length).toBeGreaterThan(0);

    const headers = headerRules![0].headers;
    const byKey = new Map(headers.map((h) => [h.key.toLowerCase(), h.value]));

    expect(byKey.get('x-content-type-options')).toBe('nosniff');
    expect(byKey.get('x-frame-options')).toBe('DENY');
    expect(byKey.get('referrer-policy')).toBe('strict-origin-when-cross-origin');
    expect(byKey.get('permissions-policy')).toBe('camera=(), microphone=(), geolocation=()');
    expect(byKey.get('content-security-policy')).toContain("default-src 'self'");
    expect(byKey.get('strict-transport-security')).toBe(
      'max-age=63072000; includeSubDomains; preload'
    );
  });
});
