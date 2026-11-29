/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import type { HomeState } from '../useHomeState';

// ========== 4. WHY CHOOSE US (single brand blue, photo + hover-fill cards) ==========
export default function WhyChooseUs({ v }: { v: HomeState }) {
  const stats = [
    { n: 100, s: "%", l: "Quality rating" },
    { n: 100, s: "%", l: "On-time delivery" },
    { n: 92, s: "%", l: "Response rate" }
  ];
  return (
    <section id="why" style={{ position: "relative", padding: "104px 0", overflow: "hidden", background: "linear-gradient(180deg, #FFFFFF 0%, #F5F9FF 100%)" }}>
      <div aria-hidden="true" className="why-glow" />
      <div className="wrap" style={{ position: "relative" }}>
        <div style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 56px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
          <span className="eyebrow">WHY CHOOSE US</span>
          <h2 className="h2">
            A partner printers and processors{" "}
            <span className="grad-text">rely on</span>
          </h2>
          <p className="lead">
            Consistent chemistry, honest pricing and a technical team that picks up the phone — that’s why customers keep coming back.
          </p>
        </div>
        <div className="why-grid">
          <div className="why-photo zoom">
            <img className="kb" src="/images/why-lab.webp" alt="" />
            <div className="why-photo-fade" />
            <div className="why-badge">
              <span className="why-dot" />
              Trusted supplier since 2013
            </div>
            <div className="why-photo-body">
              <div className="why-photo-title">One partner for chemistry, support and delivery</div>
              <div className="why-stats">
                {stats.map((s, i) => (
                  <div className="why-stat" key={i}>
                    <div className="why-stat-n" data-count={s.n} data-suffix={s.s}>{s.n}{s.s}</div>
                    <div className="why-stat-l">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {v.usps.map((u: any, i: number) => (
            <Fragment key={i}>
              <div className="why-card">
                <span className="why-card-no">{u.n}</span>
                <div className="why-card-ico">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={u.icon} />
                  </svg>
                </div>
                <h3>{u.t}</h3>
                <p>{u.d}</p>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
