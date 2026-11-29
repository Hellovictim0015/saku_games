/* eslint-disable @next/next/no-img-element */
import type { HomeState } from '../useHomeState';

// ========== 8. TRUST & CERTIFICATIONS ==========
export default function Trust({ v }: { v: HomeState }) {
  return (
    <section id="trust" style={{ padding: "96px 0" }}>
      <div className="wrap">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          <div className="card" style={{ flex: "1.2 1 420px", minWidth: "0", padding: "40px", background: "linear-gradient(135deg, #EAF3FF 0%, #F6F1FF 100%)", borderColor: "#DCE8FB", display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ display: "flex", gap: "4px" }} role="img" aria-label="5 out of 5 stars">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#F5A300" aria-hidden="true">
                <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
              </svg>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#F5A300" aria-hidden="true">
                <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
              </svg>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#F5A300" aria-hidden="true">
                <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
              </svg>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#F5A300" aria-hidden="true">
                <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
              </svg>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#F5A300" aria-hidden="true">
                <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
              </svg>
            </div>
            <h2 className="h2" style={{ fontSize: "38px" }}>
              Rated 5 stars by buyers across India’s textile hubs
            </h2>
            <p className="lead">
              Consistent quality and on-time delivery keep printers and mills coming back — from Ahmedabad and Mumbai to Tiruppur.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px", marginTop: "8px" }}>
              <div style={{ background: "#ffffff", borderRadius: "18px", padding: "18px" }}>
                <div style={{ fontWeight: "800", fontSize: "30px" }} className="grad-text">
                  100%
                </div>
                <div style={{ fontSize: "13px", color: "#51607A", fontWeight: "600" }}>
                  Quality rating
                </div>
              </div>
              <div style={{ background: "#ffffff", borderRadius: "18px", padding: "18px" }}>
                <div style={{ fontWeight: "800", fontSize: "30px" }} className="grad-text">
                  100%
                </div>
                <div style={{ fontSize: "13px", color: "#51607A", fontWeight: "600" }}>
                  Delivery rating
                </div>
              </div>
              <div style={{ background: "#ffffff", borderRadius: "18px", padding: "18px" }}>
                <div style={{ fontWeight: "800", fontSize: "30px" }} className="grad-text">
                  92%
                </div>
                <div style={{ fontSize: "13px", color: "#51607A", fontWeight: "600" }}>
                  Response rate
                </div>
              </div>
            </div>
          </div>
          <div style={{ flex: "1 1 380px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "14px" }}>
            <div className="card lift" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#EAF3FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M8.2 13 7 22l5-3 5 3-1.2-9" />
                </svg>
              </div>
              <div style={{ fontWeight: "800", fontSize: "16px" }}>
                Udyam / MSME
              </div>
              <div style={{ fontSize: "13px", color: "#51607A" }}>
                GJ-01-0044320
              </div>
            </div>
            <div className="card lift" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#F1ECFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6A4DE0" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                </svg>
              </div>
              <div style={{ fontWeight: "800", fontSize: "16px" }}>
                Import Export Code
              </div>
              <div style={{ fontSize: "13px", color: "#51607A" }}>
                IEC 0815001444
              </div>
            </div>
            <div className="card lift" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#FFF4DB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#A86A00" strokeWidth="2" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5" />
                </svg>
              </div>
              <div style={{ fontWeight: "800", fontSize: "16px" }}>
                GST Registered
              </div>
              <div style={{ fontSize: "13px", color: "#51607A" }}>
                24BUCPK4083N1ZD
              </div>
            </div>
            <div className="card lift" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#E3F7EE", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#11744A" strokeWidth="2" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div style={{ fontWeight: "800", fontSize: "16px" }}>
                TrustSeal Verified
              </div>
              <div style={{ fontSize: "13px", color: "#51607A" }}>
                IndiaMART verified supplier
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
