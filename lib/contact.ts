// Types and link helpers shared by server and browser code (no fs here).
export type Settings = {
  phone: string;
  whatsapp: string;
  email: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  reels: string[];
  hero: { desktop: string; mobile: string }[]; // file names inside /uploads, '' = built-in image
};

export const HERO_SLIDES = 3;

export const DEFAULT_SETTINGS: Settings = {
  phone: '+91-80478 03808',
  whatsapp: '',
  email: '',
  seoTitle: 'Saku Gums Industries – Textile Printing Chemicals Manufacturer, Ahmedabad',
  seoDescription:
    'Leading manufacturer of textile printing chemicals, auxiliaries & binders in Ahmedabad. Eco-friendly thickeners, inks, emulsions and softeners for vibrant, durable prints. Order samples and bulk supply.',
  seoKeywords: '',
  reels: [],
  hero: Array.from({ length: HERO_SLIDES }, () => ({ desktop: '', mobile: '' })),
};

export const telHref = (phone: string) => 'tel:' + phone.replace(/[^+0-9]/g, '');

export function waHref(number: string) {
  let d = number.replace(/\D/g, '');
  if (d.length === 10) d = '91' + d; // plain Indian mobile number
  return 'https://wa.me/' + d + '?text=' + encodeURIComponent('Hello Saku Gums Industries, I would like to know more about your products.');
}

/** Turns a YouTube or Instagram link into its embed URL; null for anything else. */
export function reelEmbed(link: string): { type: 'youtube' | 'instagram'; src: string } | null {
  let u: URL;
  try {
    u = new URL(link.trim());
  } catch {
    return null;
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  const host = u.hostname.replace(/^(www|m)\./, '');
  const parts = u.pathname.split('/').filter(Boolean);
  if (host === 'youtu.be' || host === 'youtube.com') {
    const id = host === 'youtu.be' ? parts[0] : ['shorts', 'embed', 'live'].includes(parts[0]) ? parts[1] : u.searchParams.get('v');
    return id && /^[\w-]{11}$/.test(id) ? { type: 'youtube', src: 'https://www.youtube.com/embed/' + id + '?rel=0&playsinline=1' } : null;
  }
  if (host === 'instagram.com') {
    const i = parts.findIndex((x) => x === 'reel' || x === 'reels' || x === 'p' || x === 'tv');
    const code = i >= 0 ? parts[i + 1] : '';
    const kind = parts[i] === 'p' ? 'p' : 'reel';
    return code && /^[\w-]+$/.test(code) ? { type: 'instagram', src: 'https://www.instagram.com/' + kind + '/' + code + '/embed' } : null;
  }
  return null;
}
