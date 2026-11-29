/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import type { HomeState } from '../useHomeState';

// ========== 3. PRODUCT CATEGORIES ==========
export default function Categories({ v }: { v: HomeState }) {
  return (
    <section id="categories" style={{ padding: "96px 0", background: "#F5F9FF" }}>
      <div className="wrap">
        <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 52px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
          <span className="eyebrow">
            OUR PRODUCT RANGE
          </span>
          <h2 className="h2">
            Complete chemistry for{" "}
            <span className="grad-text">
              every stage
            </span>
            {" "}of textile processing
          </h2>
          <p className="lead">
            From pretreatment to the final finish — engineered for sharp prints, even shades and a soft hand-feel.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "20px" }}>
          {v.cats.map((c: any, i: number) => (
            <Fragment key={i}>
              <a href="#quote" className="card lift zoom" style={{ position: "relative", display: "block", height: "340px", overflow: "hidden", color: "#0B1B33", border: "none" }}>
                <img src={c.img} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(255,255,255,0) 35%, rgba(255,255,255,.55) 70%, rgba(255,255,255,.8) 100%)" }} />
                <span style={{ position: "absolute", top: "16px", left: "16px", padding: "6px 12px", borderRadius: "999px", background: "rgba(255,255,255,.85)", fontSize: "12px", fontWeight: "800" }}>
                  {c.no}
                </span>
                <div style={{ position: "absolute", left: "22px", right: "22px", bottom: "22px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <h3 style={{ margin: "0", fontWeight: "800", fontSize: "21px", lineHeight: "1.25", color: "#0B1B33" }}>
                    {c.name}
                  </h3>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: "#26354F", fontWeight: "500" }}>
                    {c.items}
                  </p>
                </div>
              </a>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
