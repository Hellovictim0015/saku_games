/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import type { HomeState } from '../useHomeState';

// ========== 10. RESOURCES + BLOG ==========
export type BlogCard = { tag: string; t: string; d: string; img: string; href: string };

export default function Resources({ v, posts }: { v: HomeState; posts: BlogCard[] }) {
  const cards: BlogCard[] = posts.length ? posts : v.posts.map((p: Omit<BlogCard, 'href'>) => ({ ...p, href: '/blog' }));
  return (
    <section id="resources" style={{ padding: "96px 0", background: "#F5F9FF" }}>
      <div className="wrap">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "36px" }}>
          <span className="eyebrow" style={{ alignSelf: "flex-start" }}>
            TECHNICAL RESOURCES
          </span>
          <h2 className="h2">
            Documents{" "}
            &amp;
            {" "}know-how for{" "}
            <span className="grad-text">
              your process team
            </span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "16px", marginBottom: "60px" }}>
          <a href="#resources" className="card lift" style={{ display: "flex", gap: "16px", alignItems: "center", padding: "22px", color: "#0B1B33" }}>
            <div style={{ flex: "none", width: "54px", height: "54px", borderRadius: "16px", background: "#EAF3FF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", color: "#0B6FD8", fontSize: "14px" }}>
              TDS
            </div>
            <div>
              <div style={{ fontWeight: "800", fontSize: "16px" }}>
                Technical Data Sheets
              </div>
              <div style={{ fontSize: "13.5px", color: "#51607A", marginTop: "3px" }}>
                Specs, dosage{" "}
                &amp;
                {" "}usage
              </div>
            </div>
          </a>
          <a href="#resources" className="card lift" style={{ display: "flex", gap: "16px", alignItems: "center", padding: "22px", color: "#0B1B33" }}>
            <div style={{ flex: "none", width: "54px", height: "54px", borderRadius: "16px", background: "#F1ECFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", color: "#6A4DE0", fontSize: "14px" }}>
              SDS
            </div>
            <div>
              <div style={{ fontWeight: "800", fontSize: "16px" }}>
                Safety Data Sheets
              </div>
              <div style={{ fontSize: "13.5px", color: "#51607A", marginTop: "3px" }}>
                Handling, storage{" "}
                &amp;
                {" "}safety
              </div>
            </div>
          </a>
          <a href="#resources" className="card lift" style={{ display: "flex", gap: "16px", alignItems: "center", padding: "22px", color: "#0B1B33" }}>
            <div style={{ flex: "none", width: "54px", height: "54px", borderRadius: "16px", background: "#FFF4DB", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", color: "#A86A00", fontSize: "14px" }}>
              COA
            </div>
            <div>
              <div style={{ fontWeight: "800", fontSize: "16px" }}>
                Certificates of Analysis
              </div>
              <div style={{ fontSize: "13.5px", color: "#51607A", marginTop: "3px" }}>
                Batch-wise test results
              </div>
            </div>
          </a>
          <a href="#resources" className="card lift" style={{ display: "flex", gap: "16px", alignItems: "center", padding: "22px", color: "#0B1B33" }}>
            <div style={{ flex: "none", width: "54px", height: "54px", borderRadius: "16px", background: "#E3F7EE", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#11744A" strokeWidth="2" aria-hidden="true">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z" />
                <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
              </svg>
            </div>
            <div>
              <div style={{ fontWeight: "800", fontSize: "16px" }}>
                Product Selection Guide
              </div>
              <div style={{ fontSize: "13.5px", color: "#51607A", marginTop: "3px" }}>
                Find the right chemistry
              </div>
            </div>
          </a>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "22px" }}>
          <h3 style={{ margin: "0", fontWeight: "800", fontSize: "28px", letterSpacing: "-.6px" }}>
            Latest from the blog
          </h3>
          <a href="/blog" style={{ fontWeight: "700", padding: "12px 0" }}>
            Read all articles →
          </a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          {cards.map((b, i) => (
            <Fragment key={i}>
              <a href={b.href} className="card lift zoom" style={{ display: "flex", flexDirection: "column", overflow: "hidden", color: "#0B1B33", padding: "10px" }}>
                <div style={{ height: "200px", overflow: "hidden", borderRadius: "18px" }}>
                  <img src={b.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: "18px 12px 12px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ alignSelf: "flex-start", padding: "5px 10px", borderRadius: "999px", background: "#EAF3FF", fontSize: "11.5px", fontWeight: "800", letterSpacing: ".8px", color: "#0A58C2" }}>
                    {b.tag}
                  </span>
                  <span style={{ fontWeight: "800", fontSize: "19px", lineHeight: "1.35" }}>
                    {b.t}
                  </span>
                  <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#51607A" }}>
                    {b.d}
                  </span>
                </div>
              </a>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
