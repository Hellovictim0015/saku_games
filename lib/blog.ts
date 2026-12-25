import fs from 'fs/promises';
import path from 'path';
import sanitizeHtml from 'sanitize-html';
import { removeImage, saveImage, slugify } from './storage';

// Not tracked in git, so a deploy never overwrites posts written in the live admin panel.
const FILE = path.join(process.cwd(), 'data', 'blogs.json');

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string; // sanitised HTML
  cover: string; // file name inside /uploads, '' if none
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

export async function readPosts(): Promise<Post[]> {
  try {
    const list = JSON.parse(await fs.readFile(FILE, 'utf8')) as Post[];
    return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch (e) {
    // never treat a damaged file as empty, or the next save would wipe the posts
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw e;
  }
}

export async function writePosts(list: Post[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = FILE + '.tmp';
  await fs.writeFile(tmp, JSON.stringify(list, null, 2), 'utf8');
  await fs.rename(tmp, FILE);
}

export function cleanHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'br', 'hr', 'strong', 'em', 'u', 's', 'a', 'ul', 'ol', 'li', 'blockquote', 'code', 'pre', 'span', 'img'],
    allowedAttributes: { a: ['href', 'target', 'rel'], img: ['src', 'alt'], '*': ['style'] },
    allowedStyles: {
      '*': {
        color: [/^#[0-9a-f]{3,8}$/i, /^rgba?\([\d\s.,%]+\)$/i],
        'text-align': [/^(left|center|right|justify)$/],
      },
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    allowProtocolRelative: false,
    // only pictures uploaded to this website
    exclusiveFilter: (f) => f.tag === 'img' && !/^\/uploads\/[\w.-]+$/.test(f.attribs.src || ''),
    transformTags: { a: sanitizeHtml.simpleTransform('a', { target: '_blank', rel: 'noopener noreferrer' }) },
  });
}

export const plainText = (html: string) =>
  sanitizeHtml(html.replace(/<\/(p|h\d|li|blockquote)>/g, ' '), { allowedTags: [], allowedAttributes: {} }).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

export const postImages = (p: Post) => [p.cover, ...[...p.content.matchAll(/src="\/uploads\/([\w.-]+)"/g)].map((m) => m[1])].filter(Boolean);

/** Builds the next version of a post from the admin form; newCover is set when a file was stored. */
export async function postFromForm(form: FormData, list: Post[], old?: Post) {
  const title = String(form.get('title') || '').trim().slice(0, 200);
  if (!title) throw new Error('Title is required.');
  const content = cleanHtml(String(form.get('content') || ''));
  if (content.length > 200_000) throw new Error('The article is too long.');
  if (!plainText(content) && !content.includes('<img')) throw new Error('Write something in the article.');

  let slug = old?.slug || '';
  if (!slug) {
    const base = slugify(title).slice(0, 80);
    slug = base;
    for (let n = 2; list.some((p) => p.slug === slug); n++) slug = base + '-' + n;
  }

  let cover = old?.cover || '';
  let newCover = '';
  const file = form.get('cover');
  if (file instanceof File && file.size > 0) cover = newCover = await saveImage(file);
  else if (form.get('removeCover')) cover = '';

  const now = new Date().toISOString();
  const post: Post = {
    id: old?.id || '',
    title,
    slug,
    excerpt: String(form.get('excerpt') || '').trim().slice(0, 300) || plainText(content).slice(0, 160),
    content,
    cover,
    seoTitle: String(form.get('seoTitle') || '').trim().slice(0, 120),
    seoDescription: String(form.get('seoDescription') || '').trim().slice(0, 320),
    seoKeywords: String(form.get('seoKeywords') || '').trim().slice(0, 300),
    published: form.get('published') === '1',
    createdAt: old?.createdAt || now,
    updatedAt: now,
  };
  return { post, newCover };
}

/** Deletes pictures of a removed or edited post that no remaining post uses. */
export async function dropUnused(before: Post, list: Post[]) {
  const used = new Set(list.flatMap(postImages));
  for (const f of postImages(before)) if (!used.has(f)) await removeImage(f);
}
