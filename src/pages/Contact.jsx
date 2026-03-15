import { useState, useEffect } from "react";
import {
  useTheme,
  useAurora,
  useReveal,
  av,
  SectionLabel,
  SectionTitle,
  Card,
} from "../hooks";
import { personal } from "../data";

const CONTACTS = [
  {
    icon: "📧",
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: "💼",
    label: "LinkedIn",
    value: "linkedin.com/in/vodnalasanthosh",
    href: personal.linkedin,
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: "github.com/Santhoshvodnala",
    href: personal.github,
  },
  { icon: "📍", label: "Location", value: personal.location, href: null },
  {
    icon: "📞",
    label: "Phone",
    value: personal.phone,
    href: `tel:${personal.phone}`,
  },
];

export default function Contact() {
  const [dark] = useTheme();
  const c = useAurora(dark);
  const [ref, vis] = useReveal(0.06);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  const set = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1600));
    setStatus("sent");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const inp = {
    fontFamily: "'Manrope',sans-serif",
    fontSize: "0.9rem",
    fontWeight: 300,
    color: dark ? "#f1f5f9" : "#0f172a",
    background: dark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.9)",
    border: `1px solid ${dark ? "rgba(255,255,255,0.09)" : "rgba(100,116,139,0.2)"}`,
    borderRadius: 12,
    padding: "11px 14px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

  const labelStyle = {
    fontFamily: "'Outfit',sans-serif",
    fontSize: "0.65rem",
    fontWeight: 700,
    letterSpacing: "0.15em",
    color: c.accent,
    opacity: 0.65,
    display: "block",
    marginBottom: 6,
  };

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
      <SectionLabel c={c}>CONTACT</SectionLabel>
      <SectionTitle c={c} vis={vis} delay={0}>
        Let's <span className="aurora-text">connect</span>
      </SectionTitle>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? 36 : 52,
        }}
      >
        {/* Left info */}
        <div style={av(vis, 0.08)}>
          <p
            style={{
              fontFamily: "'Manrope',sans-serif",
              fontWeight: 300,
              fontSize: "0.93rem",
              lineHeight: 1.9,
              color: dark ? "#94a3b8" : "#475569",
              marginBottom: 28,
            }}
          >
            I'm currently open to internships and full-time opportunities.
            Whether you have a project, a job offer, or just want to say hi —
            reach out!
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              marginBottom: 28,
            }}
          >
            {CONTACTS.map((item) => (
              <div
                key={item.label}
                style={{ display: "flex", alignItems: "center", gap: 14 }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: dark
                      ? "rgba(255,255,255,0.04)"
                      : "rgba(100,116,139,0.08)",
                    border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(100,116,139,0.14)"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 16,
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Outfit',sans-serif",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      letterSpacing: "0.15em",
                      color: c.accent,
                      opacity: 0.65,
                      marginBottom: 2,
                    }}
                  >
                    {item.label.toUpperCase()}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        fontFamily: "'Manrope',sans-serif",
                        fontWeight: 400,
                        fontSize: "0.85rem",
                        color: dark ? "#94a3b8" : "#475569",
                        textDecoration: "none",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = c.accent)
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = dark
                          ? "#94a3b8"
                          : "#475569")
                      }
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span
                      style={{
                        fontFamily: "'Manrope',sans-serif",
                        fontWeight: 400,
                        fontSize: "0.85rem",
                        color: dark ? "#94a3b8" : "#475569",
                      }}
                    >
                      {item.value}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <Card c={c} style={{ padding: "18px 20px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 8,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#22c55e",
                  boxShadow: "0 0 8px rgba(34,197,94,0.7)",
                  animation: "pulse-glow 2s infinite",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  color: dark ? "#f1f5f9" : "#0f172a",
                }}
              >
                Open to Work
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Manrope',sans-serif",
                fontWeight: 300,
                fontSize: "0.8rem",
                lineHeight: 1.7,
                color: dark ? "#94a3b8" : "#475569",
              }}
            >
              Looking for Software Developer / Full Stack Developer roles.
              Available immediately.
            </p>
          </Card>
        </div>

        {/* Right form */}
        <form
          onSubmit={submit}
          style={{
            ...av(vis, 0.14),
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
          >
            {[
              { name: "name", label: "NAME", placeholder: "Your name" },
              {
                name: "email",
                label: "EMAIL",
                placeholder: "you@email.com",
                type: "email",
              },
            ].map((f) => (
              <div key={f.name}>
                <label style={labelStyle}>{f.label}</label>
                <input
                  type={f.type || "text"}
                  name={f.name}
                  value={form[f.name]}
                  onChange={set}
                  placeholder={f.placeholder}
                  required={true}
                  style={inp}
                  onFocus={(e) => {
                    e.target.style.borderColor = c.accent;
                    e.target.style.boxShadow = `0 0 0 3px ${c.glow1}`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = dark
                      ? "rgba(255,255,255,0.09)"
                      : "rgba(100,116,139,0.2)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
            ))}
          </div>
          {[
            {
              name: "subject",
              label: "SUBJECT",
              placeholder: "Job opportunity, collaboration…",
            },
            {
              name: "message",
              label: "MESSAGE",
              placeholder: "Hi Santhosh, I'd love to…",
              area: true,
            },
          ].map((f) => (
            <div key={f.name}>
              <label style={labelStyle}>{f.label}</label>
              {f.area ? (
                <textarea
                  name={f.name}
                  value={form[f.name]}
                  onChange={set}
                  placeholder={f.placeholder}
                  rows={5}
                  required
                  style={{ ...inp, resize: "vertical" }}
                  onFocus={(e) => {
                    e.target.style.borderColor = c.accent;
                    e.target.style.boxShadow = `0 0 0 3px ${c.glow1}`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = dark
                      ? "rgba(255,255,255,0.09)"
                      : "rgba(100,116,139,0.2)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              ) : (
                <input
                  name={f.name}
                  value={form[f.name]}
                  onChange={set}
                  placeholder={f.placeholder}
                  style={inp}
                  onFocus={(e) => {
                    e.target.style.borderColor = c.accent;
                    e.target.style.boxShadow = `0 0 0 3px ${c.glow1}`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = dark
                      ? "rgba(255,255,255,0.09)"
                      : "rgba(100,116,139,0.2)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              )}
            </div>
          ))}
          <button
            type="submit"
            disabled={status === "sending" || status === "sent"}
            style={{
              padding: "12px",
              borderRadius: 12,
              fontSize: 13,
              fontWeight: 700,
              fontFamily: "'Outfit',sans-serif",
              cursor: status === "sent" ? "default" : "pointer",
              border: "none",
              transition: "all 0.2s",
              background: status === "sent" ? "rgba(34,197,94,0.12)" : c.grad,
              color: status === "sent" ? "#22c55e" : "#fff",
              outline:
                status === "sent" ? "1px solid rgba(34,197,94,0.3)" : "none",
              boxShadow: status === "sent" ? "none" : `0 4px 22px ${c.glow1}`,
              opacity: status === "sending" ? 0.7 : 1,
            }}
            onMouseEnter={(e) => {
              if (status !== "sent")
                e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            {status === "sending"
              ? "Sending…"
              : status === "sent"
                ? "Message Sent ✓"
                : "Send Message →"}
          </button>
        </form>
      </div>
      <style>{`@keyframes pulse-glow{0%,100%{opacity:0.6}50%{opacity:1}}`}</style>
    </div>
  );
}
