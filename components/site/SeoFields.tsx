'use client';

import { useState } from 'react';

export type Seo = { seoTitle: string; seoDescription: string; seoKeywords: string };

// SEO inputs shared by the product, blog and home page forms. Empty = automatic.
export default function SeoFields({ value, onChange, autoTitle }: { value: Partial<Seo>; onChange?: (patch: Partial<Seo>) => void; autoTitle?: string }) {
  const [s, setS] = useState<Seo>({ seoTitle: value.seoTitle || '', seoDescription: value.seoDescription || '', seoKeywords: value.seoKeywords || '' });
  const set = (k: keyof Seo, v: string) => {
    setS((o) => ({ ...o, [k]: v }));
    onChange?.({ [k]: v });
  };
  return (
    <fieldset className="ad-fs">
      <legend>SEO (Google search and browser tab)</legend>
      <label>
        Page title ({s.seoTitle.length}/60 recommended)
        <input name="seoTitle" maxLength={120} value={s.seoTitle} onChange={(e) => set('seoTitle', e.target.value)} placeholder={autoTitle || 'Leave empty for automatic title'} />
      </label>
      <label>
        Meta description ({s.seoDescription.length}/160 recommended)
        <textarea name="seoDescription" rows={3} maxLength={320} value={s.seoDescription} onChange={(e) => set('seoDescription', e.target.value)} placeholder="Leave empty for automatic description" />
      </label>
      <label>
        Keywords (comma separated, optional)
        <input name="seoKeywords" maxLength={300} value={s.seoKeywords} onChange={(e) => set('seoKeywords', e.target.value)} />
      </label>
    </fieldset>
  );
}
