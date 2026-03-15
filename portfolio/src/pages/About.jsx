import { useState, useEffect, useRef } from "react";
import {
  useTheme,
  useAurora,
  useReveal,
  av,
  SectionLabel,
  SectionTitle,
  GradBtn,
} from "../hooks";
import { personal, stats, certifications } from "../data";

function JNTUHLogo({ size = 52 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <circle
        cx="32"
        cy="32"
        r="30"
        fill="#1a3a6b"
        stroke="#c9a84c"
        strokeWidth="2.2"
      />
      <circle
        cx="32"
        cy="32"
        r="24"
        fill="none"
        stroke="#c9a84c"
        strokeWidth="0.7"
        opacity="0.35"
      />
      <text
        x="32"
        y="27"
        textAnchor="middle"
        fill="#c9a84c"
        style={{
          fontFamily: "'Outfit',sans-serif",
          fontWeight: 800,
          fontSize: "11px",
          letterSpacing: "0.05em",
        }}
      >
        JNTU
      </text>
      <text
        x="32"
        y="38"
        textAnchor="middle"
        fill="#ffffff"
        style={{
          fontFamily: "'Outfit',sans-serif",
          fontWeight: 600,
          fontSize: "7px",
          letterSpacing: "0.08em",
        }}
      >
        HYDERABAD
      </text>
      <path
        d="M12 46 Q32 52 52 46"
        stroke="#c9a84c"
        strokeWidth="0.9"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}

const BTECH = {
  degree: "Bachelor of Technology — Computer Science & Engineering",
  university: "Jawaharlal Nehru Technological University Hyderabad (JNTUH)",
  college: "JNTUH UNIVERSITY COLLEGE OF ENGINEERING RAJANNA SIRCILLA",
  period: "2021 – 2025",
  status: "Graduated",
  relevantCourses: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
    "Web Technologies",
    "Cloud Computing",
    "Machine Learning",
    "Software Engineering",
    "Full-Stack Development",
  ],
  activities: [
    "Final Year Project: Student Result Portal using Spring Boot & React",
    "Technical Lead – College Tech Fest (2023)",
    "Member – CSE Department Coding Club",
    "Participated in Smart India Hackathon 2023",
  ],
};

function EducationCard({
  dark,
  c,
  txt,
  muted,
  subtle,
  surfBg,
  surfBorder,
  surfShadow,
  isMobile,
}) {
  const [expanded, setExpanded] = useState(false);
  const timerRef = useRef(null);
  const open = () => {
    setExpanded(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setExpanded(false), 10000);
  };
  const close = () => {
    clearTimeout(timerRef.current);
    setExpanded(false);
  };
  const resetTimer = () => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setExpanded(false), 10000);
  };
  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <div
      onMouseEnter={() => (expanded ? resetTimer() : open())}
      onMouseLeave={() => {}}
      style={{
        borderRadius: 22,
        background: surfBg,
        border: `1px solid ${expanded ? c.accent + "44" : surfBorder}`,
        backdropFilter: "blur(20px)",
        boxShadow: expanded
          ? dark
            ? `0 16px 48px rgba(0,0,0,0.5),0 0 0 1px ${c.accent}22`
            : `0 12px 40px rgba(0,0,0,0.12),0 0 0 1px ${c.accent}18`
          : surfShadow,
        overflow: "hidden",
        cursor: "pointer",
        transition: "border-color 0.3s,box-shadow 0.3s",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: isMobile ? 12 : 20,
          padding: isMobile ? "16px 16px" : "22px 26px",
          borderBottom: expanded ? `1px solid ${surfBorder}` : "none",
          flexWrap: isMobile ? "wrap" : "nowrap",
          background: dark
            ? "linear-gradient(135deg,rgba(26,58,107,0.35),rgba(15,23,42,0.2))"
            : "linear-gradient(135deg,rgba(219,234,254,0.6),rgba(240,249,255,0.4))",
        }}
      >
        <JNTUHLogo size={isMobile ? 40 : 52} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: "'Outfit',sans-serif",
              fontWeight: 800,
              fontSize: isMobile ? "0.82rem" : "0.95rem",
              color: txt,
              marginBottom: 3,
              lineHeight: 1.3,
            }}
          >
            {BTECH.degree}
          </div>
          <div
            style={{
              fontFamily: "'Manrope',sans-serif",
              fontSize: "0.78rem",
              color: muted,
              marginBottom: 2,
            }}
          >
            {BTECH.college}
          </div>
          {!isMobile && (
            <div
              style={{
                fontFamily: "'Manrope',sans-serif",
                fontSize: "0.72rem",
                color: subtle,
              }}
            >
              {BTECH.university}
            </div>
          )}
        </div>
        <div
          style={{
            textAlign: "right",
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 6,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 12px",
              borderRadius: 20,
              background: "rgba(34,197,94,0.12)",
              border: "1px solid rgba(34,197,94,0.25)",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#22c55e",
                boxShadow: "0 0 5px #22c55e",
              }}
            />
            <span
              style={{
                fontFamily: "'Outfit',sans-serif",
                fontSize: 10,
                fontWeight: 700,
                color: "#22c55e",
                letterSpacing: "0.06em",
              }}
            >
              {BTECH.status}
            </span>
          </div>
          <div
            style={{
              fontFamily: "'Outfit',sans-serif",
              fontSize: 12,
              fontWeight: 700,
              color: c.accent,
              letterSpacing: "0.04em",
            }}
          >
            {BTECH.period}
          </div>
          {!expanded && (
            <div
              style={{
                fontFamily: "'Outfit',sans-serif",
                fontSize: 8.5,
                fontWeight: 600,
                color: dark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)",
                letterSpacing: "0.1em",
                animation: "pulse-hint 2s ease-in-out infinite",
              }}
            >
              HOVER TO EXPAND ↓
            </div>
          )}
          {expanded && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                close();
              }}
              style={{
                background: "transparent",
                border: `1px solid ${dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"}`,
                borderRadius: 6,
                padding: "2px 8px",
                fontFamily: "'Outfit',sans-serif",
                fontSize: 9,
                fontWeight: 700,
                color: subtle,
                cursor: "pointer",
                letterSpacing: "0.08em",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = c.accent;
                e.currentTarget.style.color = c.accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = dark
                  ? "rgba(255,255,255,0.12)"
                  : "rgba(0,0,0,0.1)";
                e.currentTarget.style.color = subtle;
              }}
            >
              COLLAPSE ↑
            </button>
          )}
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateRows: expanded ? "1fr" : "0fr",
          transition: "grid-template-rows 0.45s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            }}
          >
            <div
              style={{
                padding: isMobile ? "16px" : "20px 26px",
                borderRight: isMobile ? "none" : `1px solid ${surfBorder}`,
                borderBottom: isMobile ? `1px solid ${surfBorder}` : "none",
              }}
            >
              <div
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: subtle,
                  marginBottom: 12,
                }}
              >
                RELEVANT COURSEWORK
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {BTECH.relevantCourses.map((course, i) => (
                  <span
                    key={i}
                    style={{
                      padding: "4px 11px",
                      borderRadius: 7,
                      fontFamily: "'Manrope',sans-serif",
                      fontSize: 10,
                      fontWeight: 500,
                      background: dark
                        ? "rgba(167,139,250,0.1)"
                        : "rgba(167,139,250,0.08)",
                      border: `1px solid ${dark ? "rgba(167,139,250,0.22)" : "rgba(167,139,250,0.18)"}`,
                      color: dark ? "#a78bfa" : "#7c3aed",
                    }}
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ padding: isMobile ? "16px" : "20px 26px" }}>
              <div
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: subtle,
                  marginBottom: 12,
                }}
              >
                ACTIVITIES & ACHIEVEMENTS
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {BTECH.activities.map((act, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: 9,
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        flexShrink: 0,
                        marginTop: 5,
                        background: c.accent,
                        boxShadow: `0 0 5px ${c.accent}55`,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "'Manrope',sans-serif",
                        fontSize: "0.78rem",
                        fontWeight: 400,
                        color: muted,
                        lineHeight: 1.6,
                      }}
                    >
                      {act}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {expanded && (
            <div
              style={{
                height: 2,
                background: dark
                  ? "rgba(255,255,255,0.05)"
                  : "rgba(0,0,0,0.05)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  background: `linear-gradient(90deg,${c.accent},#38bdf8)`,
                  animation: "shrink-bar 10s linear forwards",
                  transformOrigin: "left",
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const [dark] = useTheme();
  const c = useAurora(dark);
  const [ref, vis] = useReveal(0.04);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  const txt = dark ? "#f1f5f9" : "#0f172a";
  const muted = dark ? "#94a3b8" : "#334155";
  const subtle = dark ? "#64748b" : "#475569";
  const surfBg = dark ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.72)";
  const surfBorder = dark ? "rgba(255,255,255,0.07)" : "rgba(100,116,139,0.16)";
  const surfShadow = dark
    ? "0 4px 24px rgba(0,0,0,0.35)"
    : "0 2px 16px rgba(0,0,0,0.07)";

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
      <SectionLabel c={c}>ABOUT ME</SectionLabel>
      <SectionTitle c={c} vis={vis} delay={0}>
        Who I <span className="aurora-text">am</span>
      </SectionTitle>

      <div style={{ ...av(vis, 0.06), marginBottom: 48 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "200px 1fr",
            gap: isMobile ? 24 : 40,
            marginBottom: 36,
            alignItems: "start",
          }}
        >
          {/* Photo */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                position: "relative",
                width: isMobile ? 160 : 200,
                height: isMobile ? 160 : 200,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: -5,
                  borderRadius: "50%",
                  background: `conic-gradient(${c.accent},#38bdf8,#a78bfa,#34d399,${c.accent})`,
                  opacity: 0.55,
                  animation: "spin-slow 9s linear infinite",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: -2,
                  borderRadius: "50%",
                  background: dark ? "#020b18" : "#f8fafc",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  overflow: "hidden",
                  background: dark
                    ? "linear-gradient(135deg,#1e293b,#0f172a)"
                    : "linear-gradient(135deg,#e2e8f0,#cbd5e1)",
                }}
              >
                <img
                  src="/profile.jpg"
                  alt={personal.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Outfit',sans-serif",
                    fontWeight: 800,
                    fontSize: "3rem",
                    color: c.accent,
                    zIndex: -1,
                  }}
                >
                  {personal.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
              </div>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 14px",
                borderRadius: 50,
                background: dark
                  ? "rgba(34,197,94,0.1)"
                  : "rgba(21,128,61,0.07)",
                border: `1px solid ${dark ? "rgba(34,197,94,0.28)" : "rgba(21,128,61,0.18)"}`,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#22c55e",
                  boxShadow: "0 0 6px #22c55e",
                  animation: "pulse-glow 2s infinite",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: dark ? "#22c55e" : "#15803d",
                }}
              >
                Available
              </span>
            </div>
          </div>
          {/* Bio */}
          <div>
            {[personal.bio, personal.bio2].map((p, i) => (
              <p
                key={i}
                style={{
                  fontFamily: "'Manrope',sans-serif",
                  fontSize: "0.93rem",
                  fontWeight: 400,
                  lineHeight: 1.9,
                  color: muted,
                  marginBottom: 14,
                }}
              >
                {p}
              </p>
            ))}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                margin: "18px 0",
              }}
            >
              {[
                {
                  icon: "📧",
                  text: personal.email,
                  href: `mailto:${personal.email}`,
                },
                { icon: "📍", text: personal.location, href: null },
                {
                  icon: "📞",
                  text: personal.phone,
                  href: `tel:${personal.phone}`,
                },
              ].map((item) => (
                <span
                  key={item.text}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "6px 14px",
                    borderRadius: 10,
                    fontSize: 11,
                    fontWeight: 500,
                    fontFamily: "'Manrope',sans-serif",
                    background: dark
                      ? "rgba(255,255,255,0.04)"
                      : "rgba(100,116,139,0.1)",
                    border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(100,116,139,0.18)"}`,
                    color: muted,
                  }}
                >
                  {item.icon}
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: c.accent, textDecoration: "none" }}
                    >
                      {item.text}
                    </a>
                  ) : (
                    item.text
                  )}
                </span>
              ))}
            </div>
            <GradBtn c={c} href="/resume.pdf">
              Download Resume ↓
            </GradBtn>
          </div>
        </div>
        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)",
            gap: 12,
          }}
        >
          {stats.map((s, i) => (
            <div
              key={i}
              style={{
                padding: "20px 14px",
                borderRadius: 16,
                textAlign: "center",
                background: surfBg,
                border: `1px solid ${surfBorder}`,
                backdropFilter: "blur(14px)",
                boxShadow: surfShadow,
              }}
            >
              <div
                className="aurora-text"
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontWeight: 800,
                  fontSize: "2rem",
                  lineHeight: 1,
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  fontFamily: "'Manrope',sans-serif",
                  fontSize: "0.72rem",
                  color: muted,
                  marginTop: 5,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div style={{ marginBottom: 48, ...av(vis, 0.16) }}>
        <h3
          style={{
            fontFamily: "'Outfit',sans-serif",
            fontWeight: 700,
            fontSize: "0.72rem",
            letterSpacing: "0.18em",
            color: c.accent,
            opacity: 0.8,
            marginBottom: 18,
          }}
        >
          EDUCATION
        </h3>
        <EducationCard
          dark={dark}
          c={c}
          txt={txt}
          muted={muted}
          subtle={subtle}
          surfBg={surfBg}
          surfBorder={surfBorder}
          surfShadow={surfShadow}
          isMobile={isMobile}
        />
      </div>

      {/* Certifications */}
      <div style={av(vis, 0.26)}>
        <h3
          style={{
            fontFamily: "'Outfit',sans-serif",
            fontWeight: 700,
            fontSize: "0.72rem",
            letterSpacing: "0.18em",
            color: c.accent,
            opacity: 0.8,
            marginBottom: 16,
          }}
        >
          CERTIFICATIONS
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))",
            gap: 10,
          }}
        >
          {certifications.map((cert, i) => (
            <a
              key={i}
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "none" }}
            >
              <div
                style={{
                  padding: "16px 18px",
                  borderRadius: 14,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: surfBg,
                  border: `1px solid ${surfBorder}`,
                  backdropFilter: "blur(12px)",
                  cursor: "pointer",
                  boxShadow: surfShadow,
                  transition: "transform 0.18s ease,box-shadow 0.18s ease",
                }}
                onMouseEnter={(el) => {
                  el.currentTarget.style.transform = "translateY(-2px)";
                  el.currentTarget.style.boxShadow = dark
                    ? `0 8px 28px rgba(0,0,0,0.4),0 0 0 1px ${c.accent}22`
                    : `0 6px 22px rgba(0,0,0,0.1),0 0 0 1px ${c.accent}18`;
                }}
                onMouseLeave={(el) => {
                  el.currentTarget.style.transform = "translateY(0)";
                  el.currentTarget.style.boxShadow = surfShadow;
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "'Outfit',sans-serif",
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      color: txt,
                    }}
                  >
                    {cert.title}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Manrope',sans-serif",
                      fontSize: "0.72rem",
                      color: muted,
                      marginTop: 3,
                    }}
                  >
                    {cert.year}
                  </div>
                </div>
                <span style={{ fontSize: 16, color: c.accent, opacity: 0.6 }}>
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
      <style>{`@keyframes spin-slow{to{transform:rotate(360deg)}}@keyframes shrink-bar{from{transform:scaleX(1)}to{transform:scaleX(0)}}@keyframes pulse-hint{0%,100%{opacity:0.22}50%{opacity:0.55}}`}</style>
    </div>
  );
}
