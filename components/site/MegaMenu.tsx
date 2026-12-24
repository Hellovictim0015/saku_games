'use client';

/* eslint-disable @next/next/no-img-element */
import { useState } from 'react';
import type { CatalogCat } from '@/lib/catalog';

// Wide Products dropdown: categories (with counts) on the left, the hovered category's products on the right.
export default function MegaMenu({ catalog }: { catalog: CatalogCat[] }) {
  const [active, setActive] = useState(0);
  const cat = catalog[active] || catalog[0];
  const total = catalog.reduce((n, c) => n + c.count, 0);
  if (!cat) return null;

  return (
    <div className="mm">
      <div className="mm-cats">
        {catalog.map((c, i) => (
          <a key={c.slug} href={'/category/' + c.slug} className={i === active ? 'on' : ''} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
            {c.image ? <img src={c.image} alt="" /> : <i />}
            <span>{c.name}</span>
            <b>{c.count}</b>
          </a>
        ))}
      </div>
      <div className="mm-panel">
        <div className="mm-head">
          <div>
            <strong>{cat.name}</strong>
            <small>{cat.count} {cat.count === 1 ? 'product' : 'products'}</small>
          </div>
          <a href={'/category/' + cat.slug}>View all →</a>
        </div>
        <ul className="mm-list" key={cat.slug}>
          {cat.products.map((p) => (
            <li key={p.slug}>
              <a href={'/products/' + p.slug}>{p.title}</a>
            </li>
          ))}
        </ul>
        <a className="mm-foot" href="/products">
          <span>View complete product catalog · {total} products</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}
