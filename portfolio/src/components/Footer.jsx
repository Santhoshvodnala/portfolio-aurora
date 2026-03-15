import { useTheme, useAurora } from "../hooks";
import { personal } from "../data";

const SOCIAL = [
  { label: "GitHub", href: personal.github },
  { label: "LinkedIn", href: personal.linkedin },
  { label: "Email", href: `mailto:${personal.email}` },
];

export default function Footer() {
  const [dark] = useTheme();
  const c = useAurora(dark);
  const txt = dark ? "#94a3b8" : "#475569";
  const bdr = dark ? "rgba(255,255,255,0.07)" : "rgba(100,116,139,0.14)";

  return (
    <footer
      style={{
        borderTop: `1px solid ${bdr}`,
        padding: "28px 24px 20px",
        background: dark ? "rgba(5,8,24,0.4)" : "rgba(255,255,255,0.6)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
          }}
        >
          {/* Name + intern badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 9,
                background: c.grad,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 4px 12px ${c.glow1}`,
              }}
            >
              <span
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontWeight: 800,
                  fontSize: 12,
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
                fontSize: 13,
                color: txt,
              }}
            >
              Santhosh Vodnala
            </span>
            {/* Infosys intern badge */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                padding: "3px 10px",
                borderRadius: 20,
                background: dark
                  ? "rgba(0,116,199,0.12)"
                  : "rgba(0,116,199,0.08)",
                border: `1px solid ${dark ? "rgba(0,116,199,0.3)" : "rgba(0,116,199,0.2)"}`,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#0074C7",
                  boxShadow: "0 0 5px rgba(0,116,199,0.6)",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontSize: 10,
                  fontWeight: 700,
                  color: dark ? "#38a8f5" : "#0055a5",
                  letterSpacing: "0.04em",
                }}
              >
                Intern @ Infosys
              </span>
            </span>
          </div>

          {/* Social */}
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontWeight: 600,
                  fontSize: 12,
                  color: c.accent,
                  textDecoration: "none",
                  opacity: 0.7,
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.7")}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div
          style={{
            marginTop: 18,
            paddingTop: 14,
            borderTop: `1px solid ${bdr}`,
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'Outfit',sans-serif",
              fontSize: 11,
              color: txt,
              opacity: 0.5,
            }}
          >
            © {new Date().getFullYear()} Santhosh Vodnala
          </p>
        </div>
      </div>
    </footer>
  );
}
