import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { readProducts } from '@/lib/products';
import {
  publicCategory, readCategories, removeImage, saveImage, slugify, uniqueSlug, withLock, writeCategories,
} from '@/lib/storage';

export const runtime = 'nodejs';

type Ctx = { params: Promise<{ id: string }> };
const unauthorized = () => NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
const notFound = () => NextResponse.json({ error: 'Category not found' }, { status: 404 });

export async function PUT(req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
  const name = String(form.get('name') || '').trim();
  if (!name) return NextResponse.json({ error: 'Category name is required' }, { status: 400 });
  const file = form.get('image');
  const removeFlag = form.get('removeImage') === '1';

  try {
    const updated = await withLock(async () => {
      const list = await readCategories();
      const cat = list.find((c) => c.id === id);
      if (!cat) return null;
      const oldImage = cat.image;
      let image = oldImage;
      if (file instanceof File && file.size > 0) image = await saveImage(file);
      else if (removeFlag) image = '';
      if (name !== cat.name) cat.slug = uniqueSlug(slugify(name), list, cat.id);
      cat.name = name;
      cat.description = String(form.get('description') || '').trim();
      cat.count = Math.max(0, parseInt(String(form.get('count') || '0'), 10) || 0);
      cat.image = image;
      try {
        await writeCategories(list);
      } catch (e) {
        if (image !== oldImage) await removeImage(image);
        throw e;
      }
      if (image !== oldImage) await removeImage(oldImage);
      return cat;
    });
    return updated ? NextResponse.json(publicCategory(updated)) : notFound();
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Failed to save' }, { status: 400 });
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;
  const used = (await readProducts()).filter((p) => p.categoryId === id).length;
  if (used) return NextResponse.json({ error: 'This category has ' + used + ' product(s). Move or delete them first.' }, { status: 400 });
  const removed = await withLock(async () => {
    const list = await readCategories();
    const cat = list.find((c) => c.id === id);
    if (!cat) return false;
    await writeCategories(list.filter((c) => c.id !== id));
    await removeImage(cat.image);
    return true;
  });
  return removed ? NextResponse.json({ ok: true }) : notFound();
}
