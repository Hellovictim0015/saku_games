'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import SeoFields from '@/components/site/SeoFields';
import '../admin.css';

type Spec = { label: string; value: string };
type Cat = { id: string; name: string };
type Prod = {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  price: string;
  unit: string;
  usage: string;
  packagingSize: string;
  description: string;
  tagline?: string;
  shortDescription?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  specs: Spec[];
  pdfUrl: string;
  pdfFile: string;
  pdfLink: string;
  images: string[];
  imageUrls: string[];
};

const SLOTS = 4;
type Draft = Omit<Prod, 'id' | 'imageUrls' | 'pdfLink'> & { id: string | null };
const blank = (categoryId: string): Draft => ({
  id: null, title: '', slug: '', categoryId, price: '', unit: 'Kg', usage: '', packagingSize: '', description: '',
  specs: [], pdfUrl: '', pdfFile: '', images: ['', '', '', ''],
});

export default function ProductsAdmin() {
  const [state, setState] = useState<'loading' | 'login' | 'ready'>('loading');
  const [cats, setCats] = useState<Cat[]>([]);
  const [prods, setProds] = useState<Prod[]>([]);
  const [q, setQ] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [files, setFiles] = useState<(File | null)[]>([null, null, null, null]);
  const [previews, setPreviews] = useState<string[]>(['', '', '', '']);
  const [removed, setRemoved] = useState<boolean[]>([false, false, false, false]);
  const [pdf, setPdf] = useState<File | null>(null);
  const [removePdf, setRemovePdf] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    const [c, p] = await Promise.all([
      fetch('/api/admin/categories', { cache: 'no-store' }),
      fetch('/api/admin/products', { cache: 'no-store' }),
    ]);
    if (c.status === 401 || p.status === 401) return setState('login');
    setCats(await c.json());
    setProds(await p.json());
    setState('ready');
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const urls = files.map((f) => (f ? URL.createObjectURL(f) : ''));
    setPreviews(urls);
    return () => urls.forEach((u) => u && URL.revokeObjectURL(u));
  }, [files]);

  const catName = useMemo(() => Object.fromEntries(cats.map((c) => [c.id, c.name])), [cats]);

  function open(d: Draft) {
    setDraft(d);
    setFiles([null, null, null, null]);
    setRemoved([false, false, false, false]);
    setPdf(null);
    setRemovePdf(false);
    setError('');
  }

  function edit(p: Prod) {
    open({
      id: p.id, title: p.title, slug: p.slug, tagline: p.tagline, shortDescription: p.shortDescription, categoryId: p.categoryId, price: p.price, unit: p.unit, usage: p.usage,
      packagingSize: p.packagingSize, description: p.description, specs: p.specs.map((s) => ({ ...s })),
      pdfUrl: p.pdfUrl, pdfFile: p.pdfFile, images: [...p.images],
      seoTitle: p.seoTitle, seoDescription: p.seoDescription, seoKeywords: p.seoKeywords,
    });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!draft) return;
    setBusy(true);
    setError('');
    const fd = new FormData();
    (['title', 'categoryId', 'price', 'unit', 'usage', 'packagingSize', 'description', 'pdfUrl'] as const).forEach((k) =>
      fd.set(k, draft[k]),
    );
    (['seoTitle', 'seoDescription', 'seoKeywords'] as const).forEach((k) => fd.set(k, draft[k] || ''));
    (['slug', 'tagline', 'shortDescription'] as const).forEach((k) => fd.set(k, draft[k] || ''));
    fd.set('specs', JSON.stringify(draft.specs));
    if (pdf) fd.set('pdf', pdf);
    if (removePdf) fd.set('removePdf', '1');
    for (let i = 0; i < SLOTS; i++) {
      const f = files[i];
      if (f) fd.set('image' + i, f);
      else if (removed[i]) fd.set('removeImage' + i, '1');
    }
    const r = await fetch(draft.id ? '/api/admin/products/' + draft.id : '/api/admin/products', {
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

  async function del(p: Prod) {
    if (!confirm('Delete "' + p.title + '" with all its images? This cannot be undone.')) return;
    const r = await fetch('/api/admin/products/' + p.id, { method: 'DELETE' });
    if (r.status === 401) return setState('login');
    load();
  }

  if (state === 'loading') return <div className="ad-center">Loading…</div>;
  if (state === 'login')
    return (
      <div className="ad-center">
        <div className="ad-card ad-login">
          <h1>Session expired</h1>
          <Link className="ad-btn" href="/admin" style={{ textAlign: 'center', textDecoration: 'none' }}>
            Go to login
          </Link>
        </div>
      </div>
    );

  const shown = prods.filter(
    (p) =>
      (!catFilter || p.categoryId === catFilter) &&
      (p.title.toLowerCase().includes(q.toLowerCase()) || (catName[p.categoryId] || '').toLowerCase().includes(q.toLowerCase())),
  );

  return (
    <div className="ad-wrap">
      <header className="ad-top">
        <div>
          <h1>Products</h1>
          <span>
            {prods.length} total · <a href="/sitemap.html" target="_blank">View sitemap.html</a>
          </span>
        </div>
        <div className="ad-row">
          <input className="ad-search" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="ad-select" value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
            <option value="">All categories</option>
            {cats.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <button className="ad-btn" onClick={() => open(blank(catFilter || cats[0]?.id || ''))}>+ Add product</button>
        </div>
      </header>

      <div className="ad-card" style={{ padding: 0, overflowX: 'auto' }}>
        <table className="ad-table">
          <thead>
            <tr><th></th><th>Title</th><th>Category</th><th>Price</th><th>Images</th><th>PDF</th><th></th></tr>
          </thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p.id}>
                <td>{p.imageUrls[0] ? <img className="ad-mini" src={p.imageUrls[0]} alt="" /> : <div className="ad-mini" />}</td>
                <td><strong>{p.title}</strong></td>
                <td>{catName[p.categoryId] || '—'}</td>
                <td>{p.price ? '₹ ' + p.price + ' / ' + p.unit : '—'}</td>
                <td>{p.imageUrls.length}/4</td>
                <td>{p.pdfFile ? '✓' : '—'}</td>
                <td>
                  <div className="ad-row" style={{ flexWrap: 'nowrap' }}>
                    <button className="ad-btn ad-sm" onClick={() => edit(p)}>Edit</button>
                    <button className="ad-btn ad-sm ad-danger" onClick={() => del(p)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {!shown.length && <tr><td colSpan={7} style={{ padding: 20 }}>No products found.</td></tr>}
          </tbody>
        </table>
      </div>

      {draft && (
        <div className="ad-modal" onMouseDown={(e) => e.target === e.currentTarget && setDraft(null)}>
          <form className="ad-card ad-form ad-wide" onSubmit={save}>
            <h2>{draft.id ? 'Edit product' : 'Add product'}</h2>
            <label>
              Title
              <input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} required autoFocus />
            </label>
            <label>
              Slug (page address: /products/…)
              <input
                value={draft.slug}
                maxLength={120}
                placeholder="leave empty to create it from the title"
                onChange={(e) => setDraft({ ...draft, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') })}
              />
            </label>
            <label>
              Tagline
              <input value={draft.tagline || ''} maxLength={160} onChange={(e) => setDraft({ ...draft, tagline: e.target.value })} placeholder="One line shown under the product title" />
            </label>
            <label>
              Short description ({(draft.shortDescription || '').length}/400)
              <textarea rows={2} maxLength={400} value={draft.shortDescription || ''} onChange={(e) => setDraft({ ...draft, shortDescription: e.target.value })} />
            </label>
            <div className="ad-2">
              <label>
                Category
                <select className="ad-select" value={draft.categoryId} onChange={(e) => setDraft({ ...draft, categoryId: e.target.value })} required>
                  <option value="" disabled>Choose…</option>
                  {cats.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </label>
              <div className="ad-2">
                <label>
                  Price (₹)
                  <input inputMode="decimal" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} placeholder="blank = on request" />
                </label>
                <label>
                  Per
                  <input value={draft.unit} onChange={(e) => setDraft({ ...draft, unit: e.target.value })} />
                </label>
              </div>
            </div>
            <div className="ad-2">
              <label>
                Usage / Application
                <input value={draft.usage} onChange={(e) => setDraft({ ...draft, usage: e.target.value })} />
              </label>
              <label>
                Packaging Size
                <input value={draft.packagingSize} onChange={(e) => setDraft({ ...draft, packagingSize: e.target.value })} />
              </label>
            </div>

            <fieldset className="ad-fs">
              <legend>Other details (Form, Brand, Packaging Type…)</legend>
              {draft.specs.map((s, i) => (
                <div className="ad-spec" key={i}>
                  <input
                    placeholder="Label"
                    value={s.label}
                    onChange={(e) => setDraft({ ...draft, specs: draft.specs.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)) })}
                  />
                  <input
                    placeholder="Value"
                    value={s.value}
                    onChange={(e) => setDraft({ ...draft, specs: draft.specs.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)) })}
                  />
                  <button type="button" className="ad-btn ad-sm ad-danger" onClick={() => setDraft({ ...draft, specs: draft.specs.filter((_, j) => j !== i) })}>✕</button>
                </div>
              ))}
              <button type="button" className="ad-btn ad-sm ad-ghost" onClick={() => setDraft({ ...draft, specs: [...draft.specs, { label: '', value: '' }] })}>
                + Add row
              </button>
            </fieldset>

            <label>
              Description
              <textarea rows={5} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
            </label>

            <fieldset className="ad-fs">
              <legend>Images (up to 4 · JPG, PNG, WEBP, GIF, AVIF · max 5 MB each)</legend>
              <div className="ad-slots">
                {Array.from({ length: SLOTS }, (_, i) => {
                  const existing = !removed[i] && draft.images[i] ? '/uploads/' + draft.images[i] : '';
                  const shownImg = previews[i] || existing;
                  return (
                    <div className="ad-slot" key={i}>
                      <div className="ad-slotimg">{shownImg ? <img src={shownImg} alt="" /> : <span>Image {i + 1}</span>}</div>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                        onChange={(e) => {
                          const f = e.target.files?.[0] || null;
                          setFiles((a) => a.map((x, j) => (j === i ? f : x)));
                          setRemoved((a) => a.map((x, j) => (j === i ? false : x)));
                        }}
                      />
                      {(previews[i] || existing) && (
                        <button
                          type="button"
                          className="ad-btn ad-sm ad-danger"
                          onClick={() => {
                            setFiles((a) => a.map((x, j) => (j === i ? null : x)));
                            setRemoved((a) => a.map((x, j) => (j === i ? true : x)));
                          }}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </fieldset>

            <SeoFields
              key={draft.id || 'new'}
              value={draft}
              autoTitle={draft.title ? draft.title + ' – Saku Gums Industries' : undefined}
              onChange={(patch) => setDraft((d) => (d ? { ...d, ...patch } : d))}
            />

            <fieldset className="ad-fs">
              <legend>Brochure PDF</legend>
              <label>
                Upload your own PDF (optional, max 15 MB; otherwise one is generated automatically){draft.pdfFile && !removePdf && !pdf ? ' — one is already uploaded' : ''}
                <input type="file" accept="application/pdf" onChange={(e) => { setPdf(e.target.files?.[0] || null); setRemovePdf(false); }} />
              </label>
              {draft.pdfFile && !removePdf && !pdf && (
                <div className="ad-row">
                  <a href={'/uploads/' + draft.pdfFile} target="_blank">View uploaded PDF</a>
                  <button type="button" className="ad-btn ad-sm ad-danger" onClick={() => setRemovePdf(true)}>Remove uploaded PDF</button>
                </div>
              )}
            </fieldset>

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
