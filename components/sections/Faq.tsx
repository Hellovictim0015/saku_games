/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import { telHref } from '@/lib/contact';
import { useSettings } from '../site/SettingsContext';
import type { HomeState } from '../useHomeState';

// ========== 11. FAQ ==========
export default function Faq({ v }: { v: HomeState }) {
  const { phone } = useSettings();
  return (
    <section style={{ padding: "96px 0" }}>
      <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "56px" }}>
        <div style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
          <span className="eyebrow" style={{ alignSelf: "flex-start" }}>
            FAQ
          </span>
          <h2 className="h2" style={{ fontSize: "42px" }}>
            Questions buyers{" "}
            <span className="grad-text">
              often ask
            </span>
          </h2>
          <p className="lead">
            Can’t find your answer? Our technical team responds quickly.
          </p>
          <div className="card" style={{ padding: "22px", display: "flex", gap: "14px", alignItems: "center", background: "#F5F9FF", marginTop: "6px" }}>
            <div style={{ flex: "none", width: "50px", height: "50px", borderRadius: "50%", background: "linear-gradient(135deg, #0B6FD8, #38B6FF)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
              </svg>
            </div>
            <div>
              <div style={{ fontSize: "13px", color: "#51607A", fontWeight: "600" }}>
                Talk to technical support
              </div>
              <a href={telHref(phone)} style={{ fontWeight: "800", fontSize: "18px", color: "#0B1B33" }}>
                {phone}
              </a>
            </div>
          </div>
        </div>
        <div style={{ flex: "2 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
          {v.faqs.map((f: any, i: number) => (
            <Fragment key={i}>
              <div style={{ background: f.cardBg, borderRadius: "20px", border: `1px solid ${f.border}`, overflow: "hidden", transition: "all .3s" }}>
                <button type="button" onClick={f.toggle} aria-expanded={f.open} style={{ width: "100%", minHeight: "68px", padding: "18px 22px", background: "transparent", border: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", textAlign: "left", cursor: "pointer", font: "700 16.5px var(--font-sans), system-ui, sans-serif", color: "#0B1B33" }}>
                  <span>
                    {f.q}
                  </span>
                  <span style={{ flex: "none", width: "34px", height: "34px", borderRadius: "50%", background: f.iconBg, color: f.iconFg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", fontWeight: "600" }}>
                    {f.sign}
                  </span>
                </button>
                {f.open && (
                  <>
                  <div style={{ padding: "0 22px 22px", fontSize: "15px", lineHeight: "1.7", color: "#51607A" }}>
                    {f.a}
                  </div>
                  </>
                )}
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
