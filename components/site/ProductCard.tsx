/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import type { ProductView } from '@/lib/products';

export default function ProductCard({ p }: { p: ProductView }) {
  return (
    <div className="pc">
      <Link href={'/products/' + p.slug} className="pc-link">
        <span className="pc-img">{p.imageUrls[0] && <img src={p.imageUrls[0]} alt={p.title} loading="lazy" />}</span>
        <strong>{p.title}</strong>
        <em>{p.price ? '₹ ' + p.price + ' / ' + p.unit : 'Price on request'}</em>
      </Link>
      <a href="/#quote" data-quote={p.title} className="sp-cta pc-btn">Get a Quote</a>
    </div>
  );
}
