import { useState } from "react";
import { profile } from "../data.js";
import Reveal from "./Reveal.jsx";

const field =
  "mb-4 w-full rounded-xl border border-line bg-paper px-3.5 py-3 text-ink focus:border-accent";

function Row({ label, children }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-line pb-3">
      <dt className="text-[0.85rem] font-semibold text-muted">{label}</dt>
      <dd className="m-0 font-display font-bold break-words">{children}</dd>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | opened | error
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const phoneHref = profile.phone ? `tel:${profile.phone.replace(/[^\d+]/g, "")}` : "";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable */ }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) { setError("Please add your name and a message."); return; }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) { setError("Please enter a valid email address."); return; }
    setError("");

    if (profile.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(profile.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error("Request failed");
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } catch {
        setStatus("error");
        setError(`The message didn’t send. Please email me directly at ${profile.email}.`);
      }
    } else {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("opened");
    }
  };

  return (
    <section id="contact" className="pt-16">
      <Reveal><h2 className="text-3xl font-extrabold tracking-tight">Contact</h2></Reveal>

      <div className="mt-6 grid gap-5 md:grid-cols-[1fr_1.1fr]">
        <Reveal className="h-full">
          <div className="panel">
            <h3 className="mb-3.5 text-2xl font-extrabold">Let’s talk about your team</h3>
            <p className="mb-6 text-muted">
              I’m open to junior full-stack developer roles and happy to answer questions about my projects.
              I usually reply within a day or two.
            </p>

            <dl className="mb-6 grid gap-3">
              <Row label="Email">
                <a className="text-accent" href={`mailto:${profile.email}`}>{profile.email}</a>
              </Row>
              {profile.phone && (
                <Row label="Phone">
                  <a className="text-accent" href={phoneHref}>{profile.phone}</a>
                </Row>
              )}
              <Row label="Location">{profile.location}</Row>
              <Row label="GitHub">
                <a className="text-accent" href={profile.github} target="_blank" rel="noreferrer">
                  {profile.github.replace("https://", "")}
                </a>
              </Row>
              {profile.linkedin && (
                <Row label="LinkedIn">
                  <a className="text-accent" href={profile.linkedin} target="_blank" rel="noreferrer">
                    {profile.linkedin.replace("https://", "")}
                  </a>
                </Row>
              )}
            </dl>

            <div className="flex flex-wrap gap-3">
              <button className="btn btn-primary" onClick={copyEmail}>{copied ? "Copied" : "Copy email"}</button>
              {profile.phone && <a className="btn" href={phoneHref}>Call me</a>}
              {profile.resumeUrl && (
                <a className="btn" href={profile.resumeUrl} download={profile.resumeName}>Download resume</a>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="h-full">
          <form className="panel flex flex-col" onSubmit={submit} noValidate>
            <label htmlFor="c-name" className="mb-1.5 text-[0.85rem] font-bold">Your name</label>
            <input id="c-name" className={field} value={form.name} onChange={set("name")} autoComplete="name" />

            <label htmlFor="c-email" className="mb-1.5 text-[0.85rem] font-bold">Your email</label>
            <input id="c-email" type="email" className={field} value={form.email} onChange={set("email")} autoComplete="email" />

            <label htmlFor="c-msg" className="mb-1.5 text-[0.85rem] font-bold">Message</label>
            <textarea id="c-msg" rows="5" className={`${field} resize-y`} value={form.message} onChange={set("message")} />

            {error && <p className="mb-3.5 text-[0.92rem] font-semibold text-danger" role="alert">{error}</p>}
            {status === "sent" && (
              <p className="mb-3.5 text-[0.92rem] font-semibold text-accent2" role="status">
                Thanks, your message was sent. I’ll reply soon.
              </p>
            )}
            {status === "opened" && (
              <p className="mb-3.5 text-[0.92rem] font-semibold text-accent2" role="status">
                Your email app should open with the message ready to send.
              </p>
            )}

            <button className="btn btn-primary self-start" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>
        </Reveal>
      </div>

      <footer className="mt-16 border-t border-line pt-5 pb-8 text-[0.9rem] text-muted">
        Built with React, Vite and Tailwind CSS. © 2026 {profile.name}, {profile.location}.
      </footer>
    </section>
  );
}
