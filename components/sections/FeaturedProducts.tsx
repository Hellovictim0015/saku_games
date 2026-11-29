/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import type { HomeState } from '../useHomeState';

// ========== 7. FEATURED PRODUCTS (4 in a row) ==========
export default function FeaturedProducts({ v }: { v: HomeState }) {
  return (
    <section style={{ padding: "96px 0", background: "#F5F9FF" }}>
      <div className="wrap">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", marginBottom: "40px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <span className="eyebrow" style={{ alignSelf: "flex-start" }}>
              FEATURED PRODUCTS
            </span>
            <h2 className="h2">
              Our{" "}
              <span className="grad-text">
                in-house
              </span>
              {" "}formulations
            </h2>
          </div>
          <a className="btn-soft" href="#categories" style={{ height: "50px", padding: "0 22px", borderRadius: "999px", display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "15px" }}>
            View all products
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
          {v.featured.map((p: any, i: number) => (
            <Fragment key={i}>
              <div className="card lift zoom" style={{ overflow: "hidden", display: "flex", flexDirection: "column", padding: "10px" }}>
                <div style={{ position: "relative", height: "200px", overflow: "hidden", borderRadius: "18px" }}>
                  <img src={p.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", top: "12px", left: "12px", padding: "6px 12px", borderRadius: "999px", background: "#ffffff", color: "#0B6FD8", fontSize: "11.5px", fontWeight: "800", letterSpacing: ".6px" }}>
                    {p.tag}
                  </span>
                </div>
                <div style={{ padding: "16px 12px 12px", display: "flex", flexDirection: "column", gap: "8px", flex: "1" }}>
                  <div style={{ fontSize: "12px", fontWeight: "700", color: "#6A4DE0", letterSpacing: "1px" }}>
                    {p.cat}
                  </div>
                  <h3 style={{ margin: "0", fontWeight: "800", fontSize: "20px" }}>
                    {p.name}
                  </h3>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.6", color: "#51607A", flex: "1" }}>
                    {p.d}
                  </p>
                  <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
                    <a href="#quote" className="btn-primary" style={{ flex: "1", height: "46px", borderRadius: "14px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
                      Enquire Now
                    </a>
                    <a href="#resources" aria-label="Download technical data sheet" style={{ width: "46px", height: "46px", borderRadius: "14px", background: "#EEF5FF", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2.2" aria-hidden="true">
                        <path d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
