'use client';

/* eslint-disable @next/next/no-img-element */
import { useState } from 'react';

export type SmGroup = {
  name: string;
  slug: string;
  products: { title: string; slug: string; price: string; image: string }[];
};

export default function SitemapBrowser({ groups }: { groups: SmGroup[] }) {
  const [q, setQ] = useState('');
  const term = q.trim().toLowerCase();
  const shown = groups
    .map((g) => ({
      ...g,
      products: !term || g.name.toLowerCase().includes(term) ? g.products : g.products.filter((p) => p.title.toLowerCase().includes(term)),
    }))
    .filter((g) => g.products.length);
  const found = shown.reduce((n, g) => n + g.products.length, 0);

  return (
    <div className="sm">
      <aside className="sm-side">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" aria-label="Search products" />
        <nav aria-label="Categories">
          {shown.map((g) => (
            <a key={g.slug} href={'#' + g.slug}>
              <span>{g.name}</span>
              <b>{g.products.length}</b>
            </a>
          ))}
        </nav>
      </aside>
      <div className="sm-main">
        {term && <p className="sm-found">{found} result{found === 1 ? '' : 's'} for “{q.trim()}”</p>}
        {shown.map((g, i) => (
          <section className="sm-card" key={g.slug} id={g.slug}>
            <header>
              <span className="sm-no">{String(i + 1).padStart(2, '0')}</span>
              <h2><a href={'/category/' + g.slug}>{g.name}</a></h2>
              <a className="sm-all" href={'/category/' + g.slug}>View category →</a>
            </header>
            <ul>
              {g.products.map((p) => (
                <li key={p.slug}>
                  <a href={'/products/' + p.slug}>
                    <span className="sm-img">{p.image && <img src={p.image} alt="" loading="lazy" />}</span>
                    <span className="sm-txt">
                      <strong>{p.title}</strong>
                      <em>{p.price || 'Price on request'}</em>
                    </span>
                    <span className="sm-arrow" aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {!shown.length && <div className="sm-card sm-empty">No products match your search.</div>}
      </div>
    </div>
  );
}
