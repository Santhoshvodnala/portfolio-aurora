import { useEffect, useRef, useState } from "react";

const WORDS = [
  "LOADING",
  "SCANNING",
  "PARSING",
  "CRAFTING",
  "INJECTING",
  "BUILDING",
  "COMPILING",
  "LINKING",
  "BUNDLING",
  "RENDERING",
  "OPTIMIZING",
];

const SKILLS = [
  { label: "React", icon: "⚛" },
  { label: "TypeScript", icon: "🔷" },
  { label: "Python", icon: "🐍" },
  { label: "Docker", icon: "🐳" },
  { label: "Next.js", icon: "▲" },
  { label: "Node", icon: "⬡" },
  { label: "Figma", icon: "🎨" },
  { label: "Git", icon: "⎇" },
  { label: "SQL", icon: "🗄" },
  { label: "GraphQL", icon: "◈" },
  { label: "Rust", icon: "⚙" },
  { label: "CSS", icon: "✦" },
  { label: "Tailwind", icon: "💨" },
  { label: "PDF", icon: "📄" },
  { label: "DOCX", icon: "📝" },
  { label: "PPTX", icon: "📊" },
  { label: "XLSX", icon: "📈" },
  { label: "API", icon: "🔌" },
  { label: "Supabase", icon: "⚡" },
  { label: "Redis", icon: "🔴" },
  { label: "Prisma", icon: "◆" },
  { label: "Stripe", icon: "💳" },
  { label: "Auth", icon: "🔐" },
  { label: "LLM", icon: "🤖" },
  { label: "RAG", icon: "🧠" },
  { label: "OCR", icon: "👁" },
  { label: "SVG", icon: "✦" },
  { label: "Drizzle", icon: "💧" },
  { label: "Zod", icon: "🛡" },
  { label: "Vite", icon: "⚡" },
];

const COLORS = [
  "#ec4899",
  "#a855f7",
  "#06b6d4",
  "#c084fc",
  "#67e8f9",
  "#f9a8d4",
  "#818cf8",
  "#34d399",
];

const TOTAL_MS = 5400;
const TICK_MS = 80;
const PILL_INTERVAL = 110;
const WORD_INTERVAL = 560;

const INJECTED_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@700;800&display=swap');

  .sv-root {
    position: fixed;
    inset: 0;
    width: 100dvw;
    height: 100dvh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: linear-gradient(140deg, #05081a 0%, #0a0520 55%, #060e18 100%);
    font-family: 'Outfit', sans-serif;
    z-index: 9999;
  }

  @keyframes wh-ring {
    0%, 100% { transform: translate(-50%, -50%) scale(1);    opacity: 0.28; }
    50%       { transform: translate(-50%, -50%) scale(1.09); opacity: 0.6;  }
  }
  @keyframes skill-in {
    0%   { opacity: 0;   transform: translate(var(--sx), var(--sy)) scale(1.05); }
    8%   { opacity: 1; }
    88%  { opacity: 0.85; transform: translate(calc(var(--sx)*0.05), calc(var(--sy)*0.05)) scale(0.28) rotate(var(--rot)); }
    100% { opacity: 0;   transform: translate(0,0) scale(0) rotate(calc(var(--rot)*1.6)); }
  }
  @keyframes burst-out {
    0%   { opacity: 1; transform: translate(0,0) scale(1); }
    100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(0); }
  }
  @keyframes tag-pop {
    0%   { opacity: 0; transform: scale(0.4); }
    65%  {             transform: scale(1.1); }
    100% { opacity: 1; transform: scale(1); }
  }
  @keyframes ready-fade {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes word-up {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes glow-pulse {
    0%, 100% { opacity: 0.7; }
    50%       { opacity: 1;   }
  }

  .sv-word     { animation: word-up    0.28s ease          forwards; }
  .sv-tag-pop  { animation: tag-pop   0.65s ease           forwards; }
  .sv-ready    { animation: ready-fade 0.5s 0.35s ease     both;     }
`;

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function useViewport() {
  const [vw, setVw] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1024,
  );
  useEffect(() => {
    const fn = () => setVw(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return vw;
}

function getRingSizes(vw) {
  if (vw < 380) return [130, 104, 82, 62];
  if (vw < 640) return [170, 136, 106, 80];
  if (vw < 1024) return [220, 176, 138, 104];
  return [270, 216, 170, 128];
}

function getPillRadius(vw) {
  if (vw < 380) return { min: 100, max: 155 };
  if (vw < 640) return { min: 135, max: 200 };
  if (vw < 1024) return { min: 180, max: 260 };
  return { min: 220, max: 320 };
}

export default function WormholeLoader({ onComplete }) {
  const vw = useViewport();

  const [progress, setProgress] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const [wordKey, setWordKey] = useState(0);
  const [pills, setPills] = useState([]);
  const [bursts, setBursts] = useState([]);
  const [done, setDone] = useState(false);
  const [showReady, setShowReady] = useState(false);

  const pillId = useRef(0);
  const burstId = useRef(0);
  const progRef = useRef(0);

  // Inject CSS once
  useEffect(() => {
    const id = "sv-loader-css";
    if (!document.getElementById(id)) {
      const s = document.createElement("style");
      s.id = id;
      s.textContent = INJECTED_CSS;
      document.head.appendChild(s);
    }
  }, []);

  // Word cycling
  useEffect(() => {
    if (done) return;
    const iv = setInterval(() => {
      setWordIdx((i) => (i + 1) % WORDS.length);
      setWordKey((k) => k + 1);
    }, WORD_INTERVAL);
    return () => clearInterval(iv);
  }, [done]);

  // Pill spawner
  useEffect(() => {
    if (done) return;
    const iv = setInterval(() => {
      const sk = SKILLS[Math.floor(Math.random() * SKILLS.length)];
      const col = COLORS[Math.floor(Math.random() * COLORS.length)];
      const angle = Math.random() * Math.PI * 2;
      const { min, max } = getPillRadius(vw);
      const r = rand(min, max);
      const sx = Math.cos(angle) * r;
      const sy = Math.sin(angle) * r;
      const rot = rand(-320, 320);
      const dur = rand(1.6, 2.3);
      const delay = rand(0, 0.1);
      const id = pillId.current++;

      setPills((prev) => [...prev, { id, sk, col, sx, sy, rot, dur, delay }]);
      setTimeout(
        () => setPills((prev) => prev.filter((p) => p.id !== id)),
        (dur + delay + 0.25) * 1000,
      );
    }, PILL_INTERVAL);
    return () => clearInterval(iv);
  }, [done, vw]);

  // Progress ticker
  useEffect(() => {
    const ticks = TOTAL_MS / TICK_MS;
    const iv = setInterval(() => {
      progRef.current += (100 / ticks) * rand(0.75, 1.25);
      if (progRef.current >= 100) {
        progRef.current = 100;
        clearInterval(iv);
        setProgress(100);

        setTimeout(() => {
          const newBursts = Array.from({ length: 52 }, (_, i) => {
            const a = (i / 52) * Math.PI * 2;
            const d = rand(120, 360);
            return {
              id: burstId.current++,
              col: COLORS[i % COLORS.length],
              size: rand(2, 7),
              dx: Math.cos(a) * d,
              dy: Math.sin(a) * d,
              delay: rand(0, 0.18),
            };
          });
          setBursts(newBursts);
          setTimeout(() => setBursts([]), 1300);
        }, 100);

        setTimeout(() => {
          setDone(true);
          setTimeout(() => {
            setShowReady(true);
            if (onComplete) setTimeout(onComplete, 700);
          }, 60);
        }, 850);
      } else {
        setProgress(Math.floor(progRef.current));
      }
    }, TICK_MS);
    return () => clearInterval(iv);
  }, [onComplete]);

  const pctStr = String(progress).padStart(3, "0") + "%";
  const ringSizes = getRingSizes(vw);

  // Responsive values
  const isMobile = vw < 640;
  const isSmall = vw < 380;
  const tagSize = isSmall ? 18 : isMobile ? 22 : 26;
  const wordSize = isMobile ? 9 : 11;
  const barWidth = isSmall ? 155 : isMobile ? 185 : 224;
  const readySize = isSmall ? 34 : isMobile ? 42 : 52;
  const pillFontSize = isMobile ? 10 : 11;
  const pillIconSize = isMobile ? 12 : 13;
  const pillPad = isMobile ? "3px 9px 3px 7px" : "4px 11px 4px 8px";
  const marginTop = isMobile ? 36 : 52;

  const gradientText = {
    background: "linear-gradient(135deg,#ec4899,#a855f7,#06b6d4)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  return (
    <div className="sv-root">
      {/* Ambient glows */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "55vmin",
            height: "55vmin",
            transform: "translate(-50%,-50%)",
            background:
              "radial-gradient(circle,rgba(168,85,247,0.18) 0%,transparent 68%)",
            animation: "glow-pulse 3s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "25%",
            left: "68%",
            width: "32vmin",
            height: "32vmin",
            background:
              "radial-gradient(circle,rgba(236,72,153,0.1) 0%,transparent 70%)",
            animation: "glow-pulse 3.5s 0.8s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "65%",
            left: "12%",
            width: "28vmin",
            height: "28vmin",
            background:
              "radial-gradient(circle,rgba(6,182,212,0.09) 0%,transparent 70%)",
            animation: "glow-pulse 4s 1.5s ease-in-out infinite",
          }}
        />
      </div>

      {/* Wormhole rings */}
      {!done && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            pointerEvents: "none",
          }}
        >
          {ringSizes.map((size, i) => (
            <div
              key={size}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: size,
                height: size,
                borderRadius: "50%",
                border: `1px solid rgba(${i % 2 === 0 ? "168,85,247" : "6,182,212"},${i % 2 === 0 ? 0.22 : 0.16})`,
                animation: `wh-ring 2.4s ${i * 0.5}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>
      )}

      {/* Skill pills */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {pills.map((p) => (
          <div
            key={p.id}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              "--sx": `${p.sx}px`,
              "--sy": `${p.sy}px`,
              "--rot": `${p.rot}deg`,
              transform: `translate(calc(-50% + ${p.sx}px), calc(-50% + ${p.sy}px))`,
              display: "flex",
              alignItems: "center",
              gap: 5,
              background: "rgba(6,3,22,0.92)",
              border: `1px solid ${p.col}38`,
              color: p.col,
              fontSize: pillFontSize,
              fontWeight: 700,
              letterSpacing: "0.1em",
              padding: pillPad,
              borderRadius: 20,
              whiteSpace: "nowrap",
              animation: `skill-in ${p.dur}s ${p.delay}s cubic-bezier(0.3,0,0.7,1) forwards`,
              pointerEvents: "none",
            }}
          >
            <span style={{ fontSize: pillIconSize, lineHeight: 1 }}>
              {p.sk.icon}
            </span>
            <span>{p.sk.label}</span>
          </div>
        ))}
      </div>

      {/* Burst particles */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          pointerEvents: "none",
        }}
      >
        {bursts.map((b) => (
          <div
            key={b.id}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: b.size,
              height: b.size,
              borderRadius: "50%",
              background: b.col,
              "--dx": `${b.dx}px`,
              "--dy": `${b.dy}px`,
              animation: `burst-out 0.9s ${b.delay}s ease-out forwards`,
              pointerEvents: "none",
            }}
          />
        ))}
      </div>

      {/* Center: tag + progress */}
      {!done && (
        <>
          <div style={{ position: "relative", zIndex: 5, textAlign: "center" }}>
            <span
              style={{
                fontSize: tagSize,
                fontWeight: 800,
                letterSpacing: "-0.5px",
                userSelect: "none",
                ...gradientText,
              }}
            >
              &lt;/sv&gt;
            </span>
          </div>

          <div
            style={{
              position: "relative",
              zIndex: 5,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginTop,
            }}
          >
            {/* Cycling word */}
            <div
              style={{
                height: wordSize * 2.2,
                overflow: "hidden",
                marginBottom: isMobile ? 16 : 22,
              }}
            >
              <span
                key={wordKey}
                className="sv-word"
                style={{
                  display: "block",
                  fontSize: wordSize,
                  fontWeight: 700,
                  letterSpacing: "0.32em",
                  userSelect: "none",
                  ...gradientText,
                }}
              >
                {WORDS[wordIdx]}
              </span>
            </div>

            {/* Progress bar */}
            <div
              style={{
                width: barWidth,
                height: 2,
                background: "rgba(255,255,255,0.07)",
                borderRadius: 2,
                position: "relative",
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: `${progress}%`,
                  background: "linear-gradient(90deg,#ec4899,#a855f7,#06b6d4)",
                  borderRadius: 2,
                  transition: "width 0.08s ease",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: `${progress}%`,
                  transform: "translate(-50%,-50%)",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#c084fc",
                  boxShadow: "0 0 8px #a855f7, 0 0 16px rgba(168,85,247,0.4)",
                  transition: "left 0.08s ease",
                }}
              />
            </div>

            {/* Percentage */}
            <span
              style={{
                fontSize: wordSize,
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.22)",
                userSelect: "none",
              }}
            >
              {pctStr}
            </span>
          </div>
        </>
      )}

      {/* Ready screen */}
      {showReady && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              className="sv-tag-pop"
              style={{
                fontSize: readySize,
                fontWeight: 800,
                userSelect: "none",
                ...gradientText,
              }}
            >
              &lt;/sv&gt;
            </div>
            <div
              className="sv-ready"
              style={{
                fontSize: isMobile ? 9 : 11,
                fontWeight: 700,
                letterSpacing: "0.38em",
                color: "rgba(255,255,255,0.45)",
                marginTop: 14,
                userSelect: "none",
              }}
            >
              READY
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
