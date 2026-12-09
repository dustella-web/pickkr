import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { readChannelSnapshot, writeChannelSnapshot } from '@/lib/storage/json-store';
import { publishSnapshot } from '@/lib/git/publisher';
import { isValidChannel, isValidSnapshotId, verifyAdminRequest } from '@/lib/auth/admin-guard';

export async function POST(req: NextRequest) {
  const auth = verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  let body: { channel?: unknown };
  try {
    body = (await req.json()) as { channel?: unknown };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  if (!isValidChannel(body.channel)) {
    return NextResponse.json({ error: 'Invalid channel parameter' }, { status: 400 });
  }
  const channel = body.channel;

  const staging = await readChannelSnapshot('staging', channel);
  if (!staging) {
    return NextResponse.json({ error: `No staging snapshot found for ${channel}` }, { status: 404 });
  }
  if (!isValidSnapshotId(staging.snapshot_id)) {
    return NextResponse.json({ error: 'Invalid snapshot_id in staging snapshot' }, { status: 400 });
  }

  const result = await publishSnapshot(staging);
  await writeChannelSnapshot('staging', result.snapshot);

  revalidatePath('/', 'layout');
  return NextResponse.json({ ok: true, result });
}
