import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useTheme, useAurora } from "../hooks";

const NAV = [
  { label: "Experience", to: "/experience" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "Contact", to: "/contact" },
];

const Sun = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);
const Moon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);
const ChevronRight = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 18l6-6-6-6" />
  </svg>
);

const DESKTOP_BP = 1024;

export default function Navbar() {
  const [dark, toggle] = useTheme();
  const c = useAurora(dark);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => window.innerWidth < DESKTOP_BP,
  );
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = () => {
      const mobile = window.innerWidth < DESKTOP_BP;
      setIsMobile(mobile);
      if (!mobile) setOpen(false);
    };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const navBg = scrolled
    ? dark
      ? "rgba(5,8,24,0.92)"
      : "rgba(255,255,255,0.95)"
    : "transparent";
  const navBorder = scrolled
    ? dark
      ? "rgba(255,255,255,0.07)"
      : "rgba(100,116,139,0.14)"
    : "transparent";
  const linkText = dark ? "#94a3b8" : "#475569";
  const logoText = dark ? "#94a3b8" : "#334155";
  const linkActive = dark ? "rgba(168,85,247,0.10)" : "rgba(147,51,234,0.08)";
  const thBg = dark ? "rgba(255,255,255,0.06)" : "rgba(100,116,139,0.08)";
  const thBorder = dark ? "rgba(255,255,255,0.09)" : "rgba(100,116,139,0.18)";
  const thColor = dark ? "#c084fc" : "#7c3aed";

  return (
    <>
      {/* ── Navbar ── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: isMobile ? "0 16px" : "0 40px",
          height: scrolled ? 60 : 74,
          background: navBg,
          backdropFilter: scrolled ? "blur(22px)" : "none",
          borderBottom: `1px solid ${navBorder}`,
          transition:
            "height 0.3s ease, background 0.3s ease, border-color 0.3s ease",
        }}
      >
        {/* Logo */}
        <NavLink
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              background: c.grad,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 4px 16px ${c.glow1}`,
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.08)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <span
              style={{
                fontFamily: "'Outfit',sans-serif",
                fontWeight: 800,
                fontSize: 15,
                color: "#fff",
              }}
            >
              SV
            </span>
          </div>
          <span
            style={{
              fontFamily: "'Outfit',sans-serif",
              fontWeight: 600,
              fontSize: isMobile ? 13 : 13.5,
              color: logoText,
            }}
          >
            Santhosh Vodnala
          </span>
        </NavLink>

        {/* Desktop nav */}
        {!isMobile && (
          <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
            {NAV.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                style={({ isActive }) => ({
                  fontFamily: "'Outfit',sans-serif",
                  fontWeight: isActive ? 600 : 400,
                  fontSize: 13.5,
                  padding: "6px 14px",
                  borderRadius: 10,
                  color: isActive ? c.accent : linkText,
                  background: isActive ? linkActive : "transparent",
                  textDecoration: "none",
                  transition: "all 0.18s",
                })}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = c.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = linkText;
                }}
              >
                {label}
              </NavLink>
            ))}
          </div>
        )}

        {/* Right controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {/* Theme toggle — always */}
          <button
            onClick={toggle}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: thBg,
              border: `1px solid ${thBorder}`,
              cursor: "pointer",
              color: thColor,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.08)";
              e.currentTarget.style.borderColor = c.accent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.borderColor = thBorder;
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>

          {/* Resume — desktop only */}
          {!isMobile && (
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              style={{
                fontFamily: "'Outfit',sans-serif",
                fontWeight: 700,
                fontSize: 12,
                padding: "8px 18px",
                borderRadius: 10,
                background: c.grad,
                color: "#fff",
                boxShadow: `0 4px 14px ${c.glow1}`,
                textDecoration: "none",
                transition: "all 0.2s",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = `0 8px 24px ${c.glow1}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = `0 4px 14px ${c.glow1}`;
              }}
            >
              Resume ↗
            </a>
          )}

          {/* Hamburger — mobile only */}
          {isMobile && (
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 5,
                background: open
                  ? dark
                    ? "rgba(168,85,247,0.12)"
                    : "rgba(147,51,234,0.09)"
                  : "transparent",
                border: `1px solid ${open ? c.accent + "55" : "transparent"}`,
                cursor: "pointer",
                transition: "all 0.22s",
                padding: 0,
              }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    height: 1.8,
                    borderRadius: 2,
                    background: open ? c.accent : dark ? "#94a3b8" : "#64748b",
                    width: i === 1 ? (open ? 20 : 12) : 20,
                    transform: open
                      ? i === 0
                        ? "translateY(6.8px) rotate(45deg)"
                        : i === 2
                          ? "translateY(-6.8px) rotate(-45deg)"
                          : "scaleX(0)"
                      : "none",
                    transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
                    transformOrigin: "center",
                  }}
                />
              ))}
            </button>
          )}
        </div>
      </nav>

      {/* ── Mobile drawer — only when isMobile ── */}
      {isMobile && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 38,
              background: dark ? "rgba(0,0,0,0.55)" : "rgba(0,0,0,0.18)",
              backdropFilter: "blur(3px)",
              opacity: open ? 1 : 0,
              pointerEvents: open ? "all" : "none",
              transition: "opacity 0.3s ease",
            }}
          />

          {/* Drawer panel */}
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              zIndex: 39,
              background: dark ? "rgba(5,8,24,0.98)" : "rgba(255,255,255,1)",
              backdropFilter: "blur(28px)",
              borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(100,116,139,0.12)"}`,
              paddingTop: 84,
              paddingBottom: 28,
              paddingLeft: 20,
              paddingRight: 20,
              transform: open ? "translateY(0)" : "translateY(-100%)",
              transition: "transform 0.38s cubic-bezier(0.4,0,0.2,1)",
              boxShadow: open
                ? dark
                  ? "0 20px 60px rgba(0,0,0,0.6)"
                  : "0 20px 40px rgba(0,0,0,0.08)"
                : "none",
            }}
          >
            {/* Nav links */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                marginBottom: 20,
              }}
            >
              {NAV.map(({ label, to }, i) => (
                <NavLink
                  key={to}
                  to={to}
                  style={({ isActive }) => ({
                    fontFamily: "'Outfit',sans-serif",
                    fontWeight: 700,
                    fontSize: 18,
                    padding: "12px 16px",
                    borderRadius: 12,
                    color: isActive ? c.accent : dark ? "#f1f5f9" : "#0f172a",
                    background: isActive ? linkActive : "transparent",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    transform: open ? "translateX(0)" : "translateX(-16px)",
                    opacity: open ? 1 : 0,
                    transition: `transform 0.35s ${i * 0.06}s ease, opacity 0.35s ${i * 0.06}s ease, background 0.15s`,
                  })}
                >
                  <span>{label}</span>
                  <span style={{ opacity: 0.35 }}>
                    <ChevronRight />
                  </span>
                </NavLink>
              ))}
            </div>

            {/* Divider */}
            <div
              style={{
                height: 1,
                background: dark
                  ? "rgba(255,255,255,0.07)"
                  : "rgba(100,116,139,0.12)",
                marginBottom: 20,
              }}
            />

            {/* Theme + Resume row */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <button
                onClick={toggle}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 12,
                  flex: 1,
                  background: dark
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(100,116,139,0.07)",
                  border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(100,116,139,0.15)"}`,
                  cursor: "pointer",
                  fontFamily: "'Outfit',sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  color: dark ? "#94a3b8" : "#475569",
                }}
              >
                {dark ? <Sun /> : <Moon />}
                <span>{dark ? "Light mode" : "Dark mode"}</span>
              </button>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "10px 18px",
                  borderRadius: 12,
                  background: c.grad,
                  color: "#fff",
                  fontFamily: "'Outfit',sans-serif",
                  fontWeight: 700,
                  fontSize: 13,
                  textDecoration: "none",
                  boxShadow: `0 4px 14px ${c.glow1}`,
                  whiteSpace: "nowrap",
                }}
              >
                Resume ↗
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}
