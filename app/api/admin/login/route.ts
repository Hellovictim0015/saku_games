import { NextResponse } from 'next/server';
import { COOKIE, authConfigured, checkPassword, cookieOptions, makeToken } from '@/lib/auth';

export const runtime = 'nodejs';

const fails = new Map<string, { n: number; until: number }>();

export async function POST(req: Request) {
  if (!authConfigured()) {
    return NextResponse.json({ error: 'ADMIN_PASSWORD / ADMIN_SECRET are not set in .env.local' }, { status: 503 });
  }
  const ip = req.headers.get('x-forwarded-for') || 'local';
  const f = fails.get(ip);
  if (f && f.n >= 5 && f.until > Date.now()) {
    return NextResponse.json({ error: 'Too many attempts. Try again in a few minutes.' }, { status: 429 });
  }
  const body = await req.json().catch(() => ({}));
  if (!checkPassword(String(body.password || ''))) {
    fails.set(ip, { n: (f && f.until > Date.now() ? f.n : 0) + 1, until: Date.now() + 5 * 60 * 1000 });
    return NextResponse.json({ error: 'Wrong password' }, { status: 401 });
  }
  fails.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, makeToken(), cookieOptions);
  return res;
}
