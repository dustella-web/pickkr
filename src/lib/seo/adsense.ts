export const DEFAULT_ADSENSE_CLIENT_ID = 'ca-pub-8675396341594553';

function normalizeAdSenseClientId(value?: string): string | undefined {
  const publisher = /^(?:ca-pub-|pub-)?(\d{16})$/.exec(value?.trim() ?? '');
  return publisher ? `ca-pub-${publisher[1]}` : undefined;
}

export function getAdSenseClientId(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim();
  if (!raw) {
    return DEFAULT_ADSENSE_CLIENT_ID;
  }
  return normalizeAdSenseClientId(raw);
}

export function getAdSenseScriptClientId(): string | undefined {
  return process.env.ADSENSE_ENABLE_ADS === 'true' ? getAdSenseClientId() : undefined;
}

export function buildAdSenseMetaOther(
  clientId?: string
): Record<string, string> | undefined {
  const normalized = normalizeAdSenseClientId(clientId);
  return normalized ? { 'google-adsense-account': normalized } : undefined;
}

export function buildAdsTxtContent(clientId?: string): string {
  const normalized = normalizeAdSenseClientId(clientId);
  if (!normalized) {
    return '# PickKR ads.txt - set NEXT_PUBLIC_ADSENSE_CLIENT_ID to publish authorized seller record\n';
  }
  const pubId = normalized.slice(3);
  return `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`;
}
