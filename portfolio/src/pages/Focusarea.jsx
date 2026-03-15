import { useState, useEffect } from "react";
import {
  useTheme,
  useAurora,
  useReveal,
  av,
  SectionLabel,
  SectionTitle,
} from "../hooks";

const AREAS = [
  {
    id: "backend",
    icon: "⚙",
    title: "Backend Engineering",
    desc: "Scalable Spring Boot microservices with RESTful APIs, JWT-secured endpoints, RBAC, and transactional service layers built for high-traffic production systems.",
    tags: [
      "Spring Boot",
      "Java",
      "Hibernate",
      "REST APIs",
      "JWT",
      "Microservices",
    ],
    color: "#38bdf8",
    glow: "rgba(56,189,248,",
    accent: "#0ea5e9",
  },
  {
    id: "frontend",
    icon: "⚛",
    title: "Frontend Development",
    desc: "Component-driven React applications with clean architecture, responsive layouts, and optimised rendering pipelines powering 5000+ concurrent user platforms.",
    tags: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind", "Vite"],
    color: "#f472b6",
    glow: "rgba(244,114,182,",
    accent: "#ec4899",
  },
  {
    id: "cloud",
    icon: "☁",
    title: "Cloud & DevOps",
    desc: "Zero-downtime deployments on AWS EC2 with Docker containerisation, Jenkins CI/CD pipelines, and 99.9% uptime SLAs across staging and production.",
    tags: ["Docker", "AWS EC2", "Jenkins", "CI/CD", "Linux", "Nginx"],
    color: "#34d399",
    glow: "rgba(52,211,153,",
    accent: "#10b981",
  },
  {
    id: "database",
    icon: "🗄",
    title: "Database Design",
    desc: "Relational and NoSQL schema design with JPA/Hibernate ORM, query optimisation, index tuning, and data modelling across PostgreSQL, MySQL and MongoDB.",
    tags: ["PostgreSQL", "MySQL", "MongoDB", "JPA", "Hibernate", "Query Opt"],
    color: "#a78bfa",
    glow: "rgba(167,139,250,",
    accent: "#8b5cf6",
  },
  {
    id: "security",
    icon: "🔐",
    title: "Sec & OAuth",
    desc: "JWT stateless auth, Spring Security filter chains, OAuth 2.0 / OIDC integration, bcrypt hashing, OTP email verification, and RBAC across multi-tenant systems.",
    tags: ["Spring Security", "JWT", "OAuth 2.0", "OIDC", "bcrypt", "RBAC"],
    color: "#fb923c",
    glow: "rgba(251,146,60,",
    accent: "#f97316",
  },
  {
    id: "system",
    icon: "🧩",
    title: "System Design",
    desc: "Architecting scalable platforms and analytics engines using microservices patterns, SOLID principles, clean layered architecture, and event-driven design.",
    tags: ["Microservices", "SOLID", "MVC", "OOP", "Clean Arch", "REST Design"],
    color: "#facc15",
    glow: "rgba(250,204,21,",
    accent: "#eab308",
  },
];

function FocusCard({ area, dark }) {
  const [hov, setHov] = useState(false);
  const cardBg = dark
    ? hov
      ? `${area.glow}0.10)`
      : "rgba(255,255,255,0.025)"
    : hov
      ? `${area.glow}0.07)`
      : "rgba(255,255,255,0.70)";
  const borderCol = hov
    ? `${area.glow}0.55)`
    : dark
      ? "rgba(255,255,255,0.07)"
      : "rgba(100,116,139,0.14)";
  const shadow = hov
    ? dark
      ? `0 8px 40px ${area.glow}0.22),0 0 0 1px ${area.glow}0.3)`
      : `0 8px 32px ${area.glow}0.18),0 0 0 1px ${area.glow}0.22)`
    : dark
      ? "0 2px 16px rgba(0,0,0,0.25)"
      : "0 2px 12px rgba(0,0,0,0.06)";
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "24px 22px",
        borderRadius: 18,
        background: cardBg,
        border: `1.5px solid ${borderCol}`,
        backdropFilter: "blur(16px)",
        boxShadow: shadow,
        transform: hov ? "translateY(-5px)" : "translateY(0)",
        transition: "all 0.28s cubic-bezier(0.34,1.2,0.64,1)",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -30,
          right: -30,
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: `${area.glow}${hov ? "0.18)" : "0)"}`,
          transition: "background 0.35s",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: 12,
          background: hov
            ? `${area.glow}0.18)`
            : dark
              ? "rgba(255,255,255,0.06)"
              : "rgba(0,0,0,0.04)",
          border: `1.5px solid ${hov ? area.glow + "0.4)" : dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.07)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          marginBottom: 16,
          transition: "background 0.25s,border-color 0.25s,transform 0.25s",
          transform: hov ? "scale(1.08)" : "scale(1)",
        }}
      >
        {area.icon}
      </div>
      <div
        style={{
          fontFamily: "'Outfit',sans-serif",
          fontWeight: 800,
          fontSize: "1rem",
          marginBottom: 8,
          lineHeight: 1.25,
          color: hov ? area.color : dark ? "#f1f5f9" : "#0f172a",
          transition: "color 0.2s",
        }}
      >
        {area.title}
      </div>
      <div
        style={{
          fontFamily: "'Manrope',sans-serif",
          fontWeight: 400,
          fontSize: "0.8rem",
          lineHeight: 1.75,
          color: dark ? "#94a3b8" : "#475569",
          marginBottom: 18,
        }}
      >
        {area.desc}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {area.tags.map((tag) => (
          <span
            key={tag}
            style={{
              padding: "3px 10px",
              borderRadius: 6,
              fontFamily: "'Outfit',sans-serif",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.04em",
              background: hov
                ? `${area.glow}0.14)`
                : dark
                  ? "rgba(255,255,255,0.05)"
                  : "rgba(0,0,0,0.05)",
              border: `1px solid ${hov ? area.glow + "0.32)" : dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
              color: hov ? area.color : dark ? "#94a3b8" : "#475569",
              transition: "all 0.2s",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: hov ? 0 : "50%",
          right: hov ? 0 : "50%",
          height: 2,
          borderRadius: 2,
          background: `linear-gradient(90deg,${area.color},${area.accent})`,
          transition: "left 0.35s ease,right 0.35s ease",
        }}
      />
    </div>
  );
}

export default function FocusAreas() {
  const [dark] = useTheme();
  const c = useAurora(dark);
  const [ref, vis] = useReveal(0.05);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  const [isMid, setIsMid] = useState(() => window.innerWidth < 1024);
  useEffect(() => {
    const fn = () => {
      setIsMobile(window.innerWidth < 768);
      setIsMid(window.innerWidth < 1024);
    };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  const cols = isMobile ? "1fr" : isMid ? "repeat(2,1fr)" : "repeat(3,1fr)";

  return (
    <div
      ref={ref}
      style={{
        padding: isMobile ? "60px 20px 60px" : "96px 24px 80px",
        maxWidth: 960,
        margin: "0 auto",
      }}
    >
      <SectionLabel c={c}>WHAT I DO</SectionLabel>
      <SectionTitle c={c} vis={vis} delay={0}>
        My <span className="aurora-text">Focus Areas</span>
      </SectionTitle>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: cols,
          gap: 16,
          ...av(vis, 0.1),
        }}
      >
        {AREAS.map((area, i) => (
          <div
            key={area.id}
            style={{
              opacity: vis ? 1 : 0,
              transform: vis ? "translateY(0)" : "translateY(28px)",
              transition: `opacity 0.55s ${0.08 * i}s ease,transform 0.55s ${0.08 * i}s ease`,
            }}
          >
            <FocusCard area={area} dark={dark} />
          </div>
        ))}
      </div>
    </div>
  );
}
