import { useState, useEffect, useRef } from "react";

// ── DOM sync — called immediately on every theme change ───────────────────────
function applyThemeToDOM(dark) {
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  document.body.classList.toggle("dark", dark);
  document.body.style.setProperty(
    "background-color",
    dark ? "#020b18" : "#f8fafc",
    "important",
  );
  document.body.style.setProperty(
    "color",
    dark ? "#f1f5f9" : "#0f172a",
    "important",
  );
}

// ── useTheme ──────────────────────────────────────────────────────────────────
export function useTheme() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    const initial = saved
      ? saved === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    // Apply immediately during init so page never flashes
    applyThemeToDOM(initial);
    return initial;
  });

  const toggle = () => {
    setDark((prev) => {
      const next = !prev;
      // Apply to DOM synchronously — before React re-renders
      applyThemeToDOM(next);
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };

  // Belt-and-suspenders: also sync in effect in case anything resets it
  useEffect(() => {
    applyThemeToDOM(dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return [dark, toggle];
}

// ── useAurora ─────────────────────────────────────────────────────────────────
export function useAurora(dark) {
  if (!dark) {
    return {
      bg: "#f8fafc",
      text: "#0f172a",
      muted: "#334155",
      subtle: "#64748b",
      accent: "#7c3aed",
      accent2: "#0ea5e9",
      accentPink: "#db2777",
      grad: "linear-gradient(135deg,#7c3aed 0%,#0ea5e9 100%)",
      gradReverse: "linear-gradient(135deg,#0ea5e9 0%,#7c3aed 100%)",
      glow1: "rgba(124,58,237,0.22)",
      glow2: "rgba(14,165,233,0.22)",
      glowPink: "rgba(219,39,119,0.18)",
      border: "rgba(100,116,139,0.18)",
      borderHov: "rgba(100,116,139,0.35)",
      surface: "rgba(255,255,255,0.85)",
      surfaceHov: "rgba(255,255,255,0.95)",
      shadow: "0 2px 12px rgba(0,0,0,0.07)",
      shadowHov: "0 8px 28px rgba(0,0,0,0.12)",
      tagBg: "rgba(124,58,237,0.08)",
      tagBorder: "rgba(124,58,237,0.18)",
      tagText: "#6d28d9",
    };
  }
  return {
    bg: "#020b18",
    text: "#f1f5f9",
    muted: "#94a3b8",
    subtle: "#64748b",
    accent: "#a855f7",
    accent2: "#38bdf8",
    accentPink: "#ec4899",
    grad: "linear-gradient(135deg,#a855f7 0%,#38bdf8 100%)",
    gradReverse: "linear-gradient(135deg,#38bdf8 0%,#a855f7 100%)",
    glow1: "rgba(168,85,247,0.35)",
    glow2: "rgba(56,189,248,0.3)",
    glowPink: "rgba(236,72,153,0.25)",
    border: "rgba(255,255,255,0.09)",
    borderHov: "rgba(255,255,255,0.18)",
    surface: "rgba(255,255,255,0.04)",
    surfaceHov: "rgba(255,255,255,0.08)",
    shadow: "0 4px 24px rgba(0,0,0,0.4)",
    shadowHov: "0 8px 40px rgba(0,0,0,0.55)",
    tagBg: "rgba(168,85,247,0.12)",
    tagBorder: "rgba(168,85,247,0.25)",
    tagText: "#c084fc",
  };
}

// ── useReveal ─────────────────────────────────────────────────────────────────
export function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVis(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

// ── av ────────────────────────────────────────────────────────────────────────
export function av(vis, delay = 0) {
  return {
    opacity: vis ? 1 : 0,
    transform: vis ? "translateY(0)" : "translateY(20px)",
    transition: `opacity 0.55s ${delay}s ease, transform 0.55s ${delay}s ease`,
  };
}

// ── SectionLabel ──────────────────────────────────────────────────────────────
export function SectionLabel({ c, children }) {
  return (
    <div
      style={{
        fontFamily: "'Outfit',sans-serif",
        fontSize: "0.68rem",
        fontWeight: 700,
        letterSpacing: "0.22em",
        color: c.accent,
        opacity: 0.75,
        marginBottom: 8,
        textTransform: "uppercase",
      }}
    >
      {children}
    </div>
  );
}

// ── SectionTitle ──────────────────────────────────────────────────────────────
export function SectionTitle({ c, vis, delay = 0, children, style = {} }) {
  return (
    <h2
      style={{
        fontFamily: "'Outfit',sans-serif",
        fontWeight: 800,
        fontSize: "clamp(1.8rem,4vw,2.8rem)",
        lineHeight: 1.1,
        letterSpacing: "-0.025em",
        color: c.text,
        marginBottom: 40,
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.6s ${delay}s ease, transform 0.6s ${delay}s ease`,
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

// ── Card ──────────────────────────────────────────────────────────────────────
export function Card({ c, children, style = {} }) {
  return (
    <div
      style={{
        background: c.surface,
        border: `1px solid ${c.border}`,
        borderRadius: 18,
        boxShadow: c.shadow,
        backdropFilter: "blur(14px)",
        transition: "all 0.22s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ── Tag ───────────────────────────────────────────────────────────────────────
export function Tag({ c, children }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "3px 10px",
        borderRadius: 6,
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: "0.06em",
        fontFamily: "'Outfit',sans-serif",
        background: c.tagBg,
        border: `1px solid ${c.tagBorder}`,
        color: c.tagText,
      }}
    >
      {children}
    </span>
  );
}

// ── GradBtn ───────────────────────────────────────────────────────────────────
export function GradBtn({ c, href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 22px",
        borderRadius: 12,
        fontFamily: "'Outfit',sans-serif",
        fontWeight: 700,
        fontSize: 13,
        background: c.grad,
        color: "#fff",
        textDecoration: "none",
        boxShadow: `0 4px 18px ${c.glow1}`,
        transition: "all 0.2s",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.boxShadow = `0 8px 28px ${c.glow1}`)
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.boxShadow = `0 4px 18px ${c.glow1}`)
      }
    >
      {children}
    </a>
  );
}
