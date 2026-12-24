import fs from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { PRIVATE_DIR, readEnquiries, writeEnquiries } from '@/lib/enquiries';
import { withLock } from '@/lib/storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Ctx = { params: Promise<{ id: string }> };
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

// download the customer's PDF
export async function GET(_req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return fail('Unauthorized', 401);
  const { id } = await params;
  const e = (await readEnquiries()).find((x) => x.id === id);
  if (!e?.file) return fail('Not found', 404);
  const data = await fs.readFile(path.join(PRIVATE_DIR, path.basename(e.file))).catch(() => null);
  if (!data) return fail('Not found', 404);
  return new Response(new Uint8Array(data), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': "attachment; filename*=UTF-8''" + encodeURIComponent(e.fileName || 'enquiry.pdf'),
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
    },
  });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return fail('Unauthorized', 401);
  const { id } = await params;
  const ok = await withLock(async () => {
    const list = await readEnquiries();
    const e = list.find((x) => x.id === id);
    if (!e) return false;
    await writeEnquiries(list.filter((x) => x.id !== id));
    if (e.file) await fs.unlink(path.join(PRIVATE_DIR, path.basename(e.file))).catch(() => undefined);
    return true;
  });
  return ok ? NextResponse.json({ ok: true }) : fail('Not found', 404);
}
