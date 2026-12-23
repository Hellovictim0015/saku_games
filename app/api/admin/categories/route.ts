import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import {
  newId, publicCategory, readCategories, removeImage, saveImage, slugify, uniqueSlug, withLock, writeCategories,
  type Category,
} from '@/lib/storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const unauthorized = () => NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

export async function GET() {
  if (!(await isAdmin())) return unauthorized();
  const list = await readCategories();
  return NextResponse.json(list.map(publicCategory));
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return unauthorized();
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
  const name = String(form.get('name') || '').trim();
  if (!name) return NextResponse.json({ error: 'Category name is required' }, { status: 400 });
  const file = form.get('image');

  try {
    const created = await withLock(async () => {
      const list = await readCategories();
      let image = '';
      if (file instanceof File && file.size > 0) image = await saveImage(file);
      const cat: Category = {
        id: newId(),
        name,
        slug: uniqueSlug(slugify(name), list),
        description: String(form.get('description') || '').trim(),
        count: Math.max(0, parseInt(String(form.get('count') || '0'), 10) || 0),
        image,
        order: list.length ? Math.max(...list.map((c) => c.order)) + 1 : 1,
        createdAt: new Date().toISOString(),
      };
      try {
        await writeCategories([...list, cat]);
      } catch (e) {
        await removeImage(image);
        throw e;
      }
      return cat;
    });
    return NextResponse.json(publicCategory(created), { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Failed to save' }, { status: 400 });
  }
}
