import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useTheme, useAurora } from "../hooks";
import { personal, roles, stats, certifications } from "../data";

// ── Nebula canvas background ──────────────────────────────────────────────────
function NebulaBackground({ dark }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H;

    const blobs = [
      { x: 0.15, y: 0.25, r: 0.38, hue: 270, speed: 0.00012 },
      { x: 0.8, y: 0.2, r: 0.3, hue: 200, speed: 0.00009 },
      { x: 0.6, y: 0.78, r: 0.32, hue: 310, speed: 0.00014 },
      { x: 0.35, y: 0.65, r: 0.22, hue: 185, speed: 0.00017 },
      { x: 0.9, y: 0.6, r: 0.26, hue: 250, speed: 0.00011 },
    ];
    const blobAngles = blobs.map(() => Math.random() * Math.PI * 2);
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.3,
      a: Math.random() * 0.7,
      da: (Math.random() - 0.5) * 0.003,
      vy: -(Math.random() * 0.00008 + 0.00003),
    }));

    const resize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;
    };
    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    const draw = () => {
      t++;
      ctx.clearRect(0, 0, W, H);
      blobs.forEach((blob, i) => {
        blobAngles[i] += blob.speed;
        const bx = (blob.x + Math.cos(blobAngles[i]) * 0.08) * W;
        const by = (blob.y + Math.sin(blobAngles[i] * 0.7) * 0.06) * H;
        const br = blob.r * Math.min(W, H);
        const alpha = dark ? 0.13 : 0.07;
        const grd = ctx.createRadialGradient(bx, by, 0, bx, by, br);
        grd.addColorStop(0, `hsla(${blob.hue},80%,65%,${alpha})`);
        grd.addColorStop(0.45, `hsla(${blob.hue + 20},70%,55%,${alpha * 0.5})`);
        grd.addColorStop(1, `hsla(${blob.hue},60%,45%,0)`);
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
      });
      for (let s = 0; s < 3; s++) {
        const sx =
          ((t * (0.18 + s * 0.07) + s * W * 0.4) % (W * 1.5)) - W * 0.25;
        const grd = ctx.createLinearGradient(sx, 0, sx + W * 0.18, H);
        const a = dark ? 0.022 : 0.012;
        grd.addColorStop(0, "transparent");
        grd.addColorStop(
          0.4,
          `rgba(${s === 0 ? "168,85,247" : s === 1 ? "56,189,248" : "52,211,153"},${a})`,
        );
        grd.addColorStop(1, "transparent");
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, W, H);
      }
      particles.forEach((p) => {
        p.a += p.da;
        if (p.a < 0.05 || p.a > 0.72) p.da *= -1;
        p.y -= p.vy;
        if (p.y < -0.01) p.y = 1.01;
        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(200,210,255,${p.a * 0.6})`
          : `rgba(100,90,150,${p.a * 0.25})`;
        ctx.fill();
      });
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [dark]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

// ── Orbit ─────────────────────────────────────────────────────────────────────
const ORBIT_CATS = {
  frontend: {
    label: "Frontend",
    color: "#f472b6",
    glow: "#f472b888",
    rx: 0.4,
    ry: 0.08,
    speed: 0.00025,
    skills: [
      { name: "React.js", icon: "⚛" },
      { name: "JavaScript", icon: "JS" },
      { name: "HTML5", icon: "H5" },
      { name: "CSS3", icon: "C3" },
    ],
  },
  backend: {
    label: "Backend",
    color: "#38bdf8",
    glow: "#38bdf888",
    rx: 0.44,
    ry: 0.14,
    speed: -0.00016,
    skills: [
      { name: "Java", icon: "☕" },
      { name: "Spring Boot", icon: "🍃" },
      { name: "Spring MVC", icon: "⚙" },
      { name: "Hibernate", icon: "♦" },
      { name: "Spring Security", icon: "🔒" },
      { name: "REST APIs", icon: "⇄" },
      { name: "OOP", icon: "◈" },
    ],
  },
  database: {
    label: "Database",
    color: "#a78bfa",
    glow: "#a78bfa88",
    rx: 0.46,
    ry: 0.2,
    speed: 0.00011,
    skills: [
      { name: "MySQL", icon: "🗄" },
      { name: "PostgreSQL", icon: "⬡" },
    ],
  },
  devops: {
    label: "DevOps",
    color: "#34d399",
    glow: "#34d39988",
    rx: 0.48,
    ry: 0.26,
    speed: -0.00008,
    skills: [
      { name: "Docker", icon: "🐳" },
      { name: "AWS", icon: "☁" },
      { name: "Linux", icon: "🐧" },
      { name: "Eclipse", icon: "◉" },
      { name: "VS Code", icon: "⬡" },
    ],
  },
};

function initAngles() {
  const a = {};
  Object.entries(ORBIT_CATS).forEach(([key, cat]) => {
    a[key] = cat.skills.map((_, i) => (i / cat.skills.length) * Math.PI * 2);
  });
  return a;
}

function drawNeuralWeb(ctx, pos, W, H, ts) {
  const all = [];
  Object.entries(pos).forEach(([key, chips]) =>
    chips.forEach((p) => all.push({ ...p, key, color: ORBIT_CATS[key].color })),
  );
  const THRESH = Math.min(W, H) * 0.32;
  for (let i = 0; i < all.length; i++)
    for (let j = i + 1; j < all.length; j++) {
      const a = all[i],
        b = all[j];
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      if (dist > THRESH) continue;
      const fade = 1 - dist / THRESH;
      const pulse =
        0.4 + 0.6 * Math.abs(Math.sin(ts * 0.0006 + i * 0.4 + j * 0.2));
      const gr = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      if (a.key === b.key) {
        const hex = Math.round(fade * pulse * 200)
          .toString(16)
          .padStart(2, "0");
        gr.addColorStop(0, a.color + hex);
        gr.addColorStop(1, b.color + hex);
        ctx.lineWidth = 0.9 + fade * 0.8;
        ctx.setLineDash([]);
      } else {
        gr.addColorStop(0, a.color + "55");
        gr.addColorStop(0.5, "#ffffff18");
        gr.addColorStop(1, b.color + "55");
        ctx.lineWidth = 0.5;
        ctx.setLineDash([3, 6]);
      }
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = gr;
      ctx.globalAlpha = parseFloat((fade * pulse * 0.55).toFixed(2));
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.setLineDash([]);
    }
}

function HeroOrbit({ dark }) {
  const containerRef = useRef(null),
    canvasRef = useRef(null),
    rafRef = useRef(null);
  const lastRef = useRef(0),
    anglesRef = useRef(initAngles()),
    dimsRef = useRef({ W: 0, H: 0, cx: 0, cy: 0 });
  const [dims, setDims] = useState({ W: 0, H: 0, cx: 0, cy: 0 });
  const [positions, setPositions] = useState({});
  const [hovered, setHovered] = useState(null);
  const [tooltip, setTooltip] = useState(null);
  const [stars] = useState(() =>
    Array.from({ length: 35 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 0.9 + 0.2,
      a: Math.random() * 0.5,
      da: (Math.random() - 0.5) * 0.003,
    })),
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const W = el.offsetWidth,
        H = el.offsetHeight;
      const d = { W, H, cx: W / 2, cy: H / 2 };
      dimsRef.current = d;
      setDims(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!dims.W) return;
    const canvas = canvasRef.current,
      ctx = canvas.getContext("2d");
    const frame = (ts) => {
      const dt = Math.min(ts - lastRef.current, 50);
      lastRef.current = ts;
      const { W, H, cx, cy } = dimsRef.current;
      canvas.width = W;
      canvas.height = H;
      ctx.clearRect(0, 0, W, H);
      Object.entries(ORBIT_CATS).forEach(([key, cat]) => {
        anglesRef.current[key] = anglesRef.current[key].map(
          (a) => a + cat.speed * dt,
        );
      });
      const pos = {};
      Object.entries(ORBIT_CATS).forEach(([key, cat]) => {
        const rx = cat.rx * W,
          ry = cat.ry * H;
        pos[key] = anglesRef.current[key].map((a) => ({
          x: cx + rx * Math.cos(a),
          y: cy + ry * Math.sin(a),
          z: Math.sin(a),
        }));
      });
      setPositions({ ...pos });
      stars.forEach((p) => {
        p.a += p.da;
        if (p.a < 0.04 || p.a > 0.5) p.da *= -1;
        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(190,210,255,${p.a * 0.5})`
          : `rgba(80,70,140,${p.a * 0.15})`;
        ctx.fill();
      });
      Object.entries(ORBIT_CATS).forEach(([key, cat]) => {
        const rx = cat.rx * W,
          ry = cat.ry * H;
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = cat.color + "20";
        ctx.lineWidth = 0.6;
        ctx.setLineDash([5, 9]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      });
      drawNeuralWeb(ctx, pos, W, H, ts);
      const pulse = 0.28 + 0.1 * Math.sin(ts * 0.0009);
      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 38);
      cg.addColorStop(0, `rgba(56,189,248,${pulse})`);
      cg.addColorStop(1, "rgba(56,189,248,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, 38, 0, Math.PI * 2);
      ctx.fillStyle = cg;
      ctx.fill();
      rafRef.current = requestAnimationFrame(frame);
    };
    rafRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafRef.current);
  }, [dims, dark, stars]);

  const { W, H, cx, cy } = dims;
  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: 480,
      }}
    >
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      {W > 0 && (
        <div
          style={{
            position: "absolute",
            left: cx,
            top: cy,
            transform: "translate(-50%,-50%)",
            zIndex: 10,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: "50%",
              background: dark
                ? "rgba(2,10,24,0.94)"
                : "rgba(243,248,255,0.94)",
              border: `2px solid ${dark ? "#1e3a5f" : "#b8cfe8"}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              boxShadow: dark
                ? "0 0 24px rgba(56,189,248,0.2)"
                : "0 0 16px rgba(56,189,248,0.15)",
            }}
          >
            <span style={{ fontSize: 17 }}>💡</span>
            <span
              style={{
                fontFamily: "'Outfit',sans-serif",
                fontSize: 6.5,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: dark ? "#64748b" : "#94a3b8",
              }}
            >
              SKILLS
            </span>
          </div>
        </div>
      )}
      {Object.entries(ORBIT_CATS).map(([key, cat]) => {
        if (!positions[key]) return null;
        return positions[key].map((p, idx) => {
          const sk = cat.skills[idx];
          const isHov = hovered?.key === key && hovered?.idx === idx;
          const depth = (p.z + 1) / 2;
          return (
            <div
              key={`${key}-${idx}`}
              onMouseEnter={(e) => {
                setHovered({ key, idx });
                const rect = containerRef.current.getBoundingClientRect();
                const cr = e.currentTarget.getBoundingClientRect();
                setTooltip({
                  name: sk.name,
                  cat: cat.label,
                  color: cat.color,
                  x: cr.left - rect.left + cr.width / 2,
                  y: cr.top - rect.top - 38,
                });
              }}
              onMouseLeave={() => {
                setHovered(null);
                setTooltip(null);
              }}
              style={{
                position: "absolute",
                left: p.x,
                top: p.y,
                transform: `translate(-50%,-50%) scale(${isHov ? 1.25 : 1.0})`,
                zIndex: isHov ? 99 : Math.round(depth * 18 + 2),
                opacity: isHov ? 1 : 0.52 + 0.48 * depth,
                transition:
                  "transform 0.22s cubic-bezier(.34,1.56,.64,1),opacity 0.25s,box-shadow 0.2s",
                cursor: "pointer",
                minWidth: 64,
                padding: "7px 10px",
                borderRadius: 10,
                background: dark ? `${cat.color}14` : `${cat.color}18`,
                border: `1.5px solid ${cat.color}${isHov ? "cc" : "40"}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
                boxShadow: isHov
                  ? `0 0 20px ${cat.glow},0 0 40px ${cat.color}33`
                  : `0 2px 8px ${cat.color}18`,
                backdropFilter: "blur(6px)",
                userSelect: "none",
              }}
            >
              <span style={{ fontSize: 12, lineHeight: 1 }}>{sk.icon}</span>
              <span
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontSize: sk.name.length > 9 ? 8 : 9,
                  fontWeight: 700,
                  color: cat.color,
                  textAlign: "center",
                  lineHeight: 1.2,
                }}
              >
                {sk.name}
              </span>
            </div>
          );
        });
      })}
      {W > 0 && (
        <div
          style={{
            position: "absolute",
            bottom: 14,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 16,
            zIndex: 10,
            pointerEvents: "none",
          }}
        >
          {Object.entries(ORBIT_CATS).map(([key, cat]) => (
            <div
              key={key}
              style={{ display: "flex", alignItems: "center", gap: 5 }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: cat.color,
                  boxShadow: `0 0 5px ${cat.color}`,
                }}
              />
              <span
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontSize: 8.5,
                  fontWeight: 700,
                  letterSpacing: "0.07em",
                  color: dark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.4)",
                }}
              >
                {cat.label}
              </span>
            </div>
          ))}
        </div>
      )}
      {tooltip && (
        <div
          style={{
            position: "absolute",
            left: tooltip.x,
            top: tooltip.y,
            transform: "translateX(-50%)",
            zIndex: 200,
            pointerEvents: "none",
            padding: "4px 10px",
            borderRadius: 7,
            background: dark ? "rgba(10,18,36,0.96)" : "rgba(240,246,252,0.97)",
            border: `1px solid ${tooltip.color}55`,
            color: tooltip.color,
            fontFamily: "'Manrope',sans-serif",
            fontSize: 10,
            fontWeight: 600,
            whiteSpace: "nowrap",
            backdropFilter: "blur(8px)",
          }}
        >
          {tooltip.name} · {tooltip.cat}
        </div>
      )}
    </div>
  );
}

// ── Focus Areas data + card ───────────────────────────────────────────────────
const FOCUS_AREAS = [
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
    desc: "Component-driven React apps with clean architecture, responsive layouts, and optimised rendering pipelines powering 5000+ concurrent user platforms.",
    tags: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind", "Vite"],
    color: "#f472b6",
    glow: "rgba(244,114,182,",
    accent: "#ec4899",
  },
  {
    id: "cloud",
    icon: "☁",
    title: "Cloud & DevOps",
    desc: "Zero-downtime deployments on AWS EC2 with Docker containerisation, Jenkins CI/CD pipelines, and 99.9% uptime SLAs across staging and production environments.",
    tags: ["Docker", "AWS EC2", "Jenkins", "CI/CD", "Linux", "Nginx"],
    color: "#34d399",
    glow: "rgba(52,211,153,",
    accent: "#10b981",
  },
  {
    id: "database",
    icon: "🗄",
    title: "Database Design",
    desc: "Relational and NoSQL schema design with JPA/Hibernate ORM, query optimisation, index tuning, and efficient data modelling across PostgreSQL, MySQL and MongoDB.",
    tags: ["PostgreSQL", "MySQL", "MongoDB", "JPA", "Hibernate", "Query Opt"],
    color: "#a78bfa",
    glow: "rgba(167,139,250,",
    accent: "#8b5cf6",
  },
  {
    id: "security",
    icon: "🔐",
    title: "Security & OAuth",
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
      {/* corner glow */}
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
      {/* icon box */}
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
      {/* title */}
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
      {/* desc */}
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
      {/* tags */}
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
      {/* bottom accent line */}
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

// ── JNTU Logo ─────────────────────────────────────────────────────────────────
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

// ── Expandable Education Card ─────────────────────────────────────────────────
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
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          padding: "22px 26px",
          borderBottom: expanded ? `1px solid ${surfBorder}` : "none",
          background: dark
            ? "linear-gradient(135deg,rgba(26,58,107,0.35),rgba(15,23,42,0.2))"
            : "linear-gradient(135deg,rgba(219,234,254,0.6),rgba(240,249,255,0.4))",
        }}
      >
        <JNTUHLogo size={52} />
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: "'Outfit',sans-serif",
              fontWeight: 800,
              fontSize: "0.95rem",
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
              fontSize: "0.80rem",
              color: muted,
              marginBottom: 2,
            }}
          >
            {BTECH.college}
          </div>
          <div
            style={{
              fontFamily: "'Manrope',sans-serif",
              fontSize: "0.74rem",
              color: subtle,
            }}
          >
            {BTECH.university}
          </div>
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

      {/* Expandable */}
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
                padding: "20px 26px",
                borderRight: isMobile ? "none" : `1px solid ${surfBorder}`,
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
            <div style={{ padding: "20px 26px" }}>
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

// ── Home ──────────────────────────────────────────────────────────────────────
export default function Home() {
  const [dark] = useTheme();
  const c = useAurora(dark);
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(true);
  const [vis, setVis] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  const aboutRef = useRef(null);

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

  useEffect(() => {
    setTimeout(() => setVis(true), 100);
  }, []);

  useEffect(() => {
    const word = roles[roleIdx];
    let i = typing ? 0 : word.length;
    const iv = setInterval(
      () => {
        if (typing) {
          i++;
          setText(word.slice(0, i));
          if (i === word.length) {
            clearInterval(iv);
            setTimeout(() => setTyping(false), 2000);
          }
        } else {
          i--;
          setText(word.slice(0, i));
          if (i === 0) {
            clearInterval(iv);
            setRoleIdx((p) => (p + 1) % roles.length);
            setTyping(true);
          }
        }
      },
      typing ? 58 : 30,
    );
    return () => clearInterval(iv);
  }, [roleIdx, typing]);

  const a = (d = 0) => ({
    opacity: vis ? 1 : 0,
    transform: vis ? "translateY(0)" : "translateY(24px)",
    transition: `opacity 0.65s ${d}s ease,transform 0.65s ${d}s ease`,
  });

  const scrollToAbout = () =>
    aboutRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <NebulaBackground dark={dark} />

      {/* vignette */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1,
          background: dark
            ? "radial-gradient(ellipse 80% 80% at 50% 50%,transparent 40%,rgba(0,0,0,0.55) 100%)"
            : "radial-gradient(ellipse 80% 80% at 50% 50%,transparent 40%,rgba(255,255,255,0.55) 100%)",
        }}
      />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        style={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          alignItems: "center",
          maxWidth: 1160,
          margin: "0 auto",
          padding: isMobile ? "100px 20px 60px" : "80px 24px",
          gap: 0,
        }}
      >
        {/* LEFT */}
        <div style={{ paddingRight: isMobile ? 0 : 32 }}>
          <div style={{ ...a(0), marginBottom: 28 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 18px",
                borderRadius: 50,
                fontFamily: "'Outfit',sans-serif",
                fontWeight: 600,
                fontSize: 11,
                letterSpacing: "0.1em",
                color: c.accent,
                background: dark
                  ? "rgba(168,85,247,0.1)"
                  : "rgba(147,51,234,0.08)",
                border: `1px solid ${c.border}`,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#22c55e",
                  boxShadow: "0 0 8px #22c55e",
                  animation: "pulse-glow 2s infinite",
                }}
              />
              Open to Opportunities
            </span>
          </div>

          <h1
            style={{
              ...a(0.1),
              fontFamily: "'Outfit',sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.6rem,6vw,5rem)",
              lineHeight: 1.03,
              letterSpacing: "-0.035em",
              color: txt,
              marginBottom: 0,
            }}
          >
            {personal.name.split(" ")[0]}{" "}
            <span className="aurora-shimmer">
              {personal.name.split(" ")[1]}
            </span>
          </h1>

          <div
            style={{
              ...a(0.2),
              height: 38,
              display: "flex",
              alignItems: "center",
              marginTop: 16,
              marginBottom: 18,
            }}
          >
            <span
              style={{
                fontFamily: "'Manrope',sans-serif",
                fontSize: "clamp(0.95rem,2vw,1.15rem)",
                fontWeight: 300,
                color: muted,
              }}
            >
              I'm a{" "}
              <span
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontWeight: 700,
                  background: c.grad,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {text}
                <span
                  style={{
                    display: "inline-block",
                    width: 2,
                    height: "1em",
                    background: c.accent,
                    verticalAlign: "middle",
                    marginLeft: 2,
                    animation: "blink 0.85s step-end infinite",
                  }}
                />
              </span>
            </span>
          </div>

          <p
            style={{
              ...a(0.28),
              fontFamily: "'Manrope',sans-serif",
              fontSize: "clamp(0.85rem,1.5vw,0.95rem)",
              fontWeight: 300,
              lineHeight: 1.9,
              color: muted,
              maxWidth: 480,
              marginBottom: 32,
            }}
          >
            {personal.bio}
          </p>

          <div
            style={{
              ...a(0.36),
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              marginBottom: 44,
            }}
          >
            {[
              { to: "/projects", label: "View Projects →", primary: true },
              { to: "/contact", label: "Hire Me", primary: false },
            ].map((btn) => (
              <Link
                key={btn.to}
                to={btn.to}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "10px 24px",
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'Outfit',sans-serif",
                  textDecoration: "none",
                  transition: "all 0.2s",
                  ...(btn.primary
                    ? {
                        background: c.grad,
                        color: "#fff",
                        boxShadow: `0 4px 22px ${c.glow1}`,
                      }
                    : {
                        background: "transparent",
                        border: `1.5px solid ${c.border}`,
                        color: c.accent,
                      }),
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-2px) scale(1.03)";
                  if (btn.primary)
                    e.currentTarget.style.boxShadow = `0 10px 32px ${c.glow1}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  if (btn.primary)
                    e.currentTarget.style.boxShadow = `0 4px 22px ${c.glow1}`;
                }}
              >
                {btn.label}
              </Link>
            ))}
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "10px 24px",
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 700,
                fontFamily: "'Outfit',sans-serif",
                textDecoration: "none",
                transition: "all 0.2s",
                background: dark
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(30,19,51,0.04)",
                border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(30,19,51,0.09)"}`,
                color: muted,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.color = c.accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.color = muted;
              }}
            >
              GitHub ↗
            </a>
          </div>

          {/* Stats */}
          <div
            style={{
              ...a(0.46),
              display: "grid",
              gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)",
              gap: 10,
            }}
          >
            {stats.map((s, i) => (
              <div
                key={i}
                style={{
                  padding: "16px 10px",
                  borderRadius: 16,
                  textAlign: "center",
                  background: dark ? c.surface : "rgba(148,163,184,0.1)",
                  border: `1px solid ${dark ? c.border : "rgba(100,116,139,0.15)"}`,
                  backdropFilter: "blur(14px)",
                }}
              >
                <div
                  className="aurora-text"
                  style={{
                    fontFamily: "'Outfit',sans-serif",
                    fontWeight: 800,
                    fontSize: "1.6rem",
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </div>
                <div
                  style={{
                    fontFamily: "'Manrope',sans-serif",
                    fontSize: "0.68rem",
                    color: muted,
                    marginTop: 4,
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Social */}
          <div style={{ ...a(0.54), display: "flex", gap: 24, marginTop: 28 }}>
            {[
              { l: "GitHub", href: personal.github },
              { l: "LinkedIn", href: personal.linkedin },
              { l: "Email", href: `mailto:${personal.email}` },
            ].map((s) => (
              <a
                key={s.l}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontWeight: 700,
                  fontSize: 12,
                  letterSpacing: "0.08em",
                  color: c.subtle,
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = c.accent)}
                onMouseLeave={(e) => (e.currentTarget.style.color = c.subtle)}
              >
                {s.l}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT — orbit — desktop only */}
        {!isMobile && (
          <div
            style={{
              ...a(0.15),
              height: "clamp(480px,55vh,640px)",
              width: "100%",
              position: "relative",
            }}
          >
            <HeroOrbit dark={dark} />
          </div>
        )}

        {/* scroll hint */}
        <div
          style={{
            position: "absolute",
            bottom: 32,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            opacity: vis ? 0.5 : 0,
            transition: "opacity 0.7s 1s",
            cursor: "pointer",
            zIndex: 10,
          }}
          onClick={scrollToAbout}
        >
          <span
            style={{
              fontFamily: "'Outfit',sans-serif",
              fontSize: 9,
              letterSpacing: "0.22em",
              color: c.subtle,
            }}
          >
            SCROLL
          </span>
          <div
            style={{
              width: 1,
              height: 40,
              overflow: "hidden",
              background: dark
                ? "rgba(255,255,255,0.07)"
                : "rgba(168,85,247,0.12)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "40%",
                background: c.grad,
                animation: "scroll-line 2s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </section>

      {/* ── ABOUT (inline) ────────────────────────────────────────────────── */}
      <section
        ref={aboutRef}
        style={{
          position: "relative",
          zIndex: 2,
          padding: isMobile ? "60px 20px 60px" : "100px 24px 80px",
          maxWidth: 960,
          margin: "0 auto",
        }}
      >
        {/* section label */}
        <div style={{ marginBottom: 6 }}>
          <span
            style={{
              fontFamily: "'Outfit',sans-serif",
              fontSize: "0.68rem",
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: c.accent,
              opacity: 0.7,
            }}
          >
            ABOUT ME
          </span>
        </div>
        <h2
          style={{
            fontFamily: "'Outfit',sans-serif",
            fontWeight: 800,
            fontSize: "clamp(1.8rem,4vw,2.8rem)",
            lineHeight: 1.1,
            letterSpacing: "-0.025em",
            color: txt,
            marginBottom: 48,
          }}
        >
          Who I <span className="aurora-text">am</span>
        </h2>

        {/* Photo + Bio */}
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
            <div style={{ position: "relative", width: 200, height: 200 }}>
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
                  src="/Photo.jpg"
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
            <a
              href="/resume.pdf"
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
              Download Resume ↓
            </a>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)",
            gap: 12,
            marginBottom: 52,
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

        {/* Education */}
        <div style={{ marginBottom: 48 }}>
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

        {/* ── Focus Areas ─────────────────────────────────────────────── */}
        <div style={{ marginBottom: 52 }}>
          <div style={{ marginBottom: 6 }}>
            <span
              style={{
                fontFamily: "'Outfit',sans-serif",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.22em",
                color: c.accent,
                opacity: 0.7,
              }}
            >
              WHAT I DO
            </span>
          </div>
          <h2
            style={{
              fontFamily: "'Outfit',sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.6rem,3.5vw,2.4rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              color: txt,
              marginBottom: 28,
            }}
          >
            My <span className="aurora-text">Focus Areas</span>
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile
                ? "1fr"
                : window.innerWidth < 1024
                  ? "repeat(2,1fr)"
                  : "repeat(3,1fr)",
              gap: 16,
            }}
          >
            {FOCUS_AREAS.map((area) => (
              <FocusCard key={area.id} area={area} dark={dark} />
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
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
              gridTemplateColumns: isMobile
                ? "1fr"
                : "repeat(auto-fill,minmax(240px,1fr))",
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
      </section>

      <style>{`
        @keyframes spin-slow  { to { transform: rotate(360deg); } }
        @keyframes shrink-bar { from { transform: scaleX(1); } to { transform: scaleX(0); } }
        @keyframes pulse-hint { 0%,100%{opacity:0.22} 50%{opacity:0.55} }
      `}</style>
    </div>
  );
}
