'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

type Enq = {
  id: string; name: string; phone: string; message: string; product: string; email: string;
  company: string; country: string; quantity: string; file: string; fileName: string; createdAt: string;
};

export default function Enquiries() {
  const [list, setList] = useState<Enq[] | null>(null);
  const [login, setLogin] = useState(false);

  const load = useCallback(async () => {
    const r = await fetch('/api/admin/enquiries', { cache: 'no-store' });
    if (r.status === 401) return setLogin(true);
    setList(await r.json());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function del(e: Enq) {
    if (!confirm('Delete the enquiry from "' + e.name + '"? This cannot be undone.')) return;
    await fetch('/api/admin/enquiries/' + e.id, { method: 'DELETE' });
    load();
  }

  if (login) return <div className="ad-center"><Link className="ad-btn" href="/admin">Go to login</Link></div>;
  if (!list) return <div className="ad-center">Loading…</div>;

  return (
    <div className="ad-wrap">
      <header className="ad-top">
        <div>
          <h1>Enquiries</h1>
          <span>{list.length} total</span>
        </div>
      </header>
      <div className="ad-card" style={{ padding: 0, overflowX: 'auto' }}>
        <table className="ad-table">
          <thead><tr><th>Date</th><th>Name / Number</th><th>Product</th><th>Message</th><th>PDF</th><th></th></tr></thead>
          <tbody>
            {list.map((e) => (
              <tr key={e.id}>
                <td style={{ whiteSpace: 'nowrap' }}>{new Date(e.createdAt).toLocaleString('en-IN')}</td>
                <td>
                  <strong>{e.name}</strong>
                  <div><a href={'tel:' + e.phone}>{e.phone}</a></div>
                  <small>{[e.email, e.company, e.country].filter(Boolean).join(' · ')}</small>
                </td>
                <td>{e.product || '—'}{e.quantity && <div><small>Qty: {e.quantity}</small></div>}</td>
                <td style={{ maxWidth: 320, whiteSpace: 'pre-wrap' }}>{e.message || '—'}</td>
                <td>{e.file ? <a href={'/api/admin/enquiries/' + e.id}>Download</a> : '—'}</td>
                <td><button className="ad-btn ad-sm ad-danger" onClick={() => del(e)}>Delete</button></td>
              </tr>
            ))}
            {!list.length && <tr><td colSpan={6} style={{ padding: 20 }}>No enquiries yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
