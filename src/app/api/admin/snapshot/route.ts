import { NextRequest, NextResponse } from 'next/server';
import type { ChannelSnapshot } from '@/types/ranking';
import { readChannelSnapshot, writeChannelSnapshot } from '@/lib/storage/json-store';
import { isValidChannel, isValidSnapshotId, verifyAdminRequest } from '@/lib/auth/admin-guard';

export async function GET(req: NextRequest) {
  const auth = verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const rawChannel = req.nextUrl.searchParams.get('channel');
  const stage = req.nextUrl.searchParams.get('stage') === 'published' ? 'published' : 'staging';

  if (!isValidChannel(rawChannel)) {
    return NextResponse.json({ error: 'Invalid channel parameter' }, { status: 400 });
  }

  const snapshot = await readChannelSnapshot(stage, rawChannel);
  return NextResponse.json({ snapshot });
}

export async function PUT(req: NextRequest) {
  const auth = verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  let body: { snapshot?: ChannelSnapshot };
  try {
    body = (await req.json()) as { snapshot?: ChannelSnapshot };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  if (
    !body.snapshot ||
    !isValidChannel(body.snapshot.channel) ||
    !isValidSnapshotId(body.snapshot.snapshot_id)
  ) {
    return NextResponse.json({ error: 'Invalid snapshot payload' }, { status: 400 });
  }

  await writeChannelSnapshot('staging', body.snapshot);
  return NextResponse.json({ ok: true, snapshot: body.snapshot });
}
