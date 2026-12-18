import { about, profile } from "../data.js";
import Reveal from "./Reveal.jsx";

export default function About() {
  const { education } = about;

  return (
    <section id="about" className="pt-16">
      <Reveal><h2 className="text-3xl font-extrabold tracking-tight">About me</h2></Reveal>

      <div className="mt-6 grid gap-6 md:grid-cols-[260px_1fr]">
        {/* Left column: photo and education */}
        <Reveal>
          <div className="flex flex-col gap-5">
            {about.photo ? (
              <img
                src={about.photo}
                alt={`Portrait of ${profile.name}`}
                className="aspect-square w-full rounded-3xl border border-line object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="grid aspect-square w-full place-items-center rounded-3xl bg-linear-to-br from-accent to-accent2 font-display text-8xl font-extrabold text-accent-ink"
              >
                {profile.name.charAt(0)}
              </div>
            )}

            <div className="panel">
              <h3 className="mb-2 text-lg font-bold">Education</h3>
              <p className="font-semibold">{education.degree}</p>
              <p className="mt-1 text-[0.95rem] text-muted">{education.school}</p>
              <span className="chip mt-3 inline-block">{education.years}</span>
            </div>
          </div>
        </Reveal>

        {/* Right column: story, numbers, focus areas */}
        <div className="flex min-w-0 flex-col gap-6">
          <Reveal delay={80}>
            <p className="font-display text-[length:clamp(1.4rem,3.2vw,2rem)] leading-snug font-bold tracking-tight">
              {about.heading}
            </p>
            <div className="mt-4 space-y-4 text-muted">
              {about.paragraphs.map((t) => <p key={t}>{t}</p>)}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid grid-cols-3 gap-3">
              {about.stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-line bg-card p-4 text-center backdrop-blur-md">
                  <div className="font-display text-2xl font-extrabold text-accent sm:text-3xl">{s.value}</div>
                  <div className="mt-1 text-[0.8rem] text-muted">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3">
            {about.focus.map((f, i) => (
              <Reveal key={f.title} delay={i * 90} className="h-full">
                <div className="panel">
                  <h3 className="mb-2 text-lg font-bold">{f.title}</h3>
                  <p className="text-[0.95rem] text-muted">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="panel">
              <h3 className="mb-3 text-lg font-bold">Right now</h3>
              <ul className="space-y-2">
                {about.currently.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-2.5 size-1.5 flex-none rounded-full bg-accent2" />
                    <span className="text-muted">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
