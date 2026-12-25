import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { saveImage } from '@/lib/storage';

export const runtime = 'nodejs';

// Pictures inserted inside an article by the editor.
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const file = (await req.formData().catch(() => null))?.get('image');
  if (!(file instanceof File)) return NextResponse.json({ error: 'No image' }, { status: 400 });
  try {
    return NextResponse.json({ url: '/uploads/' + (await saveImage(file)) });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Upload failed' }, { status: 400 });
  }
}
