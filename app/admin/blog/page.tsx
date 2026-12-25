'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import SeoFields from '@/components/site/SeoFields';
import RichEditor from '@/components/site/RichEditor';
import '@/app/blog.css';

type Post = { id: string; title: string; slug: string; excerpt: string; content: string; cover: string; published: boolean; createdAt: string; seoTitle?: string; seoDescription?: string; seoKeywords?: string };
const EMPTY: Post = { id: '', title: '', slug: '', excerpt: '', content: '', cover: '', published: true, createdAt: '' };

export default function AdminBlog() {
  const [list, setList] = useState<Post[] | null>(null);
  const [login, setLogin] = useState(false);
  const [edit, setEdit] = useState<Post | null>(null);
  const [html, setHtml] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const load = useCallback(async () => {
    const r = await fetch('/api/admin/blogs', { cache: 'no-store' });
    if (r.status === 401) return setLogin(true);
    setList(await r.json());
  }, []);
  useEffect(() => { load(); }, [load]);

  function open(p: Post) {
    setEdit(p);
    setHtml(p.content);
    setErr('');
  }

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set('content', html);
    setBusy(true);
    setErr('');
    const r = await fetch('/api/admin/blogs' + (edit!.id ? '/' + edit!.id : ''), { method: edit!.id ? 'PUT' : 'POST', body: fd }).catch(() => null);
    setBusy(false);
    if (!r?.ok) return setErr((await r?.json().catch(() => null))?.error || 'Could not save. Please try again.');
    setEdit(null);
    load();
  }

  async function del(p: Post) {
    if (!confirm('Delete the post "' + p.title + '"? This cannot be undone.')) return;
    await fetch('/api/admin/blogs/' + p.id, { method: 'DELETE' });
    load();
  }

  if (login) return <div className="ad-center"><Link className="ad-btn" href="/admin">Go to login</Link></div>;
  if (!list) return <div className="ad-center">Loading…</div>;

  if (edit)
    return (
      <div className="ad-wrap">
        <header className="ad-top">
          <h1>{edit.id ? 'Edit post' : 'New post'}</h1>
          <button type="button" className="ad-btn ad-ghost" onClick={() => confirm('Leave without saving?') && setEdit(null)}>← Back</button>
        </header>
        <form onSubmit={save} className="ad-settings">
          <section className="ad-card ad-form-block">
            <label>Title<input name="title" required maxLength={200} defaultValue={edit.title} /></label>
            <label>Short summary (optional)<textarea name="excerpt" rows={2} maxLength={300} defaultValue={edit.excerpt} /></label>
            <label>Cover image (optional, max 5 MB)<input type="file" name="cover" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" /></label>
            {edit.cover && (
              <div className="ad-prev">
                <img src={'/uploads/' + edit.cover} alt="" />
                <label className="ad-check"><input type="checkbox" name="removeCover" value="1" /> Remove cover</label>
              </div>
            )}
          </section>
          <section className="ad-card ad-form-block">
            <h2>Article</h2>
            <RichEditor key={edit.id || 'new'} initial={edit.content} onChange={setHtml} />
          </section>
          <section className="ad-card ad-form-block">
            <SeoFields key={edit.id || 'new'} value={edit} />
          </section>
          <div className="ad-savebar">
            <label className="ad-check"><input type="checkbox" name="published" value="1" defaultChecked={edit.published} /> Show on website</label>
            <button className="ad-btn" disabled={busy}>{busy ? 'Saving…' : 'Save post'}</button>
            {err && <span role="alert" className="ad-err">{err}</span>}
          </div>
        </form>
      </div>
    );

  return (
    <div className="ad-wrap">
      <header className="ad-top">
        <div>
          <h1>Blog</h1>
          <span>{list.length} posts</span>
        </div>
        <button type="button" className="ad-btn" onClick={() => open(EMPTY)}>+ New post</button>
      </header>
      <div className="ad-card" style={{ padding: 0, overflowX: 'auto' }}>
        <table className="ad-table">
          <thead><tr><th>Date</th><th>Title</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id}>
                <td style={{ whiteSpace: 'nowrap' }}>{new Date(p.createdAt).toLocaleDateString('en-IN')}</td>
                <td>{p.published ? <a href={'/blog/' + p.slug} target="_blank">{p.title}</a> : p.title}</td>
                <td>{p.published ? 'Published' : 'Draft'}</td>
                <td>
                  <div className="ad-row">
                    <button type="button" className="ad-btn ad-sm ad-ghost" onClick={() => open(p)}>Edit</button>
                    <button type="button" className="ad-btn ad-sm ad-danger" onClick={() => del(p)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {!list.length && <tr><td colSpan={4} style={{ padding: 20 }}>No posts yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
