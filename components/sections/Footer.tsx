'use client';

/* eslint-disable @next/next/no-img-element */
import { telHref } from '@/lib/contact';
import { useSettings } from '../site/SettingsContext';
import type { CatalogCat } from '@/lib/catalog';

// ========== 13. FOOTER (light) ==========
const SITE = encodeURIComponent('https://sakugumsindustries.com');
const SHARE = [
  { label: 'Share on Facebook', href: 'https://www.facebook.com/sharer/sharer.php?u=' + SITE, bg: '#465993', d: 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8z' },
  { label: 'Share on LinkedIn', href: 'https://www.linkedin.com/sharing/share-offsite/?url=' + SITE, bg: '#0077B5', d: 'M5 9h3v11H5zM6.5 4a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM10.5 9h3v1.6c.6-1 1.8-1.9 3.4-1.9 2.6 0 3.1 1.7 3.1 4V20h-3v-6.3c0-1.3-.1-2.5-1.6-2.5s-1.9 1.1-1.9 2.6V20h-3z' },
  { label: 'Share on X', href: 'https://twitter.com/intent/tweet?url=' + SITE, bg: '#000000', d: 'M4 4h4.5l4 5.6L17.3 4H20l-6.2 7.1L20.5 20H16l-4.3-6L6.6 20H4l6.5-7.5z' },
];

export default function Footer({ catalog }: { catalog: CatalogCat[] }) {
  const top = catalog.slice(0, 8);
  const { phone, email } = useSettings();
  return (
    <footer id="contact" style={{ position: "relative", background: "linear-gradient(180deg, #F3F8FF 0%, #EEF4FD 100%)", borderTop: "1px solid #E3EBF5", overflow: "hidden" }}>
      <div className="wrap" style={{ position: "relative", paddingTop: "72px", paddingBottom: "40px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
        <div style={{ flex: "1.4 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <img src="/images/logo-sg.png" alt="Saku Gums Industries logo" style={{ height: "60px", width: "auto", display: "block" }} />
            <div style={{ display: "flex", flexDirection: "column", lineHeight: "1" }}>
              <span style={{ fontWeight: "800", fontSize: "20px", letterSpacing: ".8px", color: "#0B1B33" }}>
                SAKU GUMS
              </span>
              <span style={{ fontSize: "10.5px", letterSpacing: "4.4px", fontWeight: "700", color: "#0B6FD8", marginTop: "6px" }}>
                INDUSTRIES
              </span>
            </div>
          </div>
          <p style={{ margin: "0", fontSize: "14.5px", lineHeight: "1.75", color: "#51607A", maxWidth: "360px" }}>
            Manufacturer{" "}
            &amp;
            {" "}exporter of eco-friendly textile printing chemicals and auxiliaries — thickeners, binders, softeners and more, since 2013.
          </p>
        </div>
        <div style={{ flex: "1 1 170px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div className="fhead">Company</div>
          <a className="flink" href="/">Home</a>
          <a className="flink" href="/#about">Who We Are</a>
          <a className="flink" href="#quote" data-quote="Distributor Enquiry">Distributor Enquiry Form</a>
          <a className="flink" href="/#trust">Testimonial</a>
          <a className="flink" href="/sitemap.html">Sitemap</a>
          <a className="flink" href="#contact">Contact Us</a>
        </div>
        <div style={{ flex: "1.4 1 240px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div className="fhead">Our Products</div>
          {top.map((c) => (
            <a key={c.slug} className="flink" href={'/category/' + c.slug}>{c.name}</a>
          ))}
          <a className="flink" href="/products" style={{ fontWeight: "800" }}>View All →</a>
          <div className="fhead" style={{ marginTop: "10px" }}>Share Us:</div>
          <div style={{ display: "flex", gap: "12px" }}>
            {SHARE.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} style={{ width: "40px", height: "40px", borderRadius: "8px", background: s.bg, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true"><path d={s.d} /></svg>
              </a>
            ))}
          </div>
        </div>
        <div style={{ flex: "1.3 1 260px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div className="fhead">
            Get in Touch
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
            <span style={{ flex: "none", width: "38px", height: "38px", borderRadius: "12px", background: "#ffffff", border: "1px solid #E3EBF5", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <span style={{ fontSize: "14px", lineHeight: "1.65", color: "#33415C" }}>
              5B-2, Sardar Patel Industrial Estate, Narol Vatwa Road, Narol, Ahmedabad – 382405, Gujarat, India
            </span>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <span style={{ flex: "none", width: "38px", height: "38px", borderRadius: "12px", background: "#ffffff", border: "1px solid #E3EBF5", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
              </svg>
            </span>
            <a className="flink" href={telHref(phone)} style={{ fontWeight: "700", color: "#0B1B33" }}>
              {phone}
            </a>
          </div>
          {email && (
            <div style={{ display: "flex", gap: "12px", alignItems: "center", minWidth: 0 }}>
              <span style={{ flex: "none", width: "38px", height: "38px", borderRadius: "12px", background: "#ffffff", border: "1px solid #E3EBF5", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 6-10 7L2 6" />
                </svg>
              </span>
              <a className="flink" href={'mailto:' + email} style={{ overflowWrap: "anywhere" }}>{email}</a>
            </div>
          )}
          <div style={{ fontSize: "12.5px", lineHeight: "1.7", color: "#51607A", padding: "12px 14px", borderRadius: "14px", background: "#ffffff", border: "1px solid #E3EBF5" }}>
            GSTIN 24BUCPK4083N1ZD · IEC 0815001444 · Udyam GJ-01-0044320
          </div>
        </div>
      </div>
      <div className="wrap" style={{ position: "relative" }}>
        <div aria-hidden="true" style={{ fontWeight: "800", fontSize: "clamp(64px, 13vw, 190px)", lineHeight: ".85", letterSpacing: "-6px", textAlign: "center", background: "linear-gradient(180deg, rgba(11,111,216,.16) 0%, rgba(11,111,216,0) 92%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", whiteSpace: "nowrap", overflow: "hidden", userSelect: "none" }}>
          SAKU GUMS
        </div>
      </div>
      <div style={{ position: "relative", borderTop: "1px solid #DCE6F2", background: "rgba(255,255,255,.6)" }}>
        <div className="wrap" style={{ paddingTop: "22px", paddingBottom: "22px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "14px", fontSize: "13px", color: "#51607A" }}>
          <span suppressHydrationWarning>
            © 2013–{new Date().getFullYear()} Saku Gums Industries. All rights reserved.
          </span>
          <span>
            Developed by{" "}
            <a className="flink" href="https://newnessmarketing.com/" target="_blank" rel="noopener" style={{ fontSize: "13px", fontWeight: "700", color: "#0B6FD8" }}>
              Newness Marketing Technology
            </a>
          </span>
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            <a className="flink" href="#top" style={{ fontSize: "13px" }}>
              Privacy Policy
            </a>
            <a className="flink" href="#top" style={{ fontSize: "13px" }}>
              Terms{" "}
              &amp;
              {" "}Conditions
            </a>
            <a className="flink" href="/sitemap.html" style={{ fontSize: "13px" }}>
              Sitemap
            </a>
          </div>
          <a href="#top" aria-label="Back to top" className="btn-primary" style={{ width: "46px", height: "46px", borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
