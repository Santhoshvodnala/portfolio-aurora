import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import { useTheme, useAurora } from "./hooks";

// ── Sync dark class onto <html> so CSS selectors & global styles work ─────────
function ThemeSync() {
  const [dark] = useTheme();
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      document.body.classList.add("dark");
    } else {
      root.classList.remove("dark");
      document.body.classList.remove("dark");
    }
  }, [dark]);
  return null;
}

// ── Scroll to top on route change ─────────────────────────────────────────────
function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

// ── Fade-in animation on route change ─────────────────────────────────────────
function PageWrap({ children }) {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  useEffect(() => {
    setShow(false);
    const t = setTimeout(() => setShow(true), 45);
    return () => clearTimeout(t);
  }, [pathname]);
  return (
    <div
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 0.38s ease, transform 0.38s ease",
      }}
    >
      {children}
    </div>
  );
}

// ── Cursor glow — desktop only ────────────────────────────────────────────────
function CursorGlow() {
  const [dark] = useTheme();
  const c = useAurora(dark);
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 1024);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const fn = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div
      style={{
        position: "fixed",
        pointerEvents: "none",
        zIndex: 0,
        width: 500,
        height: 500,
        top: pos.y - 250,
        left: pos.x - 250,
        background: `radial-gradient(circle,${c.glow1} 0%,transparent 65%)`,
        transition: "top 0.1s ease, left 0.1s ease",
        borderRadius: "50%",
      }}
    />
  );
}

// ── Layout ─────────────────────────────────────────────────────────────────────
function Layout() {
  const [dark] = useTheme();
  const c = useAurora(dark);

  // Light mode: clean white/near-white bg; Dark mode: deep navy
  const pageBg = dark ? c.bg || "#020b18" : "#f8fafc";

  return (
    <div
      style={{
        background: pageBg,
        minHeight: "100vh",
        transition: "background 0.35s ease",
      }}
    >
      <CursorGlow />
      <Navbar />
      <main>
        <PageWrap>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </PageWrap>
      </main>
      <Footer />
    </div>
  );
}

// ── App ────────────────────────────────────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);
  return (
    <BrowserRouter>
      <ThemeSync />
      <ScrollTop />
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      <div style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease" }}>
        <Layout />
      </div>
    </BrowserRouter>
  );
}
