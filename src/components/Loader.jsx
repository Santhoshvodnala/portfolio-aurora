import { useEffect, useState } from "react";

const WORDS = ["LOADING", "CRAFTING", "BUILDING", "READY"];

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [wIdx, setWIdx] = useState(0);
  const [phase, setPhase] = useState("run");

  useEffect(() => {
    const wIv = setInterval(() => setWIdx((i) => (i + 1) % WORDS.length), 480);
    let p = 0;
    const pIv = setInterval(() => {
      p += Math.random() * 16 + 9;
      if (p >= 100) {
        p = 100;
        clearInterval(pIv);
        clearInterval(wIv);
        setWIdx(WORDS.length - 1);
        setProgress(100);
        setTimeout(() => setPhase("burst"), 200);
        setTimeout(() => setPhase("exit"), 750);
        setTimeout(() => onComplete(), 1150);
      }
      setProgress(Math.min(Math.floor(p), 100));
    }, 75);
    return () => {
      clearInterval(wIv);
      clearInterval(pIv);
    };
  }, [onComplete]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background:
          "linear-gradient(135deg,#050818 0%,#0a0520 50%,#050d14 100%)",
        opacity: phase === "exit" ? 0 : 1,
        transform: phase === "exit" ? "scale(1.04)" : "scale(1)",
        transition:
          phase === "exit" ? "opacity 0.4s ease, transform 0.4s ease" : "none",
        pointerEvents: phase === "exit" ? "none" : "all",
      }}
    >
      {/* Ambient glows */}
      <div
        style={{
          position: "absolute",
          pointerEvents: "none",
          width: 600,
          height: 600,
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          background:
            "radial-gradient(circle,rgba(168,85,247,0.09) 0%,transparent 65%)",
          filter: "blur(30px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          pointerEvents: "none",
          width: 400,
          height: 400,
          top: "30%",
          left: "60%",
          background:
            "radial-gradient(circle,rgba(236,72,153,0.07) 0%,transparent 65%)",
          filter: "blur(30px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          pointerEvents: "none",
          width: 350,
          height: 350,
          top: "55%",
          left: "25%",
          background:
            "radial-gradient(circle,rgba(6,182,212,0.07) 0%,transparent 65%)",
          filter: "blur(30px)",
        }}
      />

      {/* Burst particles */}
      {phase === "burst" &&
        [...Array(36)].map((_, i) => {
          const angle = (i / 36) * 360;
          const dist = 80 + Math.random() * 220;
          const size = 2 + Math.random() * 5;
          const colors = [
            "#ec4899",
            "#a855f7",
            "#06b6d4",
            "#c084fc",
            "#67e8f9",
            "#f9a8d4",
          ];
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                borderRadius: "50%",
                pointerEvents: "none",
                width: size,
                height: size,
                top: "50%",
                left: "50%",
                background: colors[i % colors.length],
                animation: `burst-p 0.8s ${Math.random() * 0.15}s ease-out forwards`,
              }}
            />
          );
        })}

      {/* Logo rings */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 48,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 120,
            height: 120,
            borderRadius: "50%",
            border: "1px solid rgba(168,85,247,0.22)",
            animation: "spin-cw 4s linear infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 155,
            height: 155,
            borderRadius: "50%",
            border: "1px dashed rgba(6,182,212,0.14)",
            animation: "spin-ccw 8s linear infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 88,
            height: 88,
            borderRadius: "50%",
            background:
              phase === "burst"
                ? "rgba(168,85,247,0.14)"
                : "rgba(168,85,247,0.06)",
            boxShadow:
              phase === "burst"
                ? "0 0 60px rgba(168,85,247,0.4),0 0 120px rgba(236,72,153,0.2)"
                : "none",
            transition: "all 0.4s ease",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            width: 80,
            height: 80,
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(168,85,247,0.3)",
          }}
        >
          <span
            style={{
              fontFamily: "'Outfit',sans-serif",
              fontWeight: 800,
              fontSize: 26,
              background: "linear-gradient(135deg,#ec4899,#a855f7,#06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            SV
          </span>
        </div>
      </div>

      {/* Morphing word */}
      <div style={{ marginBottom: 28, overflow: "hidden", height: 20 }}>
        <span
          key={wIdx}
          style={{
            display: "block",
            fontFamily: "'Outfit',sans-serif",
            fontWeight: 700,
            fontSize: 11,
            letterSpacing: "0.3em",
            background: "linear-gradient(90deg,#ec4899,#a855f7,#06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "word-up 0.3s ease forwards",
          }}
        >
          {WORDS[wIdx]}
        </span>
      </div>

      {/* Progress bar */}
      <div
        style={{
          position: "relative",
          width: 224,
          marginBottom: 16,
          height: 2,
          background: "rgba(255,255,255,0.06)",
          borderRadius: 2,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "0 auto 0 0",
            width: `${progress}%`,
            background: "linear-gradient(90deg,#ec4899,#a855f7,#06b6d4)",
            borderRadius: 2,
            boxShadow: "0 0 14px rgba(168,85,247,0.6)",
            transition: "width 0.07s ease",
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
            boxShadow: "0 0 10px #a855f7, 0 0 20px rgba(168,85,247,0.5)",
          }}
        />
      </div>

      <span
        style={{
          fontFamily: "'Outfit',sans-serif",
          fontWeight: 700,
          fontSize: 11,
          letterSpacing: "0.18em",
          color: "rgba(255,255,255,0.18)",
        }}
      >
        {String(progress).padStart(3, "0")}%
      </span>
    </div>
  );
}
