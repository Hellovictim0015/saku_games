/* eslint-disable @next/next/no-img-element */
import type { HomeState } from '../useHomeState';

// ========== 2. ABOUT ==========
export default function About({ v }: { v: HomeState }) {
  return (
    <section id="about" style={{ position: "relative", padding: "110px 0", overflow: "hidden" }}>
      <div aria-hidden="true" style={{ position: "absolute", right: "-200px", top: "40px", width: "520px", height: "520px", borderRadius: "50%", background: "radial-gradient(circle, rgba(11,111,216,.10), rgba(11,111,216,0) 70%)" }} />
      <div className="wrap" style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: "72px", alignItems: "center" }}>
        {/* visual collage */}
        <div style={{ flex: "1 1 500px", minWidth: "0", position: "relative", height: "600px" }}>
          <div className="zoom" style={{ position: "absolute", left: "0", top: "0", width: "78%", height: "82%", borderRadius: "36px", overflow: "hidden", boxShadow: "0 34px 70px rgba(11,60,130,.16)" }}>
            <img src="/images/about-main.webp" alt="Saku Gums technician checking a thickener sample in the manufacturing plant" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "38% center" }} />
          </div>
          <div className="zoom" style={{ position: "absolute", right: "0", bottom: "0", width: "46%", height: "50%", borderRadius: "32px", overflow: "hidden", border: "10px solid #ffffff", boxShadow: "0 30px 60px rgba(11,60,130,.18)" }}>
            <img src="/images/about-small.webp" alt="Thickener paste in a beaker beside a printed floral fabric" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "40% center" }} />
          </div>
          {/* rotating badge */}
          <div style={{ position: "absolute", right: "4%", top: "6%", width: "150px", height: "150px", borderRadius: "50%", background: "#ffffff", boxShadow: "0 20px 44px rgba(11,60,130,.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg className="spin" viewBox="0 0 150 150" width="150" height="150" aria-hidden="true" style={{ position: "absolute", inset: "0" }}>
              <defs>
                <path id="ring" d="M75 75 m-56 0 a56 56 0 1 1 112 0 a56 56 0 1 1 -112 0" />
              </defs>
              <text fontFamily="inherit" fontSize="11.5" fontWeight="700" letterSpacing="3.2" fill="#0B6FD8">
                <textPath href="#ring">
                  SAKU GUMS INDUSTRIES · SINCE 2013 ·{" "}
                </textPath>
              </text>
            </svg>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", lineHeight: "1" }}>
              <span data-count="12" data-suffix="+" style={{ fontWeight: "800", fontSize: "34px", color: "#0B1B33", letterSpacing: "-1px" }}>
                12+
              </span>
              <span style={{ fontSize: "11px", fontWeight: "700", color: "#51607A", marginTop: "4px" }}>
                YEARS
              </span>
            </div>
          </div>
          {/* innovation card */}
          <div className="floaty" style={{ position: "absolute", left: "-8px", bottom: "34px", width: "300px", padding: "20px 22px", borderRadius: "24px", background: "rgba(255,255,255,.92)", backdropFilter: "blur(14px)", border: "1px solid #ffffff", boxShadow: "0 24px 50px rgba(11,60,130,.16)", display: "flex", gap: "14px", alignItems: "center" }}>
            <div style={{ flex: "none", width: "54px", height: "54px", borderRadius: "16px", background: "#0B6FD8", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M9 3h6M10 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3M7 15h10" />
              </svg>
            </div>
            <div>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#0B6FD8", letterSpacing: "1px" }}>
                IN-HOUSE INNOVATION
              </div>
              <div style={{ fontWeight: "800", fontSize: "18px", marginTop: "3px" }}>
                SAKU RST
              </div>
              <div style={{ fontSize: "13px", color: "#51607A", marginTop: "2px" }}>
                Powder reactive thickener
              </div>
            </div>
          </div>
        </div>
        {/* content */}
        <div style={{ flex: "1 1 500px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
          <span className="eyebrow" style={{ alignSelf: "flex-start" }}>
            ABOUT SAKU GUMS INDUSTRIES
          </span>
          <h2 className="h2">
            Eco-friendly textile chemistry,{" "}
            <span className="grad-text">
              made in Ahmedabad
            </span>
            {" "}since 2013
          </h2>
          <p className="lead">
            We manufacture and export textile printing chemicals and auxiliaries — from natural guar and tamarind gums to advanced synthetic polymers. Our R
            &amp;
            D-driven production delivers products that perform consistently, batch after batch, while saving water, power and heat.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "14px 16px", borderRadius: "18px", background: "#F5F9FF", border: "1px solid #E3EBF5" }}>
              <span style={{ flex: "none", width: "36px", height: "36px", borderRadius: "12px", background: "#0B6FD8", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.6" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </span>
              <span style={{ fontWeight: "700", fontSize: "14.5px" }}>
                Natural gum thickeners
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "14px 16px", borderRadius: "18px", background: "#F5F9FF", border: "1px solid #E3EBF5" }}>
              <span style={{ flex: "none", width: "36px", height: "36px", borderRadius: "12px", background: "#0B6FD8", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.6" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </span>
              <span style={{ fontWeight: "700", fontSize: "14.5px" }}>
                Synthetic polymers
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "14px 16px", borderRadius: "18px", background: "#F5F9FF", border: "1px solid #E3EBF5" }}>
              <span style={{ flex: "none", width: "36px", height: "36px", borderRadius: "12px", background: "#0B6FD8", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.6" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </span>
              <span style={{ fontWeight: "700", fontSize: "14.5px" }}>
                Binders{" "}
                &amp;
                {" "}softeners
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "14px 16px", borderRadius: "18px", background: "#F5F9FF", border: "1px solid #E3EBF5" }}>
              <span style={{ flex: "none", width: "36px", height: "36px", borderRadius: "12px", background: "#0B6FD8", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.6" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </span>
              <span style={{ fontWeight: "700", fontSize: "14.5px" }}>
                Pretreatment agents
              </span>
            </div>
          </div>
          {/* mission / vision tabs */}
          <div style={{ borderRadius: "24px", border: "1px solid #E3EBF5", background: "#ffffff", padding: "8px", boxShadow: "0 18px 40px rgba(11,60,130,.06)" }}>
            <div role="tablist" aria-label="Mission and vision" style={{ display: "flex", gap: "6px", padding: "4px", borderRadius: "18px", background: "#F2F7FF" }}>
              <button type="button" role="tab" aria-selected={v.aboutMission} onClick={v.showMission} style={{ flex: "1", height: "46px", border: "none", borderRadius: "14px", cursor: "pointer", font: "700 15px var(--font-jakarta), system-ui, sans-serif", background: v.tabMBg, color: v.tabMFg, boxShadow: v.tabMSh, transition: "all .25s" }}>
                Our Mission
              </button>
              <button type="button" role="tab" aria-selected={v.aboutVision} onClick={v.showVision} style={{ flex: "1", height: "46px", border: "none", borderRadius: "14px", cursor: "pointer", font: "700 15px var(--font-jakarta), system-ui, sans-serif", background: v.tabVBg, color: v.tabVFg, boxShadow: v.tabVSh, transition: "all .25s" }}>
                Our Vision
              </button>
            </div>
            <div style={{ padding: "18px 16px 12px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <span style={{ flex: "none", width: "46px", height: "46px", borderRadius: "14px", background: "#EAF3FF", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="1.5" />
                </svg>
              </span>
              <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.7", color: "#33415C" }}>
                {v.aboutText}
              </p>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "18px", paddingTop: "6px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div style={{ width: "54px", height: "54px", borderRadius: "50%", background: "#0B6FD8", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", fontSize: "18px", boxShadow: "0 10px 22px rgba(11,111,216,.3)" }}>
                KK
              </div>
              <div>
                <div style={{ fontWeight: "800", fontSize: "16px" }}>
                  Kunal Mukeshbhai Kella
                </div>
                <div style={{ fontSize: "13.5px", color: "#51607A" }}>
                  Chief Executive Officer
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <a className="btn-primary" href="#about" style={{ height: "52px", padding: "0 24px", borderRadius: "999px", display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "15px" }}>
                Learn more
              </a>
              <a className="btn-soft" href="#resources" style={{ height: "52px", padding: "0 20px", borderRadius: "999px", display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "15px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14" />
                </svg>
                Brochure
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
