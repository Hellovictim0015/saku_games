'use client';

import { useEffect, useState } from 'react';

export async function sendEnquiry(form: HTMLFormElement) {
  const r = await fetch('/api/enquiry', { method: 'POST', body: new FormData(form) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'Could not send. Please try again.');
}

// Opens for every "Get a Quote" link (href ending in #quote) or any [data-quote] element.
export default function QuoteModal() {
  const [open, setOpen] = useState(false);
  const [product, setProduct] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest?.('a[href$="#quote"], [data-quote]') as HTMLElement | null;
      if (!el || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      setProduct(el.dataset.quote || '');
      setState('idle');
      setError('');
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('click', onClick, true);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  if (!open) return null;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('busy');
    setError('');
    try {
      await sendEnquiry(e.currentTarget);
      setState('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send.');
      setState('idle');
    }
  }

  return (
    <div className="qm" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="qm-box" role="dialog" aria-modal="true" aria-label="Get a Quote">
        <button type="button" className="qm-x" onClick={() => setOpen(false)} aria-label="Close">✕</button>
        {state === 'done' ? (
          <div className="qm-done">
            <div className="qm-tick">✓</div>
            <h2>Thank you!</h2>
            <p>Your enquiry has been sent. Our team will contact you soon.</p>
            <button type="button" className="qm-btn" onClick={() => setOpen(false)}>Close</button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h2>Get a Quote</h2>
            {product && <p className="qm-prod">{product}</p>}
            <input type="hidden" name="product" value={product} />
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="qm-hp" aria-hidden="true" />
            <label>Name *<input name="name" required maxLength={100} autoFocus placeholder="Your name" /></label>
            <label>Number *<input name="phone" type="tel" required maxLength={20} placeholder="+91" /></label>
            <label>Message<textarea name="message" rows={4} maxLength={3000} placeholder="Product, quantity, application…" /></label>
            <label>Upload PDF (optional, max 10 MB)<input name="pdf" type="file" accept="application/pdf" /></label>
            {error && <div className="qm-err">{error}</div>}
            <button className="qm-btn" type="submit" disabled={state === 'busy'}>{state === 'busy' ? 'Sending…' : 'Send Enquiry'}</button>
          </form>
        )}
      </div>
    </div>
  );
}
