import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { dropUnused, postFromForm, readPosts, writePosts } from '@/lib/blog';
import { removeImage, withLock } from '@/lib/storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });
type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return fail('Unauthorized', 401);
  const { id } = await params;
  const form = await req.formData().catch(() => null);
  if (!form) return fail('Invalid form data');
  try {
    return await withLock(async () => {
      const list = await readPosts();
      const old = list.find((p) => p.id === id);
      if (!old) return fail('Post not found', 404);
      const { post, newCover } = await postFromForm(form, list, old);
      const next = list.map((p) => (p.id === id ? post : p));
      try {
        await writePosts(next);
      } catch (e) {
        await removeImage(newCover);
        throw e;
      }
      await dropUnused(old, next);
      return NextResponse.json(post);
    });
  } catch (e) {
    return fail(e instanceof Error ? e.message : 'Failed to save');
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return fail('Unauthorized', 401);
  const { id } = await params;
  return withLock(async () => {
    const list = await readPosts();
    const old = list.find((p) => p.id === id);
    if (!old) return fail('Post not found', 404);
    const next = list.filter((p) => p.id !== id);
    await writePosts(next);
    await dropUnused(old, next);
    return NextResponse.json({ ok: true });
  });
}
