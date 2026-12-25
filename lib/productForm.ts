import { IMAGE_SLOTS, type Product, type Spec } from './products';
import { removeImage, saveImage, savePdf, slugify } from './storage';

const str = (v: FormDataEntryValue | null, max = 5000) => String(v ?? '').trim().slice(0, max);

/** A typed slug must be free; an automatic one gets -2, -3 ... when the title repeats. */
export function pickSlug(wanted: string, title: string, list: Product[], ownId?: string) {
  const taken = (s: string) => list.some((p) => p.slug === s && p.id !== ownId);
  if (wanted.trim()) {
    const slug = slugify(wanted).slice(0, 120);
    if (taken(slug)) throw new Error('Another product already uses the slug "' + slug + '".');
    return slug;
  }
  const base = slugify(title).slice(0, 120);
  let slug = base;
  for (let n = 2; taken(slug); n++) slug = base + '-' + n;
  return slug;
}

/**
 * Applies the admin form to a product. Newly stored files are returned in `created`
 * (delete them if the save fails) and replaced/removed old files in `obsolete`
 * (delete them after the save succeeded).
 */
export async function applyProductForm(form: FormData, base: Product) {
  const created: string[] = [];
  const obsolete: string[] = [];
  try {
    const p: Product = { ...base, images: [...base.images], specs: [...base.specs] };
    p.title = str(form.get('title'), 200);
    if (!p.title) throw new Error('Product title is required');
    p.categoryId = str(form.get('categoryId'), 50);
    p.price = str(form.get('price'), 20).replace(/[^\d.]/g, '');
    p.unit = str(form.get('unit'), 30);
    p.usage = str(form.get('usage'), 200);
    p.packagingSize = str(form.get('packagingSize'), 200);
    p.description = str(form.get('description'), 5000);
    p.tagline = str(form.get('tagline'), 160);
    p.shortDescription = str(form.get('shortDescription'), 400);
    p.seoTitle = str(form.get('seoTitle'), 120);
    p.seoDescription = str(form.get('seoDescription'), 320);
    p.seoKeywords = str(form.get('seoKeywords'), 300);
    p.pdfUrl = str(form.get('pdfUrl'), 500);
    if (p.pdfUrl && !/^https?:\/\//i.test(p.pdfUrl)) throw new Error('PDF link must start with http:// or https://');

    let specs: Spec[] = [];
    try {
      const raw = JSON.parse(str(form.get('specs'), 20000) || '[]');
      if (Array.isArray(raw)) {
        specs = raw
          .map((s) => ({ label: String(s?.label ?? '').trim().slice(0, 100), value: String(s?.value ?? '').trim().slice(0, 500) }))
          .filter((s) => s.label && s.value)
          .slice(0, 40);
      }
    } catch {
      throw new Error('Specifications are invalid');
    }
    p.specs = specs;

    // brochure PDF
    const pdf = form.get('pdf');
    if (pdf instanceof File && pdf.size > 0) {
      const name = await savePdf(pdf);
      created.push(name);
      if (p.pdfFile) obsolete.push(p.pdfFile);
      p.pdfFile = name;
    } else if (form.get('removePdf') === '1' && p.pdfFile) {
      obsolete.push(p.pdfFile);
      p.pdfFile = '';
    }

    // 4 image slots
    for (let i = 0; i < IMAGE_SLOTS; i++) {
      const f = form.get('image' + i);
      if (f instanceof File && f.size > 0) {
        const name = await saveImage(f);
        created.push(name);
        if (p.images[i]) obsolete.push(p.images[i]);
        p.images[i] = name;
      } else if (form.get('removeImage' + i) === '1' && p.images[i]) {
        obsolete.push(p.images[i]);
        p.images[i] = '';
      }
    }
    while (p.images.length < IMAGE_SLOTS) p.images.push('');
    p.images = p.images.slice(0, IMAGE_SLOTS);
    return { product: p, created, obsolete };
  } catch (e) {
    await Promise.all(created.map(removeImage));
    throw e;
  }
}
