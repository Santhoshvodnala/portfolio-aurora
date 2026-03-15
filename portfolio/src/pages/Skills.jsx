import { useState, useEffect } from "react";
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
import { skills, skillLevels } from "../data";

const BAR_GROUPS = [
  {
    label: "Backend",
    items: [
      "Java (Core Java, OOP)",
      "Spring Boot",
      "Spring Security",
      "RESTful APIs",
      "JWT",
    ],
  },
  {
    label: "Frontend",
    items: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    label: "Databases & Tools",
    items: ["MySQL", "PostgreSQL", "Git", "Linux"],
  },
];

function SkillBar({ name, level, vis, delay, c, dark }) {
  const muted = dark ? "#94a3b8" : "#475569";
  return (
    <div
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateX(0)" : "translateX(-14px)",
        transition: `opacity 0.5s ${delay}s ease,transform 0.5s ${delay}s ease`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 6,
        }}
      >
        <span
          style={{
            fontFamily: "'Manrope',sans-serif",
            fontSize: "0.82rem",
            fontWeight: 500,
            color: muted,
          }}
        >
          {name}
        </span>
        <span
          style={{
            fontFamily: "'Outfit',sans-serif",
            fontSize: "0.72rem",
            fontWeight: 700,
            color: c.accent,
            opacity: 0.7,
          }}
        >
          {level}%
        </span>
      </div>
      <div
        style={{
          height: 3,
          borderRadius: 4,
          overflow: "hidden",
          background: dark ? "rgba(255,255,255,0.07)" : "rgba(168,85,247,0.09)",
        }}
      >
        <div
          style={{
            height: "100%",
            borderRadius: 4,
            width: vis ? `${level}%` : "0%",
            background: c.grad,
            boxShadow: `0 0 8px ${c.glow1}`,
            transition: `width 1.1s ${delay + 0.08}s cubic-bezier(0.4,0,0.2,1)`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [dark] = useTheme();
  const c = useAurora(dark);
  const [ref, vis] = useReveal(0.05);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 640);
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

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
      <SectionLabel c={c}>SKILLS</SectionLabel>
      <SectionTitle c={c} vis={vis} delay={0}>
        Tech I <span className="aurora-text">work with</span>
      </SectionTitle>

      {/* Bar charts */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile
            ? "1fr"
            : "repeat(auto-fill,minmax(280px,1fr))",
          gap: 18,
          marginBottom: 44,
        }}
      >
        {BAR_GROUPS.map((g, gi) => (
          <Card
            key={gi}
            c={c}
            style={{ padding: "22px 24px", ...av(vis, 0.08 + gi * 0.08) }}
          >
            <div
              style={{
                fontFamily: "'Outfit',sans-serif",
                fontWeight: 700,
                fontSize: "0.7rem",
                letterSpacing: "0.16em",
                background: c.grad,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: 18,
              }}
            >
              {g.label.toUpperCase()}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {g.items.map((sk, si) => (
                <SkillBar
                  key={sk}
                  name={sk}
                  level={skillLevels?.[sk] || 75}
                  vis={vis}
                  delay={0.12 + gi * 0.06 + si * 0.06}
                  c={c}
                  dark={dark}
                />
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* All chips — no orbit on any device here, clean tag cloud */}
      <div style={av(vis, 0.38)}>
        <h3
          style={{
            fontFamily: "'Outfit',sans-serif",
            fontWeight: 700,
            fontSize: "0.72rem",
            letterSpacing: "0.18em",
            color: c.accent,
            opacity: 0.75,
            marginBottom: 16,
          }}
        >
          ALL TECHNOLOGIES
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {Object.entries(skills).map(([cat, items], ci) => (
            <Card
              key={ci}
              c={c}
              style={{ padding: "16px 20px", ...av(vis, 0.4 + ci * 0.04) }}
            >
              <div
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontWeight: 700,
                  fontSize: "0.68rem",
                  letterSpacing: "0.15em",
                  color: c.accent,
                  opacity: 0.65,
                  marginBottom: 10,
                }}
              >
                {cat.toUpperCase()}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {items.map((sk) => (
                  <Tag key={sk} c={c}>
                    {sk}
                  </Tag>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
