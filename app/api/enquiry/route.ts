import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { PRIVATE_DIR, readEnquiries, writeEnquiries, type Enquiry } from '@/lib/enquiries';
import { newId, withLock } from '@/lib/storage';

export const runtime = 'nodejs';

const MAX_PDF = 10 * 1024 * 1024;
const hits = new Map<string, number[]>();
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  if (Number(req.headers.get('content-length') || 0) > MAX_PDF + 100_000) return bad('PDF must be 10 MB or smaller.', 413);
  const ip = req.headers.get('x-forwarded-for') || 'local';
  const recent = (hits.get(ip) || []).filter((t) => t > Date.now() - 10 * 60_000);
  if (recent.length >= 5) return bad('Too many enquiries. Please try again in a few minutes.', 429);

  const form = await req.formData().catch(() => null);
  if (!form) return bad('Invalid form data');
  const get = (k: string, max: number) => String(form.get(k) ?? '').trim().slice(0, max);
  if (get('website', 100)) return NextResponse.json({ ok: true }); // honeypot: bots fill hidden fields

  const name = get('name', 100);
  const phone = get('phone', 25);
  if (!name) return bad('Please enter your name.');
  if (!/^\+?[\d\s\-()]{7,20}$/.test(phone)) return bad('Please enter a valid phone number.');

  let file = '';
  let fileName = '';
  const pdf = form.get('pdf');
  if (pdf instanceof File && pdf.size > 0) {
    if (pdf.size > MAX_PDF) return bad('PDF must be 10 MB or smaller.');
    const buf = Buffer.from(await pdf.arrayBuffer());
    if (!pdf.name.toLowerCase().endsWith('.pdf') || buf.subarray(0, 5).toString() !== '%PDF-') return bad('Only PDF files are allowed.');
    await fs.mkdir(PRIVATE_DIR, { recursive: true });
    file = crypto.randomBytes(10).toString('hex') + '.pdf';
    fileName = pdf.name.slice(-120);
    await fs.writeFile(path.join(PRIVATE_DIR, file), buf);
  }

  const enquiry: Enquiry = {
    id: newId(), name, phone, file, fileName,
    message: get('message', 3000),
    product: get('product', 200),
    email: get('email', 150),
    company: get('company', 150),
    country: get('country', 60),
    quantity: get('quantity', 100),
    createdAt: new Date().toISOString(),
  };
  await withLock(async () => writeEnquiries([enquiry, ...(await readEnquiries())]));
  hits.set(ip, [...recent, Date.now()]);
  return NextResponse.json({ ok: true }, { status: 201 });
}
