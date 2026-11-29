/* eslint-disable @next/next/no-img-element */
import type { HomeState } from '../useHomeState';

// ========== 13. FOOTER (light) ==========
export default function Footer({ v }: { v: HomeState }) {
  return (
    <footer id="contact" style={{ position: "relative", background: "linear-gradient(180deg, #F3F8FF 0%, #EEF4FD 100%)", borderTop: "1px solid #E3EBF5", overflow: "hidden" }}>
      <div className="wrap" style={{ position: "relative", paddingTop: "72px", paddingBottom: "40px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
        <div style={{ flex: "1.4 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <img src="/images/logo-sg.png" alt="Saku Gums Industries logo" style={{ height: "60px", width: "auto", display: "block" }} />
            <div style={{ display: "flex", flexDirection: "column", lineHeight: "1" }}>
              <span style={{ fontWeight: "800", fontSize: "20px", letterSpacing: ".8px", color: "#0B1B33" }}>
                SAKU GUMS
              </span>
              <span style={{ fontSize: "10.5px", letterSpacing: "4.4px", fontWeight: "700", color: "#0B6FD8", marginTop: "6px" }}>
                INDUSTRIES
              </span>
            </div>
          </div>
          <p style={{ margin: "0", fontSize: "14.5px", lineHeight: "1.75", color: "#51607A", maxWidth: "360px" }}>
            Manufacturer{" "}
            &amp;
            {" "}exporter of eco-friendly textile printing chemicals and auxiliaries — thickeners, binders, softeners and more, since 2013.
          </p>
          <div style={{ display: "flex", gap: "10px" }}>
            <a href="#contact" aria-label="LinkedIn" className="soc">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="#contact" aria-label="Facebook" className="soc">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#contact" aria-label="Instagram" className="soc">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".6" />
              </svg>
            </a>
            <a href="#contact" aria-label="YouTube" className="soc">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22.5 6.4a2.8 2.8 0 0 0-2-2C18.8 4 12 4 12 4s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 2 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6z" />
                <path d="m10 15 5-3-5-3z" />
              </svg>
            </a>
            <a href="#contact" aria-label="WhatsApp" className="soc">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
              </svg>
            </a>
          </div>
        </div>
        <div style={{ flex: "1 1 180px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div className="fhead">
            Products
          </div>
          <a className="flink" href="#categories">
            Printing Chemicals
          </a>
          <a className="flink" href="#categories">
            Textile Auxiliaries
          </a>
          <a className="flink" href="#categories">
            Textile Chemicals
          </a>
          <a className="flink" href="#categories">
            Textile Softeners
          </a>
          <a className="flink" href="#categories">
            Dyeing Auxiliaries
          </a>
          <a className="flink" href="#categories">
            Finishing Chemicals
          </a>
          <a className="flink" href="#categories">
            Chemical Binders
          </a>
          <a className="flink" href="#categories">
            Pretreatment Auxiliaries
          </a>
        </div>
        <div style={{ flex: "1 1 160px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div className="fhead">
            Company
          </div>
          <a className="flink" href="#about">
            About Us
          </a>
          <a className="flink" href="#applications">
            Applications
          </a>
          <a className="flink" href="#quality">
            Quality{" "}
            &amp;
            {" "}Certifications
          </a>
          <a className="flink" href="#global">
            Global Supply
          </a>
          <a className="flink" href="#resources">
            Resources{" "}
            &amp;
            {" "}Blog
          </a>
          <a className="flink" href="#global">
            Become a Distributor
          </a>
          <a className="flink" href="#quote">
            Request a Quote
          </a>
        </div>
        <div style={{ flex: "1.3 1 260px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div className="fhead">
            Get in Touch
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
            <span style={{ flex: "none", width: "38px", height: "38px", borderRadius: "12px", background: "#ffffff", border: "1px solid #E3EBF5", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <span style={{ fontSize: "14px", lineHeight: "1.65", color: "#33415C" }}>
              5B-2, Sardar Patel Industrial Estate, Narol Vatwa Road, Narol, Ahmedabad – 382405, Gujarat, India
            </span>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <span style={{ flex: "none", width: "38px", height: "38px", borderRadius: "12px", background: "#ffffff", border: "1px solid #E3EBF5", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
              </svg>
            </span>
            <a className="flink" href="tel:+918047803808" style={{ fontWeight: "700", color: "#0B1B33" }}>
              +91-80478 03808
            </a>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <span style={{ flex: "none", width: "38px", height: "38px", borderRadius: "12px", background: "#ffffff", border: "1px solid #E3EBF5", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 6-10 7L2 6" />
              </svg>
            </span>
            <a className="flink" href="#contact">
              [Add company email]
            </a>
          </div>
          <div style={{ fontSize: "12.5px", lineHeight: "1.7", color: "#51607A", padding: "12px 14px", borderRadius: "14px", background: "#ffffff", border: "1px solid #E3EBF5" }}>
            GSTIN 24BUCPK4083N1ZD · IEC 0815001444 · Udyam GJ-01-0044320
          </div>
        </div>
      </div>
      <div className="wrap" style={{ position: "relative" }}>
        <div aria-hidden="true" style={{ fontWeight: "800", fontSize: "clamp(64px, 13vw, 190px)", lineHeight: ".85", letterSpacing: "-6px", textAlign: "center", background: "linear-gradient(180deg, rgba(11,111,216,.16) 0%, rgba(11,111,216,0) 92%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", whiteSpace: "nowrap", overflow: "hidden", userSelect: "none" }}>
          SAKU GUMS
        </div>
      </div>
      <div style={{ position: "relative", borderTop: "1px solid #DCE6F2", background: "rgba(255,255,255,.6)" }}>
        <div className="wrap" style={{ paddingTop: "22px", paddingBottom: "22px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "14px", fontSize: "13px", color: "#51607A" }}>
          <span>
            © 2026 Saku Gums Industries. All rights reserved.
          </span>
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            <a className="flink" href="#top" style={{ fontSize: "13px" }}>
              Privacy Policy
            </a>
            <a className="flink" href="#top" style={{ fontSize: "13px" }}>
              Terms{" "}
              &amp;
              {" "}Conditions
            </a>
            <a className="flink" href="#top" style={{ fontSize: "13px" }}>
              Sitemap
            </a>
          </div>
          <a href="#top" aria-label="Back to top" className="btn-primary" style={{ width: "46px", height: "46px", borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
