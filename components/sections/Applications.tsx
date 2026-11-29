/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import type { HomeState } from '../useHomeState';

// ========== 6. INDUSTRIES / APPLICATIONS ==========
export default function Applications({ v }: { v: HomeState }) {
  return (
    <section id="applications" style={{ padding: "96px 0" }}>
      <div className="wrap">
        <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 48px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
          <span className="eyebrow">
            INDUSTRIES{" "}
            &amp;
            {" "}APPLICATIONS
          </span>
          <h2 className="h2">
            Built for the way{" "}
            <span className="grad-text">
              textiles are really made
            </span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: "16px" }}>
          {v.apps.map((a: any, i: number) => (
            <Fragment key={i}>
              <div className="card lift" style={{ display: "flex", gap: "16px", alignItems: "center", padding: "16px 20px 16px 16px" }}>
                <div style={{ flex: "none", width: "64px", height: "64px", borderRadius: "18px", overflow: "hidden" }}>
                  <img src={a.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ flex: "1" }}>
                  <div style={{ fontWeight: "800", fontSize: "16.5px" }}>
                    {a.t}
                  </div>
                  <div style={{ fontSize: "13.5px", color: "#51607A", marginTop: "3px" }}>
                    {a.d}
                  </div>
                </div>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9AA9C0" strokeWidth="2.2" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
