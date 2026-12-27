import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { cookies } from 'next/headers';
import type { NextRequest } from 'next/server';

export const ADMIN_SESSION_COOKIE = 'md_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

function readEnvLocalOverrides(): Record<string, string> {
  const overrides: Record<string, string> = {};
  try {
    const envPath = path.join(process.cwd(), '.env.local');
    const content = fs.readFileSync(envPath, 'utf8');
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const eqIndex = line.indexOf('=');
      if (eqIndex <= 0) continue;
      const key = line.slice(0, eqIndex).trim();
      let value = line.slice(eqIndex + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      overrides[key] = value;
    }
  } catch {
    // Ignore missing/unreadable .env.local in production environments
  }
  return overrides;
}

export function getAdminCredentials() {
  const envLocal = readEnvLocalOverrides();
  return {
    email: (envLocal.ADMIN_EMAIL || process.env.ADMIN_EMAIL || 'mdsoftware51068@gmail.com')
      .trim()
      .toLowerCase(),
    password: envLocal.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || 'mdsoftware@202',
    secret:
      envLocal.ADMIN_SESSION_SECRET ||
      process.env.ADMIN_SESSION_SECRET ||
      'md-softwares-admin-session-secret-2026-default',
  };
}

function signPayload(encodedPayload: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(encodedPayload).digest('base64url');
}

export function timingSafeMatch(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function createAdminSessionToken(email: string): string {
  const { secret } = getAdminCredentials();
  const payload = {
    email: email.trim().toLowerCase(),
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = signPayload(encodedPayload, secret);
  return `${encodedPayload}.${signature}`;
}

export function verifyAdminSessionToken(
  token: string | undefined
): { valid: boolean; email?: string } {
  if (!token) return { valid: false };
  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false };

  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) return { valid: false };

  const { secret } = getAdminCredentials();
  const expectedSig = signPayload(encodedPayload, secret);
  if (!timingSafeMatch(signature, expectedSig)) {
    return { valid: false };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as { email?: string; exp?: number };

    if (!parsed.email || typeof parsed.exp !== 'number') {
      return { valid: false };
    }
    if (parsed.exp < Math.floor(Date.now() / 1000)) {
      return { valid: false };
    }

    return { valid: true, email: parsed.email };
  } catch {
    return { valid: false };
  }
}

export async function getAuthenticatedAdmin(
  request?: NextRequest
): Promise<{ valid: boolean; email?: string }> {
  const token = request
    ? request.cookies.get(ADMIN_SESSION_COOKIE)?.value
    : (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;

  return verifyAdminSessionToken(token);
}
