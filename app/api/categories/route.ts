import { NextResponse } from 'next/server';
import { publicCategory, readCategories } from '@/lib/storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Public list for the website.
export async function GET() {
  const list = await readCategories();
  return NextResponse.json(list.map(publicCategory));
}
