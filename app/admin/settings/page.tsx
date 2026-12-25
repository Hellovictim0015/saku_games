'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { useEffect, useState } from 'react';
import SeoFields from '@/components/site/SeoFields';
import type { Settings } from '@/lib/contact';

const BUILT_IN = ['hero-print', 'hero-fabric', 'hero-binder'];

export default function SettingsPage() {
  const [s, setS] = useState<Settings | null>(null);
  const [login, setLogin] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [round, setRound] = useState(0); // clears the file inputs after saving

  useEffect(() => {
    fetch('/api/admin/settings', { cache: 'no-store' }).then(async (r) => {
      if (r.status === 401) return setLogin(true);
      setS(await r.json());
    });
  }, []);

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const r = await fetch('/api/admin/settings', { method: 'PUT', body: new FormData(e.currentTarget) }).catch(() => null);
    const data = await r?.json().catch(() => null);
    setBusy(false);
    if (!r?.ok || !data) return setMsg({ ok: false, text: data?.error || 'Could not save. Please try again.' });
    setS(data);
    setRound((n) => n + 1);
    setMsg({ ok: true, text: 'Saved. The website is updated.' });
  }

  if (login) return <div className="ad-center"><Link className="ad-btn" href="/admin">Go to login</Link></div>;
  if (!s) return <div className="ad-center">Loading…</div>;

  return (
    <div className="ad-wrap">
      <header className="ad-top">
        <div>
          <h1>Settings</h1>
          <span>Contact details, SEO, videos and hero images</span>
        </div>
      </header>
      <form key={round} onSubmit={save} className="ad-settings">
        <section className="ad-card ad-form-block">
          <h2>Contact details</h2>
          <div className="ad-3">
            <label>Call number<input name="phone" required defaultValue={s.phone} /></label>
            <label>WhatsApp number<input name="whatsapp" defaultValue={s.whatsapp} placeholder="10-digit mobile number" /></label>
            <label>Email<input name="email" type="email" defaultValue={s.email} placeholder="name@company.com" /></label>
          </div>
          <small>Used by the side buttons, footer, FAQ and product PDFs. The WhatsApp and email buttons stay hidden while empty.</small>
        </section>

        <section className="ad-card ad-form-block">
          <h2>Home page title &amp; SEO</h2>
          <SeoFields value={s} />
        </section>

        <section className="ad-card ad-form-block">
          <h2>Videos / Reels</h2>
          <label>
            YouTube or Instagram links, one per line (max 12)
            <textarea name="reels" rows={6} defaultValue={s.reels.join('\n')} placeholder={'https://www.youtube.com/shorts/...\nhttps://www.instagram.com/reel/...'} />
          </label>
          <small>They appear on the home page. Only public videos can play.</small>
        </section>

        <section className="ad-card ad-form-block">
          <h2>Hero section images</h2>
          <small>Desktop: wide image, about 1920 × 1080. Mobile: tall image, about 1080 × 1620. Max 5 MB each. If only the desktop image is uploaded, phones use it too.</small>
          {s.hero.map((h, i) => (
            <fieldset key={i} className="ad-fs">
              <legend>Slide {i + 1}</legend>
              <div className="ad-2">
                {(['desktop', 'mobile'] as const).map((kind) => (
                  <div key={kind} className="ad-hero">
                    <strong>{kind === 'desktop' ? 'Desktop image' : 'Mobile image'}</strong>
                    <img
                      className={kind === 'mobile' ? 'tall' : ''}
                      src={h[kind] ? '/uploads/' + h[kind] : '/images/' + BUILT_IN[i] + (kind === 'mobile' ? '-mobile' : '') + '.webp'}
                      alt=""
                    />
                    <input type="file" name={kind + i} accept="image/jpeg,image/png,image/webp,image/avif,image/gif" />
                    {h[kind] && <label className="ad-check"><input type="checkbox" name={'remove_' + kind + i} value="1" /> Go back to the default image</label>}
                  </div>
                ))}
              </div>
            </fieldset>
          ))}
        </section>

        <div className="ad-savebar">
          <button className="ad-btn" disabled={busy}>{busy ? 'Saving…' : 'Save settings'}</button>
          {msg && <span role="status" className={msg.ok ? 'ad-ok' : 'ad-err'}>{msg.text}</span>}
        </div>
      </form>
    </div>
  );
}
