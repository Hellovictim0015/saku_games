'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const MENU = [
  { href: '/admin', label: 'Categories', icon: 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z' },
  { href: '/admin/products', label: 'Products', icon: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10' },
  { href: '/admin/blog', label: 'Blog', icon: 'M5 3h11l3 3v15H5zM8 9h8M8 13h8M8 17h5' },
  { href: '/admin/enquiries', label: 'Enquiries', icon: 'M2 5h20v14H2zM2 6l10 7 10-7' },
  { href: '/admin/settings', label: 'Settings', icon: 'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4' },
];

export default function AdminSidebar() {
  const path = usePathname();
  const router = useRouter();
  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin');
    router.refresh();
    setTimeout(() => window.location.reload(), 50);
  }
  return (
    <aside className="ad-side">
      <div className="ad-brand">
        <img src="/images/logo-sg.png" alt="" />
        <span>Saku Admin</span>
      </div>
      <nav>
        {MENU.map((m) => (
          <Link key={m.href} href={m.href} className={path === m.href ? 'on' : ''}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d={m.icon} /></svg>
            {m.label}
          </Link>
        ))}
      </nav>
      <div className="ad-sidefoot">
        <a href="/" target="_blank">View website ↗</a>
        <button type="button" onClick={logout}>Log out</button>
      </div>
    </aside>
  );
}
