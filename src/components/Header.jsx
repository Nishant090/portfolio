import { useEffect, useRef, useState } from "react";
import { profile } from "../data.js";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const desktopLink = "text-[0.95rem] font-medium text-muted no-underline hover:text-ink";
const themeBtn =
  "cursor-pointer rounded-full border border-line px-3.5 py-1.5 text-[0.85rem] font-semibold text-ink hover:border-accent";

export default function Header() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* storage unavailable */ }
  };

  // Close the mobile menu on Escape, outside tap, or when the screen grows to desktop size
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = (e) => { if (e.matches) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const themeLabel = dark ? "Light mode" : "Dark mode";

  return (
    <header ref={headerRef} className="sticky top-0 z-30 border-b border-line bg-card backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3 sm:px-6">
        <a href="#top" className="font-display text-xl font-extrabold text-ink no-underline">
          {profile.name}
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-x-6 md:flex">
          {links.map((l) => (
            <a key={l.href} className={desktopLink} href={l.href}>{l.label}</a>
          ))}
          {profile.resumeUrl && (
            <a
              className={`${desktopLink} rounded-full border border-line px-3.5 py-1 hover:border-accent`}
              href={profile.resumeUrl}
              download={profile.resumeName}
            >
              Resume
            </a>
          )}
          <button onClick={toggleTheme} className={themeBtn}>{themeLabel}</button>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button onClick={toggleTheme} className={themeBtn}>{themeLabel}</button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-line text-ink hover:border-accent"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full animate-fade border-b border-line bg-panel shadow-lg md:hidden"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-1 px-5 py-3 sm:px-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-semibold text-ink no-underline hover:bg-accent/10"
              >
                {l.label}
              </a>
            ))}
            {profile.resumeUrl && (
              <a
                className="btn btn-primary mt-2 text-center"
                href={profile.resumeUrl}
                download={profile.resumeName}
                onClick={() => setOpen(false)}
              >
                Download resume
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
