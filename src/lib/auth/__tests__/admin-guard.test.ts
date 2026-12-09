import { afterEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { isValidChannel, isValidSnapshotId, verifyAdminRequest } from '../admin-guard';
import { POST as translatePost } from '@/app/api/admin/translate/route';
import { POST as publishPost } from '@/app/api/admin/publish/route';

afterEach(() => {
  vi.unstubAllEnvs();
});

function makeReq(url: string, headers: Record<string, string> = {}, body?: string): NextRequest {
  return new NextRequest(url, {
    method: body !== undefined ? 'POST' : 'GET',
    headers,
    body,
  });
}

describe('verifyAdminRequest & admin input guards', () => {
  it('fails closed in production/Vercel when ADMIN_SECRET is unset', () => {
    vi.stubEnv('ADMIN_SECRET', '');
    vi.stubEnv('NODE_ENV', 'production');
    const prodRes = verifyAdminRequest(makeReq('https://pickkr.vercel.app/api/admin/snapshot'));
    expect(prodRes).toEqual({
      ok: false,
      status: 503,
      error: 'Admin authentication is not configured',
    });

    vi.stubEnv('NODE_ENV', 'test');
    vi.stubEnv('VERCEL', '1');
    const vercelRes = verifyAdminRequest(makeReq('https://pickkr.vercel.app/api/admin/snapshot'));
    expect(vercelRes.ok).toBe(false);
    if (!vercelRes.ok) {
      expect(vercelRes.status).toBe(503);
    }
  });

  it('rejects mismatched or missing secrets and accepts exact matching secret via timing-safe comparison', () => {
    process.env.ADMIN_SECRET = 'super-secret-token-123';

    const wrongLen = verifyAdminRequest(
      makeReq('https://pickkr.vercel.app/api/admin/snapshot', { 'x-admin-secret': 'short' })
    );
    expect(wrongLen).toEqual({ ok: false, status: 401, error: 'Unauthorized admin request' });

    const wrongVal = verifyAdminRequest(
      makeReq('https://pickkr.vercel.app/api/admin/snapshot', {
        'x-admin-secret': 'super-secret-token-999',
      })
    );
    expect(wrongVal).toEqual({ ok: false, status: 401, error: 'Unauthorized admin request' });

    const okRes = verifyAdminRequest(
      makeReq('https://pickkr.vercel.app/api/admin/snapshot', {
        'x-admin-secret': 'super-secret-token-123',
      })
    );
    expect(okRes).toEqual({ ok: true });
  });

  it('validates channels and safe snapshot IDs against path traversal', () => {
    expect(isValidChannel('lottedfs')).toBe(true);
    expect(isValidChannel('missha')).toBe(true);
    expect(isValidChannel('daisomall')).toBe(true);
    expect(isValidChannel('../published/lottedfs')).toBe(false);
    expect(isValidChannel('unknown')).toBe(false);

    expect(isValidSnapshotId('2026-W50')).toBe(true);
    expect(isValidSnapshotId('../etc')).toBe(false);
    expect(isValidSnapshotId('2026/../../secret')).toBe(false);
    expect(isValidSnapshotId('..')).toBe(false);
  });

  it('rejects invalid channels and malformed JSON in admin translate and publish APIs', async () => {
    process.env.ADMIN_SECRET = 'test-secret';

    const badTranslateChannel = await translatePost(
      makeReq(
        'https://pickkr.vercel.app/api/admin/translate',
        { 'x-admin-secret': 'test-secret', 'content-type': 'application/json' },
        JSON.stringify({ channel: '../evil' })
      )
    );
    expect(badTranslateChannel.status).toBe(400);

    const badPublishJson = await publishPost(
      makeReq(
        'https://pickkr.vercel.app/api/admin/publish',
        { 'x-admin-secret': 'test-secret', 'content-type': 'application/json' },
        '{broken'
      )
    );
    expect(badPublishJson.status).toBe(400);
  });
});
