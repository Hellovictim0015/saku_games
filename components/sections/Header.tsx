/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import type { HomeState } from '../useHomeState';
import type { CatalogCat } from '@/lib/catalog';

// ========== HEADER (full-width, black-transparent glass, underline active) ==========
export default function Header({ v, catalog }: { v: HomeState; catalog: CatalogCat[] }) {
  return (
    <header className="glass-nav" style={{ position: "sticky", top: "0", zIndex: "30", height: "88px" }}>
      <div style={{ maxWidth: "1480px", margin: "0 auto", padding: "0 40px", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: "12px", flex: "none" }} aria-label="Saku Gums Industries home">
          <img src="/images/logo-sg.png" alt="Saku Gums Industries logo" style={{ height: "56px", width: "auto", display: "block", filter: "drop-shadow(0 4px 12px rgba(0,0,0,.35))" }} />
          <span style={{ display: "flex", flexDirection: "column", lineHeight: "1" }}>
            <span style={{ fontWeight: "800", fontSize: "19px", letterSpacing: "1px", color: "#ffffff", whiteSpace: "nowrap" }}>
              SAKU GUMS
            </span>
            <span style={{ fontSize: "9.5px", fontWeight: "600", color: "rgba(255,255,255,.7)", letterSpacing: "5.2px", marginTop: "6px", whiteSpace: "nowrap" }}>
              INDUSTRIES
            </span>
          </span>
        </a>
        <nav className="nav-links" aria-label="Main" style={{ display: "flex", alignItems: "center", gap: "6px", height: "100%" }}>
          <a className="navlink" href="#top">
            Home
          </a>
          <a className="navlink" href="#about">
            About Us
          </a>
          <div className="dd" style={{ height: "100%", display: "flex", alignItems: "center" }}>
            <a className="navlink" href="#categories">
              Products
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </a>
            <div className="dd-menu" style={{ maxHeight: "calc(100vh - 110px)", overflowY: "auto" }}>
              {catalog.map((c) => (
                <a key={c.slug} href={'/category/' + c.slug}>
                  {c.image && <img src={c.image} alt="" style={{ width: "34px", height: "34px", borderRadius: "10px", objectFit: "cover", flex: "none" }} />}
                  {c.name}
                </a>
              ))}
              <a href="/products" style={{ gridColumn: "1 / -1", marginTop: "6px", background: "#EEF5FF", color: "#0A58C2", fontWeight: "700", justifyContent: "space-between" }}>
                View complete product catalog
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
          <a className="navlink" href="#applications">
            Applications
          </a>
          <a className="navlink" href="#quality">
            Quality
          </a>
          <a className="navlink" href="#contact">
            Contact Us
          </a>
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", flex: "none" }}>
          <a className="nav-cta hide-sm" href="#quote" style={{ height: "46px", padding: "0 12px 0 20px", borderRadius: "10px", display: "inline-flex", alignItems: "center", gap: "10px", fontSize: "15px", fontWeight: "600", whiteSpace: "nowrap" }}>
            Get a Quote
            <span style={{ padding: "3px 8px", borderRadius: "6px", background: "#0B6FD8", color: "#ffffff", fontSize: "11px", fontWeight: "800", letterSpacing: ".6px" }}>
              FREE SAMPLE
            </span>
          </a>
          <button type="button" className="menu-btn nav-icon" onClick={v.toggleMenu} aria-label="Open menu" aria-expanded={v.menuOpen} style={{ background: "transparent", border: "none", cursor: "pointer" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
      {v.menuOpen && (
        <>
        <nav className="mobile-nav" aria-label="Mobile" style={{ position: "absolute", top: "88px", left: "0", right: "0", maxHeight: "calc(100vh - 88px)", overflowY: "auto", background: "rgba(8,15,30,.88)", backdropFilter: "blur(20px)", padding: "8px 24px 24px", display: "flex", flexDirection: "column", borderTop: "1px solid rgba(255,255,255,.1)" }}>
          <a href="#top" onClick={v.closeMenu} style={{ padding: "15px 4px", borderBottom: "1px solid rgba(255,255,255,.1)", color: "#ffffff", fontWeight: "600" }}>
            Home
          </a>
          <a href="#about" onClick={v.closeMenu} style={{ padding: "15px 4px", borderBottom: "1px solid rgba(255,255,255,.1)", color: "#ffffff", fontWeight: "600" }}>
            About Us
          </a>
          <a href="#categories" onClick={v.closeMenu} style={{ padding: "15px 4px", borderBottom: "1px solid rgba(255,255,255,.1)", color: "#ffffff", fontWeight: "600" }}>
            Products
          </a>
          {catalog.map((c) => (
            <a key={c.slug} href={'/category/' + c.slug} style={{ flex: "none", padding: "11px 4px 11px 18px", borderBottom: "1px solid rgba(255,255,255,.08)", color: "rgba(255,255,255,.8)", fontSize: "14px" }}>
              {c.name}
            </a>
          ))}
          <a href="#applications" onClick={v.closeMenu} style={{ padding: "15px 4px", borderBottom: "1px solid rgba(255,255,255,.1)", color: "#ffffff", fontWeight: "600" }}>
            Applications
          </a>
          <a href="#quality" onClick={v.closeMenu} style={{ padding: "15px 4px", borderBottom: "1px solid rgba(255,255,255,.1)", color: "#ffffff", fontWeight: "600" }}>
            Quality
          </a>
          <a href="#contact" onClick={v.closeMenu} style={{ padding: "15px 4px", color: "#ffffff", fontWeight: "600" }}>
            Contact Us
          </a>
          <a className="nav-cta" href="#quote" onClick={v.closeMenu} style={{ marginTop: "12px", height: "50px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15px", fontWeight: "700" }}>
            Get a Quote
          </a>
        </nav>
        </>
      )}
    </header>
  );
}
