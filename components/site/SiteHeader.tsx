'use client';

import { useState } from 'react';
import Header from '@/components/sections/Header';
import type { CatalogCat } from '@/lib/catalog';

// The home page navbar, reused on every other public page.
export default function SiteHeader({ catalog }: { catalog: CatalogCat[] }) {
  const [menu, setMenu] = useState(false);
  return <Header base="/" catalog={catalog} v={{ menuOpen: menu, toggleMenu: () => setMenu(!menu), closeMenu: () => setMenu(false) }} />;
}
