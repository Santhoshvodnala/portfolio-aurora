import { useEffect, useState } from "react";
import {
  useTheme,
  useAurora,
  useReveal,
  av,
  SectionLabel,
  SectionTitle,
  Card,
  Tag,
} from "../hooks";
import { experience } from "../data";

export default function Experience() {
  const [dark] = useTheme();
  const c = useAurora(dark);
  const [ref, vis] = useReveal(0.05);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 640);
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  const txt = dark ? "#f1f5f9" : "#0f172a";
  const muted = dark ? "#94a3b8" : "#475569";

  return (
    <div
      ref={ref}
      style={{
        minHeight: "110vh",
        padding: isMobile ? "90px 20px 60px" : "112px 24px 80px",
        maxWidth: 860,
        margin: "0 auto",
      }}
    >
      <SectionLabel c={c}>EXPERIENCE</SectionLabel>
      <SectionTitle c={c} vis={vis} delay={0}>
        Where I've <span className="aurora-text">worked</span>
      </SectionTitle>

      <div style={{ position: "relative" }}>
        {/* Timeline line — desktop only */}
        {!isMobile && (
          <div
            style={{
              position: "absolute",
              left: 20,
              top: 8,
              bottom: 0,
              width: 1,
              background: `linear-gradient(to bottom,${c.accentPink},${c.accent},${c.accent2},transparent)`,
              borderRadius: 2,
            }}
          />
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {experience.map((exp, i) => (
            <div
              key={i}
              style={{
                ...av(vis, 0.1 + i * 0.1),
                display: "flex",
                gap: isMobile ? 0 : 32,
              }}
            >
              {/* Timeline dot */}
              {!isMobile && (
                <div
                  style={{
                    flexDirection: "column",
                    alignItems: "center",
                    minWidth: 40,
                    paddingTop: 22,
                    display: "flex",
                  }}
                >
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      background: c.grad,
                      boxShadow: `0 0 12px ${c.glow1},0 0 24px ${c.glowPink}`,
                      zIndex: 1,
                    }}
                  />
                </div>
              )}
              {/* Card */}
              <div style={{ flex: 1 }}>
                <Card
                  c={c}
                  style={{ padding: isMobile ? "18px 16px" : "24px 28px" }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: 12,
                      marginBottom: 18,
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          fontFamily: "'Outfit',sans-serif",
                          fontWeight: 700,
                          fontSize: isMobile ? "1rem" : "1.1rem",
                          color: txt,
                          marginBottom: 4,
                        }}
                      >
                        {exp.role}
                      </h3>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          flexWrap: "wrap",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "'Outfit',sans-serif",
                            fontWeight: 700,
                            fontSize: "0.9rem",
                            background: c.grad,
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }}
                        >
                          {exp.company}
                        </span>
                        <span
                          style={{
                            width: 3,
                            height: 3,
                            borderRadius: "50%",
                            background: muted,
                            display: "inline-block",
                          }}
                        />
                        <span
                          style={{
                            fontFamily: "'Manrope',sans-serif",
                            fontSize: "0.8rem",
                            color: muted,
                          }}
                        >
                          {exp.type}
                        </span>
                      </div>
                    </div>
                    <span
                      style={{
                        padding: "4px 14px",
                        borderRadius: 50,
                        fontSize: 11,
                        fontWeight: 700,
                        fontFamily: "'Outfit',sans-serif",
                        background: "rgba(34,197,94,0.1)",
                        color: "#22c55e",
                        border: "1px solid rgba(34,197,94,0.22)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {exp.current && (
                        <span
                          style={{
                            marginRight: 6,
                            display: "inline-block",
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            background: "#22c55e",
                            boxShadow: "0 0 6px #22c55e",
                            animation: "pulse-glow 2s infinite",
                          }}
                        />
                      )}
                      {exp.period}
                    </span>
                  </div>
                  <ul
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    {exp.points.map((pt, j) => (
                      <li
                        key={j}
                        style={{
                          display: "flex",
                          gap: 12,
                          fontFamily: "'Manrope',sans-serif",
                          fontSize: "0.875rem",
                          fontWeight: 300,
                          lineHeight: 1.75,
                          color: muted,
                        }}
                      >
                        <span
                          style={{
                            width: 5,
                            height: 5,
                            borderRadius: "50%",
                            background: c.accent,
                            flexShrink: 0,
                            marginTop: 8,
                          }}
                        />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          ))}
          {/* Placeholder */}
          <div
            style={{
              ...av(vis, 0.28),
              display: "flex",
              gap: isMobile ? 0 : 32,
            }}
          >
            {!isMobile && <div style={{ minWidth: 40 }} />}
            <div
              style={{
                flex: 1,
                borderRadius: 20,
                padding: "20px 20px",
                border: `1.5px dashed ${dark ? "rgba(168,85,247,0.18)" : "rgba(147,51,234,0.15)"}`,
              }}
            >
              <p
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontWeight: 500,
                  fontSize: "0.88rem",
                  color: dark ? "#64748b" : "#94a3b8",
                }}
              >
                More exciting roles coming soon…
              </p>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes pulse-glow{0%,100%{opacity:0.6}50%{opacity:1}}`}</style>
    </div>
  );
}
