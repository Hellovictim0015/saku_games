import fs from 'fs/promises';
import path from 'path';
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import sharp from 'sharp';
import type { Product } from './products';
import { readSettings } from './settings';
import { UPLOAD_DIR } from './storage';

const W = 595.28; // A4
const H = 841.89;
const M = 40;
const NAVY = rgb(0.043, 0.106, 0.2);
const BLUE = rgb(0.043, 0.435, 0.847);
const PALE = rgb(0.945, 0.965, 0.995);
const LINE = rgb(0.86, 0.9, 0.95);
const GREY = rgb(0.32, 0.38, 0.48);
const WHITE = rgb(1, 1, 1);

// The built-in PDF fonts only cover Latin-1, so swap or drop anything else.
function clean(s: string) {
  return String(s || '')
    .replace(/₹\s?/g, 'Rs. ')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/…/g, '...')
    .replace(/\s+/g, ' ')
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, '')
    .trim();
}

function wrap(text: string, font: PDFFont, size: number, max: number) {
  const lines: string[] = [];
  let line = '';
  for (let word of clean(text).split(' ')) {
    // break words that are wider than the column
    while (font.widthOfTextAtSize(word, size) > max) {
      let n = word.length - 1;
      while (n > 1 && font.widthOfTextAtSize(word.slice(0, n), size) > max) n--;
      if (line) lines.push(line);
      lines.push(word.slice(0, n));
      line = '';
      word = word.slice(n);
    }
    const next = line ? line + ' ' + word : word;
    if (font.widthOfTextAtSize(next, size) > max) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

// any stored format (webp, avif, gif...) becomes a JPEG the PDF can embed
async function toJpeg(file: string, size: number) {
  try {
    return await sharp(file).rotate().resize(size, size, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#ffffff' }).jpeg({ quality: 84 }).toBuffer();
  } catch {
    return null;
  }
}

// Normal layout first; products with long specifications are re-laid out tighter to stay on one page.
export async function productPdf(p: Product, category: string) {
  const normal = await build(p, category, false);
  if (normal.getPageCount() === 1) return normal.save();
  return (await build(p, category, true)).save();
}

async function build(p: Product, category: string, tight: boolean) {
  const { phone, email } = await readSettings();
  const doc = await PDFDocument.create();
  doc.setTitle(clean(p.title) + ' - Saku Gums Industries');
  doc.setAuthor('Saku Gums Industries');
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const logoBytes = await fs.readFile(path.join(process.cwd(), 'public', 'images', 'logo-sg.png')).catch(() => null);
  const logo = logoBytes ? await doc.embedPng(logoBytes) : null;

  let page!: PDFPage;
  let y = 0;
  const text = (s: string, x: number, yy: number, size: number, f = font, color = NAVY) => page.drawText(clean(s), { x, y: yy, size, font: f, color });

  function newPage() {
    page = doc.addPage([W, H]);
    // header band
    page.drawRectangle({ x: 0, y: H - 100, width: W, height: 100, color: NAVY });
    page.drawRectangle({ x: 0, y: H - 104, width: W, height: 4, color: BLUE });
    if (logo) {
      page.drawRectangle({ x: M, y: H - 82, width: 92, height: 64, color: WHITE });
      const s = logo.scaleToFit(80, 54);
      page.drawImage(logo, { x: M + 46 - s.width / 2, y: H - 50 - s.height / 2, width: s.width, height: s.height });
    }
    text('SAKU GUMS INDUSTRIES', M + 108, H - 48, 19, bold, WHITE);
    text('Manufacturer & Exporter of Textile Printing Chemicals - Since 2013', M + 108, H - 66, 9.5, font, rgb(0.76, 0.84, 0.95));
    text('PRODUCT DATA SHEET', W - M - bold.widthOfTextAtSize('PRODUCT DATA SHEET', 8.5), H - 24, 8.5, bold, rgb(0.55, 0.75, 1));
    // footer
    page.drawRectangle({ x: 0, y: 0, width: W, height: 62, color: PALE });
    page.drawRectangle({ x: 0, y: 62, width: W, height: 2, color: BLUE });
    text('5B-2, Sardar Patel Industrial Estate, Narol Vatwa Road, Narol, Ahmedabad - 382405, Gujarat, India', M, 42, 8.5, font, GREY);
    text(['Phone: ' + phone, email, 'www.sakugumsindustries.com'].filter(Boolean).join('   |   '), M, 28, 8.5, bold, NAVY);
    text('GSTIN 24BUCPK4083N1ZD  -  IEC 0815001444  -  Udyam GJ-01-0044320', M, 14, 8, font, GREY);
    y = H - 136;
  }
  const need = (h: number) => {
    if (y - h < 72) newPage();
  };
  newPage();

  // title block
  if (category) {
    text(category.toUpperCase(), M, y, 9, bold, BLUE);
    y -= 26;
  }
  for (const l of wrap(p.title, bold, 22, W - M * 2)) {
    text(l, M, y, 22, bold);
    y -= 27;
  }
  y -= 8;

  // photos on the left, price card on the right
  const files = p.images.filter(Boolean).map((f) => path.join(UPLOAD_DIR, path.basename(f)));
  const jpgs = (await Promise.all(files.slice(0, 4).map((f, i) => toJpeg(f, i ? 260 : 800)))).filter(Boolean) as Buffer[];
  const BOX = tight ? 132 : 208;
  const top = y;
  page.drawRectangle({ x: M, y: top - BOX, width: BOX, height: BOX, borderColor: LINE, borderWidth: 1, color: WHITE });
  const place = async (buf: Buffer, x: number, yy: number, size: number) => {
    const img = await doc.embedJpg(buf);
    const s = img.scaleToFit(size - 8, size - 8);
    page.drawImage(img, { x: x + (size - s.width) / 2, y: yy + (size - s.height) / 2, width: s.width, height: s.height });
  };
  if (jpgs[0]) await place(jpgs[0], M, top - BOX, BOX);
  else text('No image', M + 90, top - BOX / 2, 11, font, GREY);

  const rx = M + BOX + 20;
  const rw = W - M - rx;
  page.drawRectangle({ x: rx, y: top - 74, width: rw, height: 74, color: PALE });
  page.drawRectangle({ x: rx, y: top - 74, width: 4, height: 74, color: BLUE });
  text('PRICE', rx + 18, top - 24, 8.5, bold, GREY);
  text(p.price ? 'Rs. ' + p.price + ' / ' + p.unit : 'Price on request', rx + 18, top - 54, p.price ? 24 : 17, bold, BLUE);
  for (let i = 1; i < jpgs.length; i++) {
    const s = Math.min((rw - 16) / 3, BOX - 84); // never climbs into the price card
    const x = rx + (i - 1) * (s + 8);
    page.drawRectangle({ x, y: top - BOX, width: s, height: s, borderColor: LINE, borderWidth: 1, color: WHITE });
    await place(jpgs[i], x, top - BOX, s);
  }
  y = top - BOX - (tight ? 20 : 28);

  const heading = (t: string) => {
    need(50);
    text(t, M, y, 13, bold);
    page.drawRectangle({ x: M, y: y - 8, width: 36, height: 3, color: BLUE });
    y -= tight ? 20 : 24;
  };

  const rows = [
    { label: 'Usage/Application', value: p.usage },
    { label: 'Packaging Size', value: p.packagingSize },
    ...p.specs,
  ].filter((r) => clean(r.value));
  if (rows.length) {
    heading('Specifications');
    rows.forEach((r, i) => {
      const size = tight ? 8.6 : 9.5;
      const lead = tight ? 11 : 13;
      const a = wrap(r.label, bold, size, 150);
      const b = wrap(r.value, font, size, W - M * 2 - 190);
      const h = Math.max(a.length, b.length) * lead + (tight ? 4 : 9);
      need(h);
      if (i % 2 === 0) page.drawRectangle({ x: M, y: y - h + 8, width: W - M * 2, height: h, color: PALE });
      a.forEach((l, n) => text(l, M + 10, y - (tight ? 4 : 6) - n * lead, size, bold, GREY));
      b.forEach((l, n) => text(l, M + 180, y - (tight ? 4 : 6) - n * lead, size));
      y -= h;
    });
    y -= tight ? 12 : 18;
  }

  if (clean(p.description)) {
    heading('Description');
    const size = tight ? 9 : 10.5;
    const lead = tight ? 12.5 : 16;
    for (const l of wrap(p.description, font, size, W - M * 2)) {
      need(lead);
      text(l, M, y, size, font, GREY);
      y -= lead;
    }
  }

  return doc;
}
