// ── syncTheme.js ─────────────────────────────────────────────────────────────
// Single source of truth for applying light/dark theme to the DOM.
// Import and call this wherever the theme toggles.

export function syncThemeToDOM(dark) {
  const root = document.documentElement;

  // 1. Toggle class on <html> for CSS selectors
  root.classList.toggle("dark", dark);
  document.body.classList.toggle("dark", dark);

  // 2. Force body background + text with highest priority
  document.body.style.setProperty(
    "background-color",
    dark ? "#020b18" : "#f8fafc",
    "important",
  );
  document.body.style.setProperty(
    "color",
    dark ? "#f1f5f9" : "#0f172a",
    "important",
  );

  // 3. Inject a <style> tag that overrides ALL text in light mode
  //    so even components that hardcode c.text / c.muted get readable colors
  const styleId = "theme-override";
  let el = document.getElementById(styleId);
  if (!el) {
    el = document.createElement("style");
    el.id = styleId;
    document.head.appendChild(el);
  }

  if (!dark) {
    el.textContent = `
      /* ── Light mode global text overrides ── */
      body, body * {
        --tw-text-opacity: 1;
      }
      /* Force all plain text dark unless it's a gradient/accent */
      body p,
      body span:not(.aurora-text):not(.aurora-shimmer),
      body div:not(.aurora-text):not(.aurora-shimmer),
      body li,
      body td,
      body th,
      body label {
        color: #334155 !important;
      }
      body h1, body h2, body h3,
      body h4, body h5, body h6 {
        color: #0f172a !important;
      }
      /* Stats values, card titles, section headings */
      body [class*="aurora-text"],
      body [class*="aurora-shimmer"] {
        color: transparent !important; /* let gradient show */
      }
      /* Muted text */
      body small, body .muted {
        color: #475569 !important;
      }
      /* Inputs readable */
      body input, body textarea, body select {
        background: rgba(255,255,255,0.95) !important;
        color: #0f172a !important;
        border-color: rgba(100,116,139,0.25) !important;
      }
      /* Card surfaces */
      body nav[style] {
        color: #334155;
      }
    `;
  } else {
    // Dark mode — remove overrides, let components handle their own dark colors
    el.textContent = `
      body p,
      body span:not(.aurora-text):not(.aurora-shimmer),
      body div:not(.aurora-text):not(.aurora-shimmer),
      body li, body td, body th, body label {
        color: inherit;
      }
      body h1, body h2, body h3,
      body h4, body h5, body h6 {
        color: inherit;
      }
    `;
  }
}
