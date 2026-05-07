import React from "react";

export default function ResumePreview() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#020617,#0f172a,#111827)",
        padding: "30px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
          background: "rgba(17,24,39,0.92)",
          borderRadius: "22px",
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 10px 40px rgba(0,0,0,0.45)",
          backdropFilter: "blur(18px)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "30px 24px",
            background:
              "linear-gradient(90deg,rgba(15,23,42,0.95),rgba(17,24,39,0.95))",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <h2
              style={{
                color: "white",
                margin: 0,
                fontFamily: "Outfit",
                fontWeight: 700,
                letterSpacing: "-0.03em",
              }}
            >
              Resume Preview
            </h2>

            <p
              style={{
                color: "#94a3b8",
                marginTop: 4,
                fontSize: 13,
                fontFamily: "Manrope",
              }}
            >
              IBM-style professional resume viewer
            </p>
          </div>
          <a
            href="https://drive.google.com/uc?export=download&id=1n8Kx6z0BQKvDHNqeAwmosKqKaE1X9lw1"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "fit-content",
              gap: 8,
              padding: "10px 22px",
              borderRadius: 12,
              fontFamily: "'Outfit',sans-serif",
              fontWeight: 700,
              fontSize: 13,
              background: "linear-gradient(135deg,#2563eb,#7c3aed)",
              color: "#fff",
              textDecoration: "none",
              boxShadow: "0 4px 18px rgba(37,99,235,0.35)",
              transition: "all 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            ⬇ Download Resume
          </a>{" "}
        </div>

        {/* PDF Preview */}
        <iframe
          src="/OResume.pdf"
          title="Resume"
          loading="lazy"
          style={{
            width: "100%",
            height: "85vh",
            border: "none",
            background: "white",
          }}
        />
      </div>
    </div>
  );
}
