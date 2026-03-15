import { useState, useEffect } from "react";
import {
  useTheme,
  useAurora,
  useReveal,
  av,
  SectionLabel,
  SectionTitle,
  Tag,
} from "../hooks";
import { projects, personal } from "../data";

const CATS = ["All", ...new Set(projects.map((p) => p.category))];

function ProjectCard({ p, c, dark, isMobile }) {
  const [hov, setHov] = useState(false);
  const txt = dark ? "#f1f5f9" : "#0f172a";
  const muted = dark ? "#94a3b8" : "#475569";
  const subtle = dark ? "#64748b" : "#64748b";

  return (
    <div
      style={{
        borderRadius: 20,
        padding: isMobile ? "18px" : "24px",
        display: "flex",
        flexDirection: "column",
        background: hov
          ? dark
            ? "rgba(255,255,255,0.05)"
            : "rgba(255,255,255,0.9)"
          : dark
            ? "rgba(255,255,255,0.025)"
            : "rgba(255,255,255,0.7)",
        border: `1px solid ${hov ? (dark ? "rgba(255,255,255,0.14)" : "rgba(100,116,139,0.3)") : dark ? "rgba(255,255,255,0.07)" : "rgba(100,116,139,0.14)"}`,
        boxShadow: hov
          ? dark
            ? "0 8px 32px rgba(0,0,0,0.4)"
            : "0 8px 28px rgba(0,0,0,0.1)"
          : dark
            ? "0 2px 12px rgba(0,0,0,0.25)"
            : "0 2px 8px rgba(0,0,0,0.06)",
        backdropFilter: "blur(14px)",
        transition: "all 0.22s ease",
        cursor: "default",
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 14,
        }}
      >
        <span
          style={{
            padding: "3px 10px",
            borderRadius: 8,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.1em",
            fontFamily: "'Outfit',sans-serif",
            background: dark
              ? "rgba(167,139,250,0.1)"
              : "rgba(167,139,250,0.08)",
            border: `1px solid ${dark ? "rgba(167,139,250,0.2)" : "rgba(167,139,250,0.16)"}`,
            color: dark ? "#a78bfa" : "#7c3aed",
          }}
        >
          {p.category}
        </span>
        <div style={{ display: "flex", gap: 14 }}>
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            style={{
              fontFamily: "'Outfit',sans-serif",
              fontWeight: 700,
              fontSize: 12,
              color: hov ? (dark ? "#a78bfa" : "#7c3aed") : subtle,
              textDecoration: "none",
              transition: "color 0.2s",
            }}
          >
            GitHub ↗
          </a>
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              style={{
                fontFamily: "'Outfit',sans-serif",
                fontWeight: 700,
                fontSize: 12,
                color: hov ? (dark ? "#38bdf8" : "#0ea5e9") : subtle,
                textDecoration: "none",
                transition: "color 0.2s",
              }}
            >
              Live ↗
            </a>
          )}
        </div>
      </div>
      <h3
        style={{
          fontFamily: "'Outfit',sans-serif",
          fontWeight: 700,
          fontSize: isMobile ? "1rem" : "1.1rem",
          lineHeight: 1.3,
          color: hov ? (dark ? "#a78bfa" : "#7c3aed") : txt,
          transition: "color 0.2s",
          marginBottom: 4,
        }}
      >
        {p.title}
      </h3>
      <p
        style={{
          fontFamily: "'Outfit',sans-serif",
          fontWeight: 500,
          fontSize: "0.78rem",
          color: subtle,
          marginBottom: 12,
        }}
      >
        {p.subtitle}
      </p>
      <p
        style={{
          fontFamily: "'Manrope',sans-serif",
          fontWeight: 300,
          fontSize: "0.875rem",
          lineHeight: 1.78,
          color: muted,
          flex: 1,
          marginBottom: 18,
        }}
      >
        {p.desc}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {p.tech.map((t) => (
          <Tag
            key={t}
            c={{
              tagBg: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
              tagBorder: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
              tagText: dark ? "#94a3b8" : "#475569",
            }}
          >
            {t}
          </Tag>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [dark] = useTheme();
  const c = useAurora(dark);
  const [ref, vis] = useReveal(0.05);
  const [active, setActive] = useState("All");
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 640);
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);
  const muted = dark ? "#94a3b8" : "#475569";

  return (
    <div
      ref={ref}
      style={{
        minHeight: "100vh",
        padding: isMobile ? "90px 20px 60px" : "112px 24px 80px",
        maxWidth: 960,
        margin: "0 auto",
      }}
    >
      <SectionLabel c={c}>PROJECTS</SectionLabel>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
          marginBottom: 32,
        }}
      >
        <SectionTitle c={c} vis={vis} delay={0} style={{ marginBottom: 0 }}>
          Things I've <span className="aurora-text">built</span>
        </SectionTitle>
        <a
          href={personal.github}
          target="_blank"
          rel="noreferrer"
          style={{
            fontFamily: "'Outfit',sans-serif",
            fontWeight: 700,
            fontSize: 12,
            color: muted,
            textDecoration: "none",
            opacity: 0.8,
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = c.accent;
            e.currentTarget.style.opacity = 1;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = muted;
            e.currentTarget.style.opacity = 0.8;
          }}
        >
          All on GitHub ↗
        </a>
      </div>
      {/* Filter pills */}
      <div
        style={{
          ...av(vis, 0.08),
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 36,
        }}
      >
        {CATS.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            style={{
              padding: "6px 18px",
              borderRadius: 50,
              fontSize: 12,
              fontWeight: 700,
              fontFamily: "'Outfit',sans-serif",
              letterSpacing: "0.05em",
              cursor: "pointer",
              transition: "all 0.2s",
              background:
                active === cat
                  ? c.grad
                  : dark
                    ? "rgba(255,255,255,0.04)"
                    : "rgba(168,85,247,0.05)",
              color: active === cat ? "#fff" : muted,
              border: `1px solid ${active === cat ? "transparent" : dark ? "rgba(255,255,255,0.09)" : "rgba(100,116,139,0.15)"}`,
              boxShadow: active === cat ? `0 4px 16px ${c.glow1}` : "none",
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile
            ? "1fr"
            : "repeat(auto-fill,minmax(360px,1fr))",
          gap: 20,
        }}
      >
        {filtered.map((p, i) => (
          <div key={p.title} style={av(vis, 0.1 + i * 0.08)}>
            <ProjectCard p={p} c={c} dark={dark} isMobile={isMobile} />
          </div>
        ))}
      </div>
    </div>
  );
}
