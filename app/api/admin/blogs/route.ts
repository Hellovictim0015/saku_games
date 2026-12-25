import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { postFromForm, readPosts, writePosts } from '@/lib/blog';
import { newId, removeImage, withLock } from '@/lib/storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function GET() {
  if (!(await isAdmin())) return fail('Unauthorized', 401);
  return NextResponse.json(await readPosts());
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return fail('Unauthorized', 401);
  const form = await req.formData().catch(() => null);
  if (!form) return fail('Invalid form data');
  try {
    const post = await withLock(async () => {
      const list = await readPosts();
      const { post, newCover } = await postFromForm(form, list);
      post.id = newId();
      try {
        await writePosts([post, ...list]);
      } catch (e) {
        await removeImage(newCover);
        throw e;
      }
      return post;
    });
    return NextResponse.json(post, { status: 201 });
  } catch (e) {
    return fail(e instanceof Error ? e.message : 'Failed to save');
  }
}
