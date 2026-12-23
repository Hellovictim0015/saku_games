import { NextResponse } from 'next/server';
import { groupedProducts } from '@/lib/products';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Public: all products grouped by category.
export async function GET() {
  const groups = await groupedProducts();
  return NextResponse.json(
    groups.map((g) => ({
      category: { id: g.category.id, name: g.category.name, slug: g.category.slug },
      products: g.products,
    })),
  );
}
