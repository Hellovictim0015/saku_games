import fs from 'fs/promises';
import path from 'path';
import { readCategories, type Category } from './storage';

const FILE = path.join(process.cwd(), 'data', 'products.json');

export type Spec = { label: string; value: string };

export type Product = {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  price: string; // numeric text, '' = "Get latest price"
  unit: string; // Kg, Piece ...
  usage: string; // Usage/Application
  packagingSize: string;
  description: string;
  specs: Spec[]; // any other rows (Form, Brand, Color ...)
  pdfUrl: string; // external brochure link
  pdfFile: string; // uploaded brochure (file name inside /uploads)
  tagline?: string;
  shortDescription?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  images: string[]; // always 4 slots; '' = empty slot (file names inside /uploads)
  order: number;
  createdAt: string;
};

export const IMAGE_SLOTS = 4;

export async function readProducts(): Promise<Product[]> {
  try {
    const list = JSON.parse(await fs.readFile(FILE, 'utf8')) as Product[];
    return list.sort((a, b) => a.order - b.order);
  } catch {
    return [];
  }
}

export async function writeProducts(list: Product[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = FILE + '.tmp';
  await fs.writeFile(tmp, JSON.stringify(list, null, 2), 'utf8');
  await fs.rename(tmp, FILE);
}

export function productView(p: Product) {
  const imgs = p.images.filter(Boolean).map((f) => '/uploads/' + f);
  return {
    ...p,
    imageUrls: imgs,
    // only brochures uploaded from the admin panel are offered; no external redirects
    pdfLink: p.pdfFile ? '/uploads/' + p.pdfFile : '',
  };
}

export type ProductView = ReturnType<typeof productView>;

/** Products grouped by category (category order), skipping empty categories. */
export async function groupedProducts(): Promise<{ category: Category; products: ProductView[] }[]> {
  const [cats, prods] = await Promise.all([readCategories(), readProducts()]);
  return cats
    .map((category) => ({
      category,
      products: prods.filter((p) => p.categoryId === category.id).map(productView),
    }))
    .filter((g) => g.products.length);
}
