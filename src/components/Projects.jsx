import { useEffect, useRef, useState } from "react";
import { projects } from "../data.js";
import Reveal from "./Reveal.jsx";

function Cover({ p, i, className = "" }) {
  const base = `block aspect-[16/10] w-full object-cover ${className}`;
  if (p.image) {
    return <img className={base} src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />;
  }
  const h = (i * 67 + 255) % 360;
  return (
    <div
      className={`flex items-end p-4 ${base}`}
      style={{ background: `linear-gradient(135deg, hsl(${h} 75% 56%), hsl(${(h + 55) % 360} 75% 38%))` }}
      aria-hidden="true"
    >
      <span className="font-display text-2xl leading-tight font-extrabold tracking-tight text-white drop-shadow-lg">
        {p.title}
      </span>
    </div>
  );
}

const seg = (on) =>
  `cursor-pointer rounded-full px-4 py-1.5 text-[0.85rem] font-bold ${on ? "bg-accent text-accent-ink" : "text-muted"}`;

export default function Projects() {
  const [view, setView] = useState("grid");
  const [open, setOpen] = useState(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(null); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const current = open !== null ? projects[open] : null;
  const grid = view === "grid";

  return (
    <section id="projects" className="pt-16">
      <Reveal>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3.5">
          <h2 className="text-3xl font-extrabold tracking-tight">Projects</h2>
          <div role="group" aria-label="Project layout" className="inline-flex rounded-full border border-line bg-card p-[3px]">
            <button className={seg(grid)} aria-pressed={grid} onClick={() => setView("grid")}>Grid</button>
            <button className={seg(!grid)} aria-pressed={!grid} onClick={() => setView("list")}>List</button>
          </div>
        </div>
      </Reveal>

      <div className={grid ? "grid grid-cols-[repeat(auto-fill,minmax(min(290px,100%),1fr))] gap-5" : "flex flex-col gap-4"}>
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 80} className="h-full">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className={`group flex h-full w-full cursor-pointer overflow-hidden rounded-2xl border border-line bg-card text-left backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:border-accent hover:shadow-xl hover:shadow-accent/30 ${
                grid ? "flex-col" : "flex-col sm:flex-row"
              }`}
            >
              <Cover
                p={p}
                i={i}
                className={`transition duration-500 group-hover:scale-105 ${
                  grid ? "" : "sm:aspect-auto sm:min-h-36 sm:w-60 sm:flex-none"
                }`}
              />
              <span className="flex flex-1 flex-col gap-2 px-5 pt-4 pb-5">
                <span className="font-display text-xl font-bold">{p.title}</span>
                <span className="line-clamp-3 text-[0.95rem] text-muted">{p.summary}</span>
                <span className="mt-auto flex flex-wrap gap-2 pt-1">
                  {p.tech.slice(0, 4).map((t) => <span className="chip" key={t}>{t}</span>)}
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {current && (
        <div
          className="fixed inset-0 z-50 flex animate-fade items-center justify-center bg-[rgba(8,5,20,0.62)] p-5 backdrop-blur-sm"
          onClick={() => setOpen(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl animate-pop overflow-auto rounded-3xl border border-line bg-panel"
          >
            <button
              ref={closeRef}
              onClick={() => setOpen(null)}
              className="absolute top-3.5 right-3.5 z-10 cursor-pointer rounded-full border border-line bg-panel px-4 py-1.5 text-[0.85rem] font-bold text-ink hover:border-accent"
            >
              Close
            </button>
            <Cover p={current} i={open} />
            <div className="px-7 pt-6 pb-8">
              <h3 className="mb-2.5 text-2xl font-extrabold">{current.title}</h3>
              <p className="mb-4 text-muted">{current.summary}</p>
              <div className="flex flex-wrap gap-2">
                {current.tech.map((t) => <span className="chip" key={t}>{t}</span>)}
              </div>
              {(current.live || current.repo) && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {current.live && <a className="btn btn-primary" href={current.live} target="_blank" rel="noreferrer">Visit live site</a>}
                  {current.repo && <a className="btn" href={current.repo} target="_blank" rel="noreferrer">View source code</a>}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
