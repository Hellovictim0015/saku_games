import fs from 'fs/promises';
import path from 'path';
import { IMAGE_TYPES, UPLOAD_DIR } from '@/lib/storage';

export const runtime = 'nodejs';

// Serves files from the root-level /uploads folder (it is NOT inside /public).
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path: parts } = await params;
  if (parts.length !== 1) return new Response('Not found', { status: 404 });
  const name = parts[0];
  const ext = name.split('.').pop()?.toLowerCase() || '';
  const type = IMAGE_TYPES[ext] || (ext === 'pdf' ? 'application/pdf' : '');
  if (!type || name !== path.basename(name)) return new Response('Not found', { status: 404 });
  try {
    const data = await fs.readFile(path.join(UPLOAD_DIR, name));
    return new Response(new Uint8Array(data), {
      headers: {
        'Content-Type': type,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
