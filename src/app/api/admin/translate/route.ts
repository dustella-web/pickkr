import { NextRequest, NextResponse } from 'next/server';
import { readChannelSnapshot, writeChannelSnapshot } from '@/lib/storage/json-store';
import {
  geminiTranslateProvider,
  translateRankingItems,
} from '@/lib/translation/translator';
import { isValidChannel, verifyAdminRequest } from '@/lib/auth/admin-guard';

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

  const snapshot = await readChannelSnapshot('staging', channel);
  if (!snapshot) {
    return NextResponse.json({ error: `No staging snapshot found for ${channel}` }, { status: 404 });
  }

  try {
    const translatedItems = await translateRankingItems(
      snapshot.items,
      geminiTranslateProvider
    );
    const updated = { ...snapshot, items: translatedItems };
    await writeChannelSnapshot('staging', updated);
    return NextResponse.json({ ok: true, snapshot: updated });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Translation failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
