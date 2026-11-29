/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import type { HomeState } from '../useHomeState';

// scrolling marquee strip (two rows, opposite directions)
export default function Marquee({ v }: { v: HomeState }) {
  return (
    <section className="marquee-box" aria-label="Product categories and applications" style={{ position: "relative", overflow: "hidden", padding: "28px 0 36px", display: "flex", flexDirection: "column", gap: "14px" }}>
      <div style={{ position: "absolute", inset: "0 auto 0 0", width: "140px", background: "linear-gradient(90deg, #ffffff, rgba(255,255,255,0))", zIndex: "2" }} />
      <div style={{ position: "absolute", inset: "0 0 0 auto", width: "140px", background: "linear-gradient(270deg, #ffffff, rgba(255,255,255,0))", zIndex: "2" }} />
      <div className="marquee">
        {v.marq.map((m: any, i: number) => (
          <Fragment key={i}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "14px", padding: "10px 26px 10px 10px", borderRadius: "999px", background: "#ffffff", border: "1px solid #E3EBF5", boxShadow: "0 8px 24px rgba(11,60,130,.06)", fontWeight: "700", fontSize: "16px", whiteSpace: "nowrap", color: "#0B1B33" }}>
              <img src={m.img} alt="" style={{ width: "46px", height: "46px", borderRadius: "50%", objectFit: "cover" }} />
              {m.name}
            </span>
          </Fragment>
        ))}
      </div>
      <div className="marquee marquee-rev">
        {v.marq2.map((m: any, i: number) => (
          <Fragment key={i}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "12px", padding: "14px 26px", borderRadius: "999px", background: m.bg, fontWeight: "700", fontSize: "16px", whiteSpace: "nowrap", color: m.fg }}>
              <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: m.fg }} />
              {m.t}
            </span>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
