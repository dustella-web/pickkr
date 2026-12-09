import crypto from 'node:crypto';
import type { NextRequest } from 'next/server';
import type { ChannelId } from '@/types/ranking';

const VALID_CHANNELS = new Set<ChannelId>(['lottedfs', 'missha', 'daisomall']);
const SAFE_SNAPSHOT_ID_RE = /^[A-Za-z0-9._-]+$/;

/**
 * Type guard verifying a value is one of the allowed shopping channels.
 */
export function isValidChannel(value: unknown): value is ChannelId {
  return typeof value === 'string' && VALID_CHANNELS.has(value as ChannelId);
}

/**
 * Validates that a snapshot identifier contains only safe filename characters without path traversal.
 */
export function isValidSnapshotId(value: unknown): value is string {
  return typeof value === 'string' && SAFE_SNAPSHOT_ID_RE.test(value) && !value.includes('..');
}

export function verifyAdminRequest(
  req: NextRequest
): { ok: true } | { ok: false; status: number; error: string } {
  const secret = process.env.ADMIN_SECRET?.trim();
  if (!secret) {
    if (process.env.NODE_ENV === 'production' || process.env.VERCEL === '1') {
      return { ok: false, status: 503, error: 'Admin authentication is not configured' };
    }
    return { ok: true };
  }
  const provided = req.headers.get('x-admin-secret') ?? '';
  const providedBuf = Buffer.from(provided, 'utf8');
  const secretBuf = Buffer.from(secret, 'utf8');
  if (
    providedBuf.length !== secretBuf.length ||
    !crypto.timingSafeEqual(providedBuf, secretBuf)
  ) {
    return { ok: false, status: 401, error: 'Unauthorized admin request' };
  }
  return { ok: true };
}
