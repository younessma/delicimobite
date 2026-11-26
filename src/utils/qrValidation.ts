export interface QrValidationResult {
  valid: boolean;
  destination: 'menu' | 'app';
  normalizedUrl: string;
  reason?: 'invalid-format' | 'unauthorized-domain';
}

const AUTHORIZED_DELICIMOBITE_HOSTS = new Set([
  'delicimobite.app',
  'www.delicimobite.app',
  'delicimobite.com',
  'www.delicimobite.com',
  'delicimobite.ma',
  'www.delicimobite.ma',
]);

export function getAuthorizedMenuQrUrl(): string {
  return 'https://delicimobite.app/menu';
}

export function getUnauthorizedDemoQrUrl(): string {
  return 'https://untrusted-external-site.example/promo';
}

export function validateDeliciMobiteQr(rawPayload: string): QrValidationResult {
  const trimmed = rawPayload.trim();
  if (!trimmed) {
    return { valid: false, destination: 'menu', normalizedUrl: '', reason: 'invalid-format' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, destination: 'menu', normalizedUrl: trimmed, reason: 'invalid-format' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      valid: false,
      destination: 'menu',
      normalizedUrl: trimmed,
      reason: 'unauthorized-domain',
    };
  }

  const host = parsed.hostname.toLowerCase();
  const currentHost =
    typeof window !== 'undefined' ? window.location.hostname.toLowerCase() : '';

  const isAuthorizedOfficialHost = AUTHORIZED_DELICIMOBITE_HOSTS.has(host);
  const isAuthorizedCurrentOrigin =
    Boolean(currentHost) &&
    host === currentHost &&
    (parsed.searchParams.get('qr')?.startsWith('delicimobite') ||
      parsed.pathname.includes('menu') ||
      parsed.pathname.includes('app') ||
      parsed.hash === '#menu-preview' ||
      parsed.hash === '#app-preview');

  if (!isAuthorizedOfficialHost && !isAuthorizedCurrentOrigin) {
    return {
      valid: false,
      destination: 'menu',
      normalizedUrl: parsed.href,
      reason: 'unauthorized-domain',
    };
  }

  const pathAndHash = `${parsed.pathname}${parsed.hash}`.toLowerCase();
  const destination: 'menu' | 'app' =
    pathAndHash.includes('app') && !pathAndHash.includes('menu') ? 'app' : 'menu';

  return {
    valid: true,
    destination,
    normalizedUrl: parsed.href,
  };
}
