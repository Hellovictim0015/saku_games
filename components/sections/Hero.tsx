/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import type { HomeState } from '../useHomeState';

// ========== 1. HERO (light, auto-scrolling background images) ==========
export default function Hero({ v }: { v: HomeState }) {
  return (
    <section id="top" className="hero-sec" style={{ position: "relative", overflow: "hidden", background: "#ffffff", marginTop: "-88px", "--t1": v.hero.t1, "--t2": v.hero.t2, "--ac": v.hero.ac } as React.CSSProperties}>
      {v.slides.map((s: any, i: number) => (
        <Fragment key={i}>
          <div style={{ position: "absolute", inset: "0", opacity: s.op, transition: "opacity 1.4s ease" }}>
            <picture>
              <source media="(max-width: 767px)" srcSet={s.mob} />
              <img className="kb" src={s.img} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
            </picture>
          </div>
        </Fragment>
      ))}
      <div className="hero-tint" style={{ position: "absolute", inset: "0" }} />
      <div className="hero-wash" style={{ position: "absolute", inset: "0" }} />
      <div className="hero-glow" style={{ position: "absolute", left: "-10%", top: "10%", width: "60%", height: "80%" }} />
      <div style={{ position: "absolute", inset: "auto 0 0 0", height: "80px", background: "linear-gradient(0deg, #ffffff, rgba(255,255,255,0))" }} />
      {/* rotating chemical wheel (centre off-screen right; active item grows, edge items half-cut) */}
      <div className="wheel wheel-drift" aria-hidden="true" style={{ position: "absolute", right: "0", top: "0", width: "620px", height: "100%", pointerEvents: "none" }}>
        <div className="orbit-spin" style={{ position: "absolute", left: "270px", top: v.wheelOrbitTop, width: "700px", height: "700px", borderRadius: "50%", border: "2px dashed #BFD6F2" }} />
        <div className="orbit-spin" style={{ position: "absolute", left: "270px", top: v.wheelOrbitTop, width: "700px", height: "700px", animationDuration: "34s" }}>
          <span className="orbit-dot" style={{ left: "50%", top: "-7px" }} />
          <span className="orbit-dot orbit-dot-sm" style={{ left: "50%", bottom: "-5px" }} />
        </div>
        <div className="orbit-spin-rev" style={{ position: "absolute", left: "340px", top: "120px", width: "560px", height: "560px", borderRadius: "50%", border: "1.5px dotted #CFE0F7" }} />
        <div className="glow-pulse" style={{ position: "absolute", left: "390px", top: v.wheelInnerTop, width: "460px", height: "460px", borderRadius: "50%", background: "radial-gradient(circle, rgba(56,182,255,.16), rgba(56,182,255,0) 70%)" }} />
        {v.wheel.map((w: any, i: number) => (
          <Fragment key={i}>
            <div style={{ position: "absolute", left: w.l, top: w.t, width: w.s, height: w.s, opacity: w.o, zIndex: w.z, borderRadius: "50%", overflow: "hidden", border: `${w.b} solid #ffffff`, boxShadow: "0 24px 50px rgba(11,60,130,.20)", transition: "left 1.1s cubic-bezier(.65,0,.35,1), top 1.1s cubic-bezier(.65,0,.35,1), width 1.1s cubic-bezier(.65,0,.35,1), height 1.1s cubic-bezier(.65,0,.35,1), opacity .8s" }}>
              <img src={w.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </Fragment>
        ))}
        <div style={{ position: "absolute", left: v.wheelLabelLeft, top: v.wheelLabelTop, width: "300px", display: "flex", justifyContent: "center", zIndex: "20" }}>
          <span key={v.wheelName} className="label-pop" style={{ padding: "10px 18px", borderRadius: "999px", background: "rgba(255,255,255,.92)", backdropFilter: "blur(10px)", boxShadow: "0 12px 30px rgba(11,60,130,.14)", fontWeight: "800", fontSize: "15px", color: "#0B1B33", whiteSpace: "nowrap" }}>
            {v.wheelName}
          </span>
        </div>
      </div>
      <div className="wrap" style={{ position: "relative", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px", paddingTop: "150px", paddingBottom: "130px", minHeight: "800px" }}>
        <div key={v.hero.titleA} className="swap-stagger" style={{ flex: "0 1 640px", minWidth: "0", display: "flex", flexDirection: "column", gap: "26px" }}>
          <span className="eyebrow" style={{ alignSelf: "flex-start" }}>
            <span className="live-dot" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#0B6FD8" }} />
            {v.hero.eyebrow}
          </span>
          <h1 className="hero-h" style={{ margin: "0", fontWeight: "800", fontSize: "62px", lineHeight: "1.05", letterSpacing: "-2px", color: "#0B1B33" }}>
            {v.hero.titleA}{" "}
            <span className="grad-text">
              {v.hero.titleB}
            </span>
          </h1>
          <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#51607A", maxWidth: "560px" }}>
            {v.hero.text}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "4px" }}>
            <a className="btn-primary" href="#quote" style={{ height: "58px", padding: "0 30px", borderRadius: "999px", display: "inline-flex", alignItems: "center", gap: "10px", fontSize: "16px" }}>
              Request a Quote
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a className="btn-soft" href="#categories" style={{ height: "58px", padding: "0 28px", borderRadius: "999px", display: "inline-flex", alignItems: "center", fontSize: "16px" }}>
              Explore Product Catalog
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "22px", marginTop: "10px" }}>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              {v.heroDots.map((s: any, i: number) => (
                <Fragment key={i}>
                  <button type="button" onClick={s.go} aria-label={s.label} style={{ height: "44px", width: s.w, background: "transparent", border: "none", padding: "0", cursor: "pointer", display: "flex", alignItems: "center", transition: "width .5s cubic-bezier(.22,1,.36,1)" }}>
                    <span style={{ display: "block", width: "100%", height: "6px", borderRadius: "6px", background: s.bg, transition: "all .5s" }} />
                  </button>
                </Fragment>
              ))}
            </div>
            <a href="#quote" style={{ display: "inline-flex", gap: "8px", alignItems: "center", fontWeight: "700", fontSize: "15px", color: "#0B6FD8" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z" />
              </svg>
              Get a free sample
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
