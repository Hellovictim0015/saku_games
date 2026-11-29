/* eslint-disable @next/next/no-img-element */
import type { HomeState } from '../useHomeState';

// ========== 12. REQUEST A QUOTE ==========
export default function Quote({ v }: { v: HomeState }) {
  return (
    <section id="quote" style={{ padding: "0 0 96px" }}>
      <div className="wrap">
        <div style={{ display: "flex", flexWrap: "wrap", borderRadius: "32px", overflow: "hidden", border: "1px solid #E3EBF5", boxShadow: "0 30px 70px rgba(11,60,130,.10)", background: "#ffffff" }}>
          <div style={{ flex: "1 1 380px", minWidth: "0", position: "relative", padding: "52px 44px", display: "flex", flexDirection: "column", gap: "18px", overflow: "hidden", background: "linear-gradient(160deg, #EAF3FF 0%, #F4EFFF 100%)" }}>
            <img src="/images/quote-bg.webp" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "78% center", opacity: ".9" }} />
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(240,246,255,.97) 0%, rgba(240,246,255,.9) 48%, rgba(240,246,255,.25) 78%, rgba(240,246,255,0) 100%)" }} />
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "18px" }}>
              <span className="eyebrow" style={{ alignSelf: "flex-start", background: "#ffffff" }}>
                REQUEST A QUOTE
              </span>
              <h2 className="h2" style={{ fontSize: "38px" }}>
                Tell us what you need. We’ll send{" "}
                <span className="grad-text">
                  pricing{" "}
                  &amp;
                  {" "}samples.
                </span>
              </h2>
              <p className="lead" style={{ fontSize: "16px" }}>
                Share your product, quantity and application — our team will recommend the right grade and reply with a quotation.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "6px" }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "center", fontSize: "15px", fontWeight: "600" }}>
                  <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#ffffff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2.6" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  Free samples for evaluation
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center", fontSize: "15px", fontWeight: "600" }}>
                  <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#ffffff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2.6" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  Technical support from our R
                  &amp;
                  D team
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center", fontSize: "15px", fontWeight: "600" }}>
                  <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#ffffff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B6FD8" strokeWidth="2.6" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  Bulk, export{" "}
                  &amp;
                  {" "}distributor pricing
                </div>
              </div>
            </div>
          </div>
          <form style={{ flex: "1.4 1 520px", minWidth: "0", padding: "48px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px" }}>
            <div>
              <label className="lbl" htmlFor="q-name">
                Full Name *
              </label>
              <input className="field" id="q-name" type="text" placeholder="Your name" />
            </div>
            <div>
              <label className="lbl" htmlFor="q-co">
                Company Name
              </label>
              <input className="field" id="q-co" type="text" placeholder="Company / mill name" />
            </div>
            <div>
              <label className="lbl" htmlFor="q-email">
                Email *
              </label>
              <input className="field" id="q-email" type="email" placeholder="you@company.com" />
            </div>
            <div>
              <label className="lbl" htmlFor="q-phone">
                Phone *
              </label>
              <input className="field" id="q-phone" type="tel" placeholder="+91" />
            </div>
            <div>
              <label className="lbl" htmlFor="q-country">
                Country
              </label>
              <select className="field" id="q-country">
                <option>
                  India
                </option>
                <option>
                  Bangladesh
                </option>
                <option>
                  Sri Lanka
                </option>
                <option>
                  UAE
                </option>
                <option>
                  Other
                </option>
              </select>
            </div>
            <div>
              <label className="lbl" htmlFor="q-prod">
                Product
              </label>
              <select className="field" id="q-prod">
                <option>
                  Select a product category
                </option>
                <option>
                  Printing Chemicals{" "}
                  &amp;
                  {" "}Auxiliaries
                </option>
                <option>
                  Textile Auxiliaries
                </option>
                <option>
                  Textile Chemicals
                </option>
                <option>
                  Textile Softeners
                </option>
                <option>
                  Dyeing Auxiliaries
                </option>
                <option>
                  Finishing Chemicals
                </option>
                <option>
                  Chemical Binders
                </option>
                <option>
                  Pretreatment Auxiliaries
                </option>
              </select>
            </div>
            <div>
              <label className="lbl" htmlFor="q-qty">
                Required Quantity
              </label>
              <input className="field" id="q-qty" type="text" placeholder="e.g. 500 kg / month" />
            </div>
            <div>
              <label className="lbl" htmlFor="q-file">
                Requirement Document
              </label>
              <input className="field" id="q-file" type="file" style={{ paddingTop: "13px", fontSize: "13px" }} />
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label className="lbl" htmlFor="q-msg">
                Message
              </label>
              <textarea className="field" id="q-msg" rows={4} placeholder="Tell us about your fabric, process and application" style={{ height: "116px", paddingTop: "14px", resize: "vertical" }} />
            </div>
            <div style={{ gridColumn: "1 / -1", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "13px", color: "#51607A" }}>
                We usually reply within one business day.
              </span>
              <button type="button" className="btn-primary" style={{ height: "56px", padding: "0 34px", borderRadius: "999px", border: "none", font: "700 16px var(--font-jakarta), system-ui, sans-serif", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "10px" }}>
                Send Enquiry
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
