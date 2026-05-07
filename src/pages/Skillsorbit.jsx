import { useEffect, useRef, useState, useCallback } from "react";

// ── orbit config ──────────────────────────────────────────────────────────────
const ORBIT_CATS = {
  frontend: {
    label: "Frontend",
    color: "#f472b6",
    glow: "#f472b888",
    orbitRadius: 118,
    speed: 0.00019,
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
    orbitRadius: 200,
    speed: -0.00013,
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
    orbitRadius: 276,
    speed: 0.00009,
    skills: [
      { name: "MySQL", icon: "🗄" },
      { name: "PostgreSQL", icon: "⬡" },
    ],
  },
  devops: {
    label: "DevOps & Tools",
    color: "#34d399",
    glow: "#34d39988",
    orbitRadius: 348,
    speed: -0.00007,
    skills: [
      { name: "Docker", icon: "🐳" },
      { name: "AWS", icon: "☁" },
      { name: "Linux", icon: "🐧" },
      { name: "Eclipse", icon: "◉" },
      { name: "VS Code", icon: "⬡" },
    ],
  },
};

const TILT = 0.38; // ellipse y-compression for 3-D feel

// ── helpers ───────────────────────────────────────────────────────────────────
function initAngles() {
  const a = {};
  Object.entries(ORBIT_CATS).forEach(([key, cat]) => {
    a[key] = cat.skills.map((_, i) => (i / cat.skills.length) * Math.PI * 2);
  });
  return a;
}

// ── sub-components ────────────────────────────────────────────────────────────
function FilterBar({ active, setActive, dark }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        flexWrap: "wrap",
        justifyContent: "center",
        marginBottom: 20,
      }}
    >
      {[
        { key: null, label: "All", color: dark ? "#94a3b8" : "#475569" },
        ...Object.entries(ORBIT_CATS).map(([key, c]) => ({
          key,
          label: c.label,
          color: c.color,
        })),
      ].map(({ key, label, color }) => {
        const isActive = active === key;
        return (
          <button
            key={label}
            onClick={() =>
              setActive((prev) => (prev === key && key !== null ? null : key))
            }
            style={{
              padding: "5px 16px",
              borderRadius: 999,
              border: `1.5px solid ${isActive ? color : color + "44"}`,
              background: isActive ? color + "22" : "transparent",
              color,
              fontFamily: "'Outfit', sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.08em",
              cursor: "pointer",
              boxShadow: isActive ? `0 0 14px ${color}55` : "none",
              transition: "all 0.2s",
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

function Legend({ dark }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 20,
        flexWrap: "wrap",
        justifyContent: "center",
        marginTop: 14,
      }}
    >
      {Object.entries(ORBIT_CATS).map(([key, cat]) => (
        <div
          key={key}
          style={{ display: "flex", alignItems: "center", gap: 6 }}
        >
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: cat.color,
              boxShadow: `0 0 6px ${cat.color}`,
            }}
          />
          <span
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: "0.7rem",
              color: dark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.45)",
              letterSpacing: "0.07em",
            }}
          >
            {cat.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ── main component ─────────────────────────────────────────────────────────────
export default function SkillsOrbit({ dark = false }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const lastRef = useRef(0);
  const anglesRef = useRef(initAngles());
  const dimsRef = useRef({ W: 0, H: 0, cx: 0, cy: 0, scale: 1 });

  const [dims, setDims] = useState({ W: 0, H: 0, cx: 0, cy: 0, scale: 1 });
  const [positions, setPositions] = useState({});
  const [hovered, setHovered] = useState(null); // { key, idx }
  const [active, setActive] = useState(null);
  const [tooltip, setTooltip] = useState(null); // { name, cat, color, x, y }
  const [stars] = useState(() =>
    Array.from({ length: 55 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.1 + 0.3,
      a: Math.random() * 0.5,
      da: (Math.random() - 0.5) * 0.004,
    })),
  );

  // measure container
  const measure = useCallback(() => {
    if (!containerRef.current) return;
    const W = containerRef.current.offsetWidth;
    const H = Math.max(520, Math.min(W * 0.62, 640));
    const cx = W / 2;
    const cy = H / 2;
    const scale = Math.min(W, H) / 800;
    const d = { W, H, cx, cy, scale };
    dimsRef.current = d;
    setDims(d);
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [measure]);

  // animation loop
  useEffect(() => {
    if (!dims.W) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    function drawFrame(ts) {
      const dt = Math.min(ts - lastRef.current, 50);
      lastRef.current = ts;

      const { W, H, cx, cy, scale } = dimsRef.current;
      canvas.width = W;
      canvas.height = H;
      ctx.clearRect(0, 0, W, H);

      // advance angles
      Object.entries(ORBIT_CATS).forEach(([key, cat]) => {
        anglesRef.current[key] = anglesRef.current[key].map(
          (a) => a + cat.speed * dt,
        );
      });

      // compute chip world positions
      const pos = {};
      Object.entries(ORBIT_CATS).forEach(([key, cat]) => {
        const rx = cat.orbitRadius * scale;
        const ry = rx * TILT;
        pos[key] = anglesRef.current[key].map((a) => ({
          x: cx + rx * Math.cos(a),
          y: cy + ry * Math.sin(a),
          z: Math.sin(a), // depth
        }));
      });
      setPositions({ ...pos });

      // ── canvas drawing ──────────────────────────────────────────────────────

      // stars
      stars.forEach((p) => {
        p.a += p.da;
        if (p.a < 0.05 || p.a > 0.55) p.da *= -1;
        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(148,163,184,${p.a * 0.35})`
          : `rgba(71,85,105,${p.a * 0.28})`;
        ctx.fill();
      });

      // orbit ellipses
      Object.entries(ORBIT_CATS).forEach(([key, cat]) => {
        const rx = cat.orbitRadius * scale;
        const ry = rx * TILT;
        const dimmed = active && active !== key;
        const orbitOpacity = dimmed ? "0a" : dark ? "30" : "50";
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = cat.color + orbitOpacity;
        ctx.lineWidth = 0.8;
        ctx.setLineDash([4, 7]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      });

      // same-orbit connector edges
      Object.entries(ORBIT_CATS).forEach(([key, cat]) => {
        if (active && active !== key) return;
        const ps = pos[key];
        if (!ps) return;
        const lineOpacity = dark ? "28" : "38";
        ps.forEach((p, i) => {
          const ni = (i + 1) % ps.length;
          const np = ps[ni];
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(np.x, np.y);
          ctx.strokeStyle = cat.color + lineOpacity;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        });
      });

      // cross-orbit connector lines (nearest pair between adjacent rings)
      const keys = Object.keys(ORBIT_CATS);
      for (let ci = 0; ci < keys.length - 1; ci++) {
        const kA = keys[ci],
          kB = keys[ci + 1];
        if (active && active !== kA && active !== kB) continue;
        const psA = pos[kA],
          psB = pos[kB];
        if (!psA || !psB) continue;
        const cA = ORBIT_CATS[kA].color,
          cB = ORBIT_CATS[kB].color;
        let best = null,
          bestD = Infinity;
        psA.forEach((a, i) =>
          psB.forEach((b, j) => {
            const d = Math.hypot(b.x - a.x, b.y - a.y);
            if (d < bestD) {
              bestD = d;
              best = { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
            }
          }),
        );
        if (best && bestD < 160 * scale + 80) {
          const crossOpacity = dark ? "44" : "55";
          const gr = ctx.createLinearGradient(
            best.x1,
            best.y1,
            best.x2,
            best.y2,
          );
          gr.addColorStop(0, cA + crossOpacity);
          gr.addColorStop(1, cB + crossOpacity);
          ctx.beginPath();
          ctx.moveTo(best.x1, best.y1);
          ctx.lineTo(best.x2, best.y2);
          ctx.strokeStyle = gr;
          ctx.lineWidth = 1.1;
          ctx.setLineDash([3, 5]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      // center core glow pulse
      const pulse = 0.35 + 0.15 * Math.sin(ts * 0.001);
      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 52 * scale);
      cg.addColorStop(0, `rgba(56,189,248,${pulse})`);
      cg.addColorStop(1, "rgba(56,189,248,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, 52 * scale, 0, Math.PI * 2);
      ctx.fillStyle = cg;
      ctx.fill();

      rafRef.current = requestAnimationFrame(drawFrame);
    }

    rafRef.current = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafRef.current);
  }, [dims, dark, active, stars]);

  const handleChipEnter = (key, idx, e) => {
    setHovered({ key, idx });
    const cat = ORBIT_CATS[key];
    const sk = cat.skills[idx];
    const rect = containerRef.current.getBoundingClientRect();
    const chipRect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      name: sk.name,
      cat: cat.label,
      color: cat.color,
      x: chipRect.left - rect.left + chipRect.width / 2,
      y: chipRect.top - rect.top - 38,
    });
  };
  const handleChipLeave = () => {
    setHovered(null);
    setTooltip(null);
  };

  const { W, H, cx, cy } = dims;

  return (
    <div>
      <FilterBar active={active} setActive={setActive} dark={dark} />

      {/* orbit stage */}
      <div
        ref={containerRef}
        style={{
          position: "relative",
          width: "100%",
          height: H || 520,
          overflow: "hidden",
        }}
      >
        {/* canvas: stars + orbits + lines */}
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

        {/* center core */}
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
                width: 66,
                height: 66,
                borderRadius: "50%",
                background: dark
                  ? "rgba(2,12,27,0.92)"
                  : "rgba(245,249,255,0.92)",
                border: `2px solid ${dark ? "#1e3a5f" : "#bcd0ee"}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
              }}
            >
              <span style={{ fontSize: 20 }}>💡</span>
              <span
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 8,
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

        {/* skill chips */}
        {Object.entries(ORBIT_CATS).map(([key, cat]) => {
          if (!positions[key]) return null;
          return positions[key].map((p, idx) => {
            const sk = cat.skills[idx];
            const isHov = hovered?.key === key && hovered?.idx === idx;
            const isDimmed = active && active !== key;
            const depth = (p.z + 1) / 2; // 0..1
            const chipScale = 0.72 + 0.28 * depth;
            const opacity = isDimmed ? 0.07 : 0.5 + 0.5 * depth;
            const zIdx = isDimmed ? 1 : Math.round(depth * 18 + 2);

            return (
              <div
                key={`${key}-${idx}`}
                onMouseEnter={(e) => handleChipEnter(key, idx, e)}
                onMouseLeave={handleChipLeave}
                style={{
                  position: "absolute",
                  left: p.x,
                  top: p.y,
                  transform: `translate(-50%,-50%) scale(${isHov ? chipScale * 1.22 : chipScale})`,
                  zIndex: isHov ? 99 : zIdx,
                  opacity,
                  transition:
                    "transform 0.25s cubic-bezier(.34,1.56,.64,1), opacity 0.35s",
                  cursor: "pointer",
                  minWidth: 78,
                  padding: "9px 12px",
                  borderRadius: 12,
                  background: dark ? `${cat.color}14` : `${cat.color}28`,
                  border: `1.5px solid ${cat.color}${isHov ? "bb" : "44"}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                  boxShadow: isHov ? `0 0 22px ${cat.glow}` : "none",
                  backdropFilter: "blur(4px)",
                  userSelect: "none",
                }}
              >
                <span style={{ fontSize: 15, lineHeight: 1 }}>{sk.icon}</span>
                <span
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: sk.name.length > 9 ? 10 : 11,
                    fontWeight: 700,
                    color: cat.color,
                    textAlign: "center",
                    lineHeight: 1.2,
                    letterSpacing: "0.02em",
                  }}
                >
                  {sk.name}
                </span>
              </div>
            );
          });
        })}

        {/* tooltip */}
        {tooltip && (
          <div
            style={{
              position: "absolute",
              left: tooltip.x,
              top: tooltip.y,
              transform: "translateX(-50%)",
              zIndex: 200,
              pointerEvents: "none",
              padding: "5px 12px",
              borderRadius: 8,
              background: dark
                ? "rgba(15,23,42,0.95)"
                : "rgba(241,245,249,0.95)",
              border: `1px solid ${tooltip.color}55`,
              color: tooltip.color,
              fontFamily: "'Manrope', sans-serif",
              fontSize: 11,
              fontWeight: 600,
              whiteSpace: "nowrap",
              backdropFilter: "blur(8px)",
            }}
          >
            {tooltip.name} · {tooltip.cat}
          </div>
        )}
      </div>

      <Legend dark={dark} />
    </div>
  );
}
