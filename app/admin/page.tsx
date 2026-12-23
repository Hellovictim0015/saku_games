'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import './admin.css';

type Cat = {
  id: string;
  name: string;
  slug: string;
  description: string;
  count: number;
  imageUrl: string;
};

type Draft = { id: string | null; name: string; description: string; count: string; imageUrl: string };
const EMPTY: Draft = { id: null, name: '', description: '', count: '0', imageUrl: '' };

export default function AdminPage() {
  const [state, setState] = useState<'loading' | 'login' | 'ready'>('loading');
  const [cats, setCats] = useState<Cat[]>([]);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [removeImg, setRemoveImg] = useState(false);
  const [busy, setBusy] = useState(false);
  const [q, setQ] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    const r = await fetch('/api/admin/categories', { cache: 'no-store' });
    if (r.status === 401) return setState('login');
    setCats(await r.json());
    setState('ready');
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!file) return setPreview('');
    const u = URL.createObjectURL(file);
    setPreview(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const r = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setError(j.error || 'Login failed');
    setPassword('');
    load();
  }

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    setState('login');
  }

  function openDraft(d: Draft) {
    setDraft(d);
    setFile(null);
    setRemoveImg(false);
    setError('');
    if (fileRef.current) fileRef.current.value = '';
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!draft) return;
    setBusy(true);
    setError('');
    const fd = new FormData();
    fd.set('name', draft.name);
    fd.set('description', draft.description);
    fd.set('count', draft.count);
    if (file) fd.set('image', file);
    if (removeImg) fd.set('removeImage', '1');
    const r = await fetch(draft.id ? '/api/admin/categories/' + draft.id : '/api/admin/categories', {
      method: draft.id ? 'PUT' : 'POST',
      body: fd,
    });
    setBusy(false);
    if (r.status === 401) return setState('login');
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setError(j.error || 'Could not save');
    setDraft(null);
    load();
  }

  async function del(c: Cat) {
    if (!confirm('Delete "' + c.name + '" and its image? This cannot be undone.')) return;
    const r = await fetch('/api/admin/categories/' + c.id, { method: 'DELETE' });
    if (r.status === 401) return setState('login');
    load();
  }

  if (state === 'loading') return <div className="ad-center">Loading…</div>;

  if (state === 'login') {
    return (
      <div className="ad-center">
        <form className="ad-card ad-login" onSubmit={login}>
          <h1>Admin login</h1>
          <p>Saku Gums Industries</p>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            required
          />
          {error && <div className="ad-err">{error}</div>}
          <button className="ad-btn" type="submit">Sign in</button>
        </form>
      </div>
    );
  }

  const shown = cats.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));
  const img = preview || (!removeImg && draft?.imageUrl) || '';

  return (
    <div className="ad-wrap">
      <header className="ad-top">
        <div>
          <h1>Categories</h1>
          <span>{cats.length} total · <Link href="/admin/products">Products</Link></span>
        </div>
        <div className="ad-row">
          <input className="ad-search" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />
          <button className="ad-btn" onClick={() => openDraft(EMPTY)}>+ Add category</button>
          <button className="ad-btn ad-ghost" onClick={logout}>Log out</button>
        </div>
      </header>

      <div className="ad-grid">
        {shown.map((c) => (
          <div className="ad-card ad-cat" key={c.id}>
            <div className="ad-thumb">
              {c.imageUrl ? <img src={c.imageUrl} alt={c.name} /> : <span>No image</span>}
            </div>
            <div className="ad-meta">
              <strong>{c.name}</strong>
              <small>{c.count} products · /{c.slug}</small>
              {c.description && <p>{c.description}</p>}
            </div>
            <div className="ad-row">
              <button
                className="ad-btn ad-sm"
                onClick={() =>
                  openDraft({ id: c.id, name: c.name, description: c.description, count: String(c.count), imageUrl: c.imageUrl })
                }
              >
                Edit
              </button>
              <button className="ad-btn ad-sm ad-danger" onClick={() => del(c)}>Delete</button>
            </div>
          </div>
        ))}
        {!shown.length && <p>No categories found.</p>}
      </div>

      {draft && (
        <div className="ad-modal" onMouseDown={(e) => e.target === e.currentTarget && setDraft(null)}>
          <form className="ad-card ad-form" onSubmit={save}>
            <h2>{draft.id ? 'Edit category' : 'Add category'}</h2>
            <label>
              Name
              <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} required autoFocus />
            </label>
            <label>
              Products count
              <input
                type="number"
                min={0}
                value={draft.count}
                onChange={(e) => setDraft({ ...draft, count: e.target.value })}
              />
            </label>
            <label>
              Description (optional)
              <textarea
                rows={3}
                value={draft.description}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              />
            </label>
            <label>
              Image (JPG, PNG, WEBP, GIF, AVIF · max 5 MB)
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                onChange={(e) => {
                  setFile(e.target.files?.[0] || null);
                  setRemoveImg(false);
                }}
              />
            </label>
            {img && (
              <div className="ad-prev">
                <img src={img} alt="preview" />
                {!file && draft.imageUrl && (
                  <button type="button" className="ad-btn ad-sm ad-danger" onClick={() => setRemoveImg(true)}>
                    Remove image
                  </button>
                )}
              </div>
            )}
            {error && <div className="ad-err">{error}</div>}
            <div className="ad-row">
              <button className="ad-btn" disabled={busy} type="submit">{busy ? 'Saving…' : 'Save'}</button>
              <button className="ad-btn ad-ghost" type="button" onClick={() => setDraft(null)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
