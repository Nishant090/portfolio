import { skills } from "../data.js";
import Reveal from "./Reveal.jsx";

export default function Skills() {
  return (
    <section id="skills" className="pt-16">
      <Reveal><h2 className="text-3xl font-extrabold tracking-tight">Skills</h2></Reveal>
      <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(270px,100%),1fr))] gap-5">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 100} className="h-full">
            <div className="panel">
              <h3 className="mb-3.5 text-lg font-bold">{s.group}</h3>
              <div className="flex flex-wrap gap-2">
                {s.items.map((t) => <span className="chip" key={t}>{t}</span>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
