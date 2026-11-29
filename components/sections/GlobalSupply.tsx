/* eslint-disable @next/next/no-img-element */
import type { HomeState } from '../useHomeState';

// ========== 9. EXPORT & GLOBAL SUPPLY ==========
export default function GlobalSupply({ v }: { v: HomeState }) {
  return (
    <section id="global" style={{ padding: "0 0 96px" }}>
      <div className="wrap">
        <div style={{ position: "relative", borderRadius: "32px", overflow: "hidden", background: "linear-gradient(120deg, #E6F2FF 0%, #F3F8FF 45%, #F2EDFF 100%)", border: "1px solid #DCE8FB" }}>
          <img className="gs-img" src="/images/global-supply.webp" alt="" style={{ position: "absolute", right: "0", top: "0", width: "65%", height: "100%", objectFit: "cover", objectPosition: "70% center", opacity: ".92" }} />
          <div style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(234,243,255,1) 30%, rgba(234,243,255,0) 75%)" }} />
          <div className="gs-inner">
            <div style={{ flex: "1 1 min(420px, 100%)", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
              <span className="eyebrow" style={{ alignSelf: "flex-start", background: "#ffffff" }}>
                EXPORT{" "}
                &amp;
                {" "}GLOBAL SUPPLY
              </span>
              <h2 className="h2 gs-title">
                From Ahmedabad to{" "}
                <span className="grad-text">
                  textile hubs worldwide
                </span>
              </h2>
              <p className="lead">
                A registered exporter with high production capacity, flexible packaging and dependable dispatch — ready for bulk and repeat orders.
              </p>
              <div className="gs-btns" style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "6px" }}>
                <a className="btn-primary" href="#quote" style={{ height: "54px", padding: "0 26px", borderRadius: "999px", display: "inline-flex", alignItems: "center", fontSize: "15px" }}>
                  Export Enquiry
                </a>
                <a className="btn-soft" href="#contact" style={{ height: "54px", padding: "0 26px", borderRadius: "999px", display: "inline-flex", alignItems: "center", fontSize: "15px" }}>
                  Become a Distributor
                </a>
              </div>
            </div>
            <div className="gs-grid" style={{ flex: "1 1 min(420px, 100%)", minWidth: "0" }}>
              <div className="gs-card" style={{ background: "rgba(255,255,255,.86)", backdropFilter: "blur(10px)", borderRadius: "20px", padding: "22px", border: "1px solid #ffffff" }}>
                <div style={{ fontWeight: "800", fontSize: "17px" }}>
                  IEC Registered
                </div>
                <div style={{ fontSize: "13.5px", color: "#51607A", marginTop: "6px", lineHeight: "1.5" }}>
                  Import Export Code 0815001444
                </div>
              </div>
              <div className="gs-card" style={{ background: "rgba(255,255,255,.86)", backdropFilter: "blur(10px)", borderRadius: "20px", padding: "22px", border: "1px solid #ffffff" }}>
                <div style={{ fontWeight: "800", fontSize: "17px" }}>
                  Flexible Packing
                </div>
                <div style={{ fontSize: "13.5px", color: "#51607A", marginTop: "6px", lineHeight: "1.5" }}>
                  Drums, HDPE bags{" "}
                  &amp;
                  {" "}custom packs, 25–220 kg
                </div>
              </div>
              <div className="gs-card" style={{ background: "rgba(255,255,255,.86)", backdropFilter: "blur(10px)", borderRadius: "20px", padding: "22px", border: "1px solid #ffffff" }}>
                <div style={{ fontWeight: "800", fontSize: "17px" }}>
                  Bulk Capacity
                </div>
                <div style={{ fontSize: "13.5px", color: "#51607A", marginTop: "6px", lineHeight: "1.5" }}>
                  Multiple production lines for large orders
                </div>
              </div>
              <div className="gs-card" style={{ background: "rgba(255,255,255,.86)", backdropFilter: "blur(10px)", borderRadius: "20px", padding: "22px", border: "1px solid #ffffff" }}>
                <div style={{ fontWeight: "800", fontSize: "17px" }}>
                  Reliable Logistics
                </div>
                <div style={{ fontSize: "13.5px", color: "#51607A", marginTop: "6px", lineHeight: "1.5" }}>
                  Road transport with batch traceability
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
