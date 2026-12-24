import { readProducts } from './products';
import { readCategories } from './storage';

export type CatalogCat = { name: string; slug: string; image: string; count: number; items: string; products: { title: string; slug: string }[] };

// bundled artwork used until a category image is uploaded from the admin panel
const FALLBACK: Record<string, string> = {
  'textile-printing-chemicals-and-auxiliaries': '/images/cat-printing.webp',
  'textile-chemicals': '/images/cat-chemicals.webp',
  'textile-auxiliaries': '/images/cat-auxiliaries.webp',
  'textile-softeners': '/images/cat-softeners.webp',
  'dyeing-auxiliaries': '/images/cat-dyeing.webp',
  'finishing-chemicals': '/images/cat-finishing.webp',
  'chemical-binders': '/images/cat-binders.webp',
  'pretreatment-auxiliaries': '/images/cat-pretreatment.webp',
};

export async function getCatalog(): Promise<CatalogCat[]> {
  const [cats, prods] = await Promise.all([readCategories(), readProducts()]);
  return cats.map((c) => {
    const own = prods.filter((p) => p.categoryId === c.id);
    const first = own.find((p) => p.images[0]);
    return {
      name: c.name,
      slug: c.slug,
      image: c.image ? '/uploads/' + c.image : FALLBACK[c.slug] || (first ? '/uploads/' + first.images[0] : ''),
      count: own.length,
      products: own.map((p) => ({ title: p.title, slug: p.slug })),
      items: c.description || own.slice(0, 3).map((p) => p.title).join(', '),
    };
  });
}
