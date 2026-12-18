import { useEffect, useState } from "react";
import { profile } from "../data.js";

export default function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="pt-12 pb-10 sm:pt-20 sm:pb-16">
      <p className="mb-6 inline-flex animate-rise items-center gap-2.5 rounded-full border border-line bg-card px-4 py-1.5 text-[0.9rem] font-medium">
        <span className="size-2 animate-ping-soft rounded-full bg-accent2" />
        Open to junior full-stack roles
      </p>

      <h1
        className="animate-rise text-[length:clamp(2.5rem,8vw,5.25rem)] leading-[1.05] font-extrabold tracking-tight"
        style={{ animationDelay: "100ms" }}
      >
        <span className="block">Hi, I’m {profile.name}.</span>
        <span className="block">I build</span>
        <span className="block min-h-[1.2em] overflow-hidden pb-[0.12em]">
          <span
            key={i}
            className="inline-block animate-swap bg-linear-to-r from-accent to-accent2 bg-clip-text text-transparent"
          >
            {profile.roles[i]}
          </span>
        </span>
      </h1>

      <p className="mt-6 max-w-[56ch] animate-rise text-[1.15rem] text-muted" style={{ animationDelay: "250ms" }}>
        {profile.intro}
      </p>

      <div className="mt-8 flex animate-rise flex-wrap gap-3" style={{ animationDelay: "400ms" }}>
        <a className="btn btn-primary" href="#projects">See my projects</a>
        {profile.resumeUrl && (
          <a className="btn" href={profile.resumeUrl} download={profile.resumeName}>Download resume</a>
        )}
        <a className="btn" href="#contact">Get in touch</a>
      </div>
    </section>
  );
}
