import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { DEFAULT_SETTINGS, reelEmbed, type Settings } from '@/lib/contact';
import { readSettings, writeSettings } from '@/lib/settings';
import { removeImage, saveImage, withLock } from '@/lib/storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function GET() {
  if (!(await isAdmin())) return fail('Unauthorized', 401);
  return NextResponse.json(await readSettings());
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) return fail('Unauthorized', 401);
  const form = await req.formData().catch(() => null);
  if (!form) return fail('Invalid form data');
  const get = (k: string) => String(form.get(k) || '').trim();

  const phone = get('phone');
  const whatsapp = get('whatsapp');
  const email = get('email');
  const reels = get('reels').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (!/^[+0-9 ()-]{6,20}$/.test(phone)) return fail('Enter a valid phone number.');
  if (whatsapp && !/^[0-9]{10,15}$/.test(whatsapp.replace(/[+ ()-]/g, ''))) return fail('Enter a valid WhatsApp number.');
  if (email && !/^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(email)) return fail('Enter a valid email address.');
  if (reels.length > 12) return fail('You can add at most 12 reel links.');
  const bad = reels.find((l) => !reelEmbed(l));
  if (bad) return fail('Not a YouTube or Instagram video link: ' + bad);

  const added: string[] = [];
  try {
    const saved = await withLock(async () => {
      const old = await readSettings();
      const hero = old.hero.map((h) => ({ ...h }));
      for (let i = 0; i < hero.length; i++) {
        for (const kind of ['desktop', 'mobile'] as const) {
          const file = form.get(kind + i);
          if (file instanceof File && file.size > 0) {
            hero[i][kind] = await saveImage(file);
            added.push(hero[i][kind]);
          } else if (get('remove_' + kind + i)) hero[i][kind] = '';
        }
      }
      const next: Settings = {
        phone, whatsapp, email, reels, hero,
        // the home page always needs a title and description, so empty restores the default
        seoTitle: get('seoTitle').slice(0, 120) || DEFAULT_SETTINGS.seoTitle,
        seoDescription: get('seoDescription').slice(0, 320) || DEFAULT_SETTINGS.seoDescription,
        seoKeywords: get('seoKeywords').slice(0, 300),
      };
      await writeSettings(next);
      const used = new Set(hero.flatMap((h) => [h.desktop, h.mobile]));
      for (const h of old.hero) for (const f of [h.desktop, h.mobile]) if (f && !used.has(f)) await removeImage(f);
      return next;
    });
    return NextResponse.json(saved);
  } catch (e) {
    await Promise.all(added.map(removeImage));
    return fail(e instanceof Error ? e.message : 'Failed to save');
  }
}
