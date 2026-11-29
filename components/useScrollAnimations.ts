'use client';
// Smooth scroll-reveal (staggered), scroll progress bar and count-up numbers.
// Works on the existing markup — no per-section changes required.
import { useEffect } from 'react';

export function useScrollAnimations() {
  // nav underline follows the section currently in view (nothing active on the hero)
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav-links a.navlink"));
    const secs = links.map((a) => ({ a, el: document.querySelector(a.getAttribute("href") || "") as HTMLElement | null }));
    let raf = 0;
    const update = () => {
      raf = 0;
      const probe = window.innerHeight * 0.4;
      links.forEach((a) => a.classList.remove("navlink-active"));
      for (const { a, el } of secs) {
        if (!el || el.id === "top") continue;
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) { a.classList.add("navlink-active"); break; }
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    update();
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const targets: HTMLElement[] = [];
    const add = (el: Element, delay: number, kind: string) => {
      const h = el as HTMLElement;
      if (h.dataset.rvDone || h.classList.contains('rv')) return;
      if (h.id === 'q-track-box' || h.querySelector('#q-track-box')) return;
      h.dataset.rvDone = '1';
      h.classList.add('rv');
      if (kind) h.dataset.rv = kind;
      h.style.transitionDelay = `${delay}ms`;
      targets.push(h);
    };

    const tops = document.querySelectorAll('section:not(#top):not(.marquee-box) > .wrap > *, section:not(#top):not(.marquee-box) > .wrap-wide > *, section:not(#top) > div > .wrap > *');
    tops.forEach((el, idx) => {
      const cs = getComputedStyle(el);
      const kids = cs.display === 'grid' || el.classList.contains('bento') ? Array.from(el.children) : [];
      if (kids.length) {
        kids.forEach((k, i) => add(k, Math.min(i, 8) * 90, i % 2 ? 'zoom' : ''));
      } else {
        add(el, 0, idx % 2 ? '' : '');
      }
    });
    document.querySelectorAll('footer > div > *').forEach((el, i) => add(el, i * 80, ''));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add('in');
          io.unobserve(el);
          const done = () => {
            // hand control back to the element's own hover transitions
            el.classList.remove('rv', 'in');
            el.style.transitionDelay = '';
            delete el.dataset.rv;
          };
          el.addEventListener('transitionend', function te(ev) {
            if ((ev as TransitionEvent).propertyName === 'opacity') {
              el.removeEventListener('transitionend', te);
              done();
            }
          });
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    targets.forEach((t) => io.observe(t));

    // scroll progress bar
    const bar = document.getElementById('scroll-progress');
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const d = document.documentElement;
        const max = d.scrollHeight - d.clientHeight;
        if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, d.scrollTop / max) : 0})`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // count-up for "12+" style numbers marked with data-count
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          cio.unobserve(el);
          const end = parseInt(el.dataset.count || '0', 10);
          const suffix = el.dataset.suffix || '';
          const t0 = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - t0) / 1600);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(end * eased) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.6 },
    );
    document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => cio.observe(el));

    return () => {
      io.disconnect();
      cio.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}
