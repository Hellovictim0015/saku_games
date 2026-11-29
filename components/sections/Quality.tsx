/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import type { HomeState } from '../useHomeState';

// ========== 5. QUALITY ASSURANCE (scroll-drawn process line) ==========
export default function Quality({ v }: { v: HomeState }) {
  return (
    <section id="quality" style={{ position: "relative", padding: "110px 0", overflow: "hidden", background: "linear-gradient(180deg, #F2F8FF 0%, #FFFFFF 100%)" }}>
      <svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0", opacity: ".55" }}>
        <defs>
          <pattern id="hexgrid" width="56" height="97" patternUnits="userSpaceOnUse">
            <path d="M28 0 L56 16 V48 L28 64 L0 48 V16 Z M28 64 V97" fill="none" stroke="#D6E5F7" strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hexgrid)" />
      </svg>
      <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "260px", width: "900px", height: "500px", transform: "translateX(-50%)", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(11,111,216,.10), rgba(11,111,216,0) 70%)" }} />
      <div className="wrap" style={{ position: "relative" }}>
        <div style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 64px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
          <span className="eyebrow">
            QUALITY ASSURANCE
          </span>
          <h2 className="h2">
            Every batch tested in our{" "}
            <span className="grad-text">
              in-house lab
            </span>
          </h2>
          <p className="lead">
            Our fully equipped lab and TQM practices keep viscosity, solids and pH on spec — so your print paste behaves the same, every single time.
          </p>
        </div>
        <div id="q-track-box" style={{ position: "relative" }}>
          <div className="q-line" aria-hidden="true" style={{ position: "absolute", left: "12.5%", right: "12.5%", top: "46px", height: "6px", borderRadius: "6px", background: "#DCE8F7" }}>
            <div style={{ position: "absolute", left: "0", top: "0", bottom: "0", width: v.qFill, borderRadius: "6px", background: "#0B6FD8", boxShadow: "0 0 18px rgba(11,111,216,.55)", transition: "width .25s linear" }} />
            <div style={{ position: "absolute", top: "50%", left: v.qFill, width: "18px", height: "18px", margin: "-9px 0 0 -9px", borderRadius: "50%", background: "#ffffff", border: "4px solid #0B6FD8", boxShadow: "0 0 0 6px rgba(11,111,216,.18), 0 0 24px rgba(11,111,216,.6)", transition: "left .25s linear", opacity: v.qTipOp }} />
            <span className="q-bub" style={{ left: "18%" }} />
            <span className="q-bub" style={{ left: "44%", animationDelay: "1.2s" }} />
            <span className="q-bub" style={{ left: "71%", animationDelay: ".6s" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "22px", position: "relative" }}>
            {v.qsteps.map((q: any, i: number) => (
              <Fragment key={i}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "20px" }}>
                  <div style={{ position: "relative", width: "92px", height: "96px" }}>
                    {q.on && (
                      <>
                      <span className="q-pulse" />
                      </>
                    )}
                    <svg viewBox="0 0 92 96" width="92" height="96" aria-hidden="true" style={{ position: "relative", filter: "drop-shadow(0 12px 22px rgba(11,60,130,.18))" }}>
                      <path d="M46 4 L84 26 V70 L46 92 L8 70 V26 Z" fill={q.fill} stroke="#0B6FD8" strokeWidth="3" style={{ transition: "fill .5s" }} />
                    </svg>
                    <span style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", fontSize: "22px", color: q.numFg, transition: "color .5s" }}>
                      {q.n}
                    </span>
                  </div>
                  <div className="card" style={{ width: "100%", padding: "26px 24px", borderColor: q.border, boxShadow: q.shadow, transform: `translateY(${q.ty})`, opacity: q.op, transition: "all .6s ease", display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}>
                    <div style={{ width: "50px", height: "50px", borderRadius: "16px", background: "#EAF3FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={q.icon} />
                      </svg>
                    </div>
                    <div style={{ fontWeight: "800", fontSize: "19px" }}>
                      {q.t}
                    </div>
                    <div style={{ fontSize: "14.5px", lineHeight: "1.65", color: "#51607A" }}>
                      {q.d}
                    </div>
                    <span style={{ marginTop: "4px", padding: "6px 12px", borderRadius: "999px", background: "#F2F7FF", color: "#0A58C2", fontSize: "12px", fontWeight: "700" }}>
                      {q.tag}
                    </span>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
        {/* lab instruments */}
        <div className="lab-box" style={{ marginTop: "56px", borderRadius: "28px", background: "#ffffff", border: "1px solid #E3EBF5", boxShadow: "0 24px 50px rgba(11,60,130,.07)", padding: "28px 32px", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ flex: "0 0 auto" }}>
            <div style={{ fontWeight: "800", fontSize: "19px" }}>
              Inside our lab
            </div>
            <div style={{ fontSize: "14px", color: "#51607A", marginTop: "4px" }}>
              Instruments{" "}
              &amp;
              {" "}compliance
            </div>
          </div>
          <div className="lab-chips" style={{ display: "flex", flexWrap: "wrap", gap: "10px", flex: "1 1 min(600px, 100%)", justifyContent: "flex-end" }}>
            <span className="lab-chip">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2" aria-hidden="true">
                <path d="M3 12h3l3-8 4 16 3-8h5" />
              </svg>
              FTIR Analysis
            </span>
            <span className="lab-chip">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 12l4-4" />
              </svg>
              Viscometer
            </span>
            <span className="lab-chip">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2" aria-hidden="true">
                <path d="M9 3h6M10 3v7l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" />
              </svg>
              pH Meter
            </span>
            <span className="lab-chip">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2" aria-hidden="true">
                <path d="M12 2s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12z" />
              </svg>
              IR Moisture Meter
            </span>
            <span className="lab-break" aria-hidden="true" />
            <span className="lab-chip" style={{ background: "#E3F7EE", color: "#11744A", borderColor: "#CDEFDD" }}>
              Formaldehyde-free
            </span>
            <span className="lab-chip" style={{ background: "#E3F7EE", color: "#11744A", borderColor: "#CDEFDD" }}>
              APEO-free
            </span>
            <span className="lab-chip" style={{ background: "#E3F7EE", color: "#11744A", borderColor: "#CDEFDD" }}>
              Low-VOC
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
