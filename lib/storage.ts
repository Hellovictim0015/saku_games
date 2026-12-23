import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

// Both live in the project ROOT (not in /public).
export const UPLOAD_DIR = path.join(process.cwd(), 'uploads');
const DATA_FILE = path.join(process.cwd(), 'data', 'categories.json');

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  count: number; // product count shown in the sidebar, e.g. (22)
  image: string; // file name inside /uploads, '' if none
  order: number;
  createdAt: string;
};

export const IMAGE_TYPES: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  avif: 'image/avif',
};
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_PDF_BYTES = 15 * 1024 * 1024;

export function slugify(s: string) {
  return (
    s
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'category'
  );
}

// serialise writes so two requests can't clobber each other
let queue: Promise<unknown> = Promise.resolve();
export function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => undefined);
  return run;
}

export async function readCategories(): Promise<Category[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const list = JSON.parse(raw) as Category[];
    return list.sort((a, b) => a.order - b.order);
  } catch {
    return [];
  }
}

export async function writeCategories(list: Category[]) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  const tmp = DATA_FILE + '.tmp';
  await fs.writeFile(tmp, JSON.stringify(list, null, 2), 'utf8');
  await fs.rename(tmp, DATA_FILE);
}

export function uniqueSlug(base: string, list: Category[], ignoreId?: string) {
  let slug = base;
  let n = 2;
  while (list.some((c) => c.slug === slug && c.id !== ignoreId)) slug = base + '-' + n++;
  return slug;
}

export function newId() {
  return crypto.randomBytes(6).toString('hex');
}

/** Validates and stores an uploaded image in /uploads. Returns the stored file name. */
export async function saveImage(file: File): Promise<string> {
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  if (!IMAGE_TYPES[ext] || !file.type.startsWith('image/') || file.type === 'image/svg+xml') {
    throw new Error('Only JPG, PNG, WEBP, GIF or AVIF images are allowed.');
  }
  if (file.size > MAX_IMAGE_BYTES) throw new Error('Image must be 5 MB or smaller.');
  const buf = Buffer.from(await file.arrayBuffer());
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const name = Date.now().toString(36) + '-' + crypto.randomBytes(5).toString('hex') + '.' + ext;
  await fs.writeFile(path.join(UPLOAD_DIR, name), buf);
  return name;
}

export async function removeImage(name: string) {
  if (!name || name !== path.basename(name)) return;
  await fs.unlink(path.join(UPLOAD_DIR, name)).catch(() => undefined);
}

export function publicCategory(c: Category) {
  return { ...c, imageUrl: c.image ? '/uploads/' + c.image : '' };
}

/** Validates and stores an uploaded PDF in /uploads. Returns the stored file name. */
export async function savePdf(file: File): Promise<string> {
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  if (ext !== 'pdf' || (file.type && file.type !== 'application/pdf')) throw new Error('Only PDF files are allowed for the brochure.');
  if (file.size > MAX_PDF_BYTES) throw new Error('PDF must be 15 MB or smaller.');
  const buf = Buffer.from(await file.arrayBuffer());
  if (buf.subarray(0, 5).toString() !== '%PDF-') throw new Error('That file is not a valid PDF.');
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const name = Date.now().toString(36) + '-' + crypto.randomBytes(5).toString('hex') + '.pdf';
  await fs.writeFile(path.join(UPLOAD_DIR, name), buf);
  return name;
}
