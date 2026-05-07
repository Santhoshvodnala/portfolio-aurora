import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useRef,
} from "react";

/* ─────────────── Theme ─────────────── */
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    const s = localStorage.getItem("au-theme");
    return s ? s === "dark" : true;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.classList.toggle("light", !dark);
    document.body.classList.toggle("dark", dark);
    document.body.classList.toggle("light", !dark);
    localStorage.setItem("au-theme", dark ? "dark" : "light");
  }, [dark]);

  const toggle = useCallback(() => setDark((d) => !d), []);

  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return [ctx.dark, ctx.toggle];
}

/* ─────────────── Aurora color tokens ─────────────── */
export function useAurora(dark) {
  return dark
    ? {
        bg: "#050818",
        bg2: "#080d1f",
        surface: "rgba(255,255,255,0.035)",
        surfaceHov: "rgba(168,85,247,0.07)",
        border: "rgba(168,85,247,0.16)",
        borderHov: "rgba(168,85,247,0.38)",
        text: "#f0eeff",
        muted: "rgba(240,238,255,0.52)",
        subtle: "rgba(240,238,255,0.28)",
        accent: "#a855f7",
        accent2: "#06b6d4",
        accentPink: "#ec4899",
        grad: "linear-gradient(135deg,#ec4899,#a855f7,#06b6d4)",
        gradHoriz: "linear-gradient(90deg,#ec4899,#a855f7,#06b6d4)",
        tagBg: "rgba(168,85,247,0.1)",
        tagBorder: "rgba(168,85,247,0.22)",
        tagText: "#c084fc",
        glow1: "rgba(168,85,247,0.14)",
        glow2: "rgba(6,182,212,0.09)",
        glowPink: "rgba(236,72,153,0.1)",
        shadow: "0 8px 32px rgba(168,85,247,0.15)",
        shadowHov: "0 16px 48px rgba(168,85,247,0.22)",
      }
    : {
        bg: "#f5f3ff",
        bg2: "#ede9fe",
        surface: "rgba(255,255,255,0.85)",
        surfaceHov: "rgba(168,85,247,0.05)",
        border: "rgba(168,85,247,0.14)",
        borderHov: "rgba(168,85,247,0.35)",
        text: "#1e1333",
        muted: "rgba(30,19,51,0.55)",
        subtle: "rgba(30,19,51,0.32)",
        accent: "#9333ea",
        accent2: "#0891b2",
        accentPink: "#db2777",
        grad: "linear-gradient(135deg,#ec4899,#a855f7,#06b6d4)",
        gradHoriz: "linear-gradient(90deg,#ec4899,#a855f7,#06b6d4)",
        tagBg: "rgba(147,51,234,0.08)",
        tagBorder: "rgba(147,51,234,0.18)",
        tagText: "#7e22ce",
        glow1: "rgba(168,85,247,0.09)",
        glow2: "rgba(6,182,212,0.06)",
        glowPink: "rgba(219,39,119,0.07)",
        shadow: "0 4px 20px rgba(168,85,247,0.1)",
        shadowHov: "0 10px 36px rgba(168,85,247,0.16)",
      };
}

/* ─────────────── Scroll reveal ─────────────── */
export function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVis(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

/* ─────────────── Animation style helper ─────────────── */
export function av(vis, delay = 0, dir = "up") {
  const fromY = dir === "up" ? "26px" : "-26px";
  return {
    opacity: vis ? 1 : 0,
    transform: vis
      ? "translateY(0) scale(1)"
      : `translateY(${fromY}) scale(0.98)`,
    transition: `opacity 0.6s ${delay}s ease, transform 0.6s ${delay}s ease`,
  };
}

/* ─────────────── Shared UI atoms ─────────────── */
export function SectionLabel({ c, children }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 8,
      }}
    >
      <div
        style={{ width: 22, height: 2, borderRadius: 2, background: c.grad }}
      />
      <span
        className="aurora-text"
        style={{
          fontFamily: "'Outfit',sans-serif",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.22em",
        }}
      >
        {children}
      </span>
    </div>
  );
}

export function SectionTitle({ c, vis, delay = 0, children }) {
  return (
    <h2
      style={{
        ...av(vis, delay),
        fontFamily: "'Outfit',sans-serif",
        fontWeight: 800,
        fontSize: "clamp(1.9rem,4vw,2.8rem)",
        letterSpacing: "-0.025em",
        color: c.text,
        lineHeight: 1.1,
        marginBottom: "2.8rem",
      }}
    >
      {children}
    </h2>
  );
}

export function Card({ c, children, style = {}, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      className="card-hover"
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? c.surfaceHov : c.surface,
        border: `1px solid ${hov ? c.borderHov : c.border}`,
        borderRadius: 20,
        backdropFilter: "blur(14px)",
        boxShadow: hov ? c.shadowHov : c.shadow,
        transition: "all 0.22s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Tag({ c, children }) {
  return (
    <span
      style={{
        padding: "4px 12px",
        borderRadius: 8,
        fontSize: 11,
        fontWeight: 600,
        background: c.tagBg,
        border: `1px solid ${c.tagBorder}`,
        color: c.tagText,
        fontFamily: "'Outfit',sans-serif",
        letterSpacing: "0.03em",
        transition: "all 0.15s",
        display: "inline-block",
      }}
    >
      {children}
    </span>
  );
}

export function GradBtn({ c, children, href, onClick, outline = false }) {
  const [hov, setHov] = useState(false);
  const style = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "10px 22px",
    borderRadius: 12,
    fontSize: 13,
    fontWeight: 700,
    fontFamily: "'Outfit',sans-serif",
    cursor: "pointer",
    textDecoration: "none",
    transition: "all 0.2s ease",
    transform: hov ? "translateY(-2px) scale(1.03)" : "translateY(0) scale(1)",
    ...(outline
      ? {
          background: "transparent",
          border: `1.5px solid ${c.accent}`,
          color: c.accent,
          boxShadow: hov ? `0 4px 20px ${c.glow1}` : "none",
        }
      : {
          background: c.grad,
          border: "none",
          color: "#fff",
          boxShadow: hov ? `0 8px 28px ${c.glow1}` : `0 4px 14px ${c.glow1}`,
        }),
  };
  if (href)
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        style={style}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
      >
        {children}
      </a>
    );
  return (
    <button
      style={style}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {children}
    </button>
  );
}
