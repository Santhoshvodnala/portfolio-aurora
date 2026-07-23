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
import { ThemeProvider, useTheme, useAurora } from "./hooks";
import ResumePreview from "./pages/ResumePreview";

function ScrollTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    async function scrollToTop() {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth", // Optional: remove if you want instant scrolling
      });
    }

    scrollToTop();
  }, [pathname]);

  return null;
}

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

function CursorGlow() {
  const [dark] = useTheme();
  const c = useAurora(dark);
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 1024);
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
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

function Layout() {
  const [dark] = useTheme();
  // No background here — body handles it via hooks.js applyThemeToDOM
  return (
    <div style={{ minHeight: "100vh", background: "transparent" }}>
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
            <Route path="/resume-preview" element={<ResumePreview />} />
          </Routes>
        </PageWrap>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ScrollTop />
        {!loaded && <Loader onComplete={() => setLoaded(true)} />}
        <div
          style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease" }}
        >
          <Layout />
        </div>
      </ThemeProvider>
    </BrowserRouter>
  );
}
