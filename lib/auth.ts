import crypto from 'crypto';
import { cookies } from 'next/headers';

export const COOKIE = 'saku_admin';
const MAX_AGE = 60 * 60 * 8; // 8 hours

function secret() {
  return process.env.ADMIN_SECRET || '';
}

function sign(value: string) {
  return crypto.createHmac('sha256', secret()).update(value).digest('hex');
}

function safeEqual(a: string, b: string) {
  const ha = crypto.createHash('sha256').update(a).digest();
  const hb = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function authConfigured() {
  return !!process.env.ADMIN_PASSWORD && secret().length >= 16;
}

export function checkPassword(input: string) {
  return authConfigured() && safeEqual(input, process.env.ADMIN_PASSWORD as string);
}

export function makeToken() {
  const exp = String(Date.now() + MAX_AGE * 1000);
  return exp + '.' + sign(exp);
}

export async function isAdmin() {
  if (!authConfigured()) return false;
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return false;
  const [exp, sig] = token.split('.');
  if (!exp || !sig || !safeEqual(sig, sign(exp))) return false;
  return Number(exp) > Date.now();
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: 'strict' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: MAX_AGE,
};
