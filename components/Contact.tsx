"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import MagneticElement from "./MagneticElement";
import ScrollReveal from "./ScrollReveal";
import { SplitReveal } from "./SplitText";
import { EASE_OUT } from "@/lib/scroll";

const EMAIL = "sachalm58@gmail.com";

const socials = [
  { label: "GitHub", handle: "Sachal2508", href: "https://github.com/Sachal2508" },
  { label: "LinkedIn", handle: "Muhammad Sachal", href: "https://www.linkedin.com/in/muhammad-sachal-9a929136a/" },
  { label: "Instagram", handle: "@muhammad.sachal.773", href: "https://www.instagram.com/muhammad.sachal.773/" },
];

const fieldClass =
  "w-full rounded-xl border border-[var(--c-line)] bg-surface px-4 py-3 text-base text-ink placeholder:text-ink-3 outline-none transition-colors duration-300 focus:border-accent/60 focus:bg-surface-2";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (status === "error") setStatus("idle");
  };

  const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Portfolio message${form.name ? ` from ${form.name}` : ""}`,
  )}&body=${encodeURIComponent(
    form.message ? `${form.message}\n\n— ${form.name || ""} ${form.email ? `<${form.email}>` : ""}`.trim() : "",
  )}`;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) throw new Error(data.error || "The message couldn't be sent.");

      setStatus("sent");
      setForm({ name: "", email: "", message: "", company: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "The message couldn't be sent.");
    }
  };

  return (
    <section id="contact" ref={ref} className="section-y relative overflow-hidden">
      {/* Scroll-linked giant ticker */}
      <motion.div
        style={{ x: marqueeX }}
        aria-hidden
        className="pointer-events-none mb-16 flex whitespace-nowrap will-change-transform font-display text-[clamp(4rem,14vw,12rem)] font-extrabold leading-none tracking-[-0.05em] text-transparent md:mb-24"
      >
        {Array.from({ length: 3 }).map((_, i) => (
          <span key={i} className="pr-[0.4em]" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.12)" }}>
            Let&apos;s talk <span className="font-serif italic font-normal" style={{ WebkitTextStroke: "1px rgba(11,231,255,0.5)" }}>—</span>{" "}
          </span>
        ))}
      </motion.div>

      <div className="container-x">
        <div className="mb-10 flex items-center gap-4">
          <span className="eyebrow text-accent">04</span>
          <span className="h-px w-12 bg-[var(--c-line-strong)]" />
          <span className="eyebrow">Contact</span>
        </div>

        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <SplitReveal
              text="Have an idea? Let's build it *together."
              className="font-display text-[clamp(2.4rem,7vw,5.75rem)] font-bold leading-[0.98] tracking-[-0.04em]"
            />
            <ScrollReveal delay={0.2}>
              <p className="mt-8 max-w-md text-base leading-relaxed text-ink-2 md:text-lg">
                Open to collaborations, freelance projects, full-stack opportunities, and interesting technical
                conversations. Reach out anytime.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="mt-10">
                <AnimatePresence mode="wait" initial={false}>
                  {status === "sent" ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.5, ease: EASE_OUT }}
                      className="rounded-2xl border border-accent/40 bg-accent/[0.06] p-6 md:p-8"
                    >
                      <p className="font-display text-2xl font-semibold tracking-tight">Message sent ✓</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-2">
                        Thanks for reaching out — it landed in my inbox and I&apos;ll reply as soon as I can.
                      </p>
                      <button
                        type="button"
                        onClick={() => setStatus("idle")}
                        className="link-underline mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent"
                      >
                        Send another
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={submit}
                      noValidate
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.5, ease: EASE_OUT }}
                      className="max-w-xl"
                    >
                      <div className="grid gap-3 sm:grid-cols-2">
                        <label className="flex flex-col gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-3">Name</span>
                          <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={update("name")}
                            placeholder="Your name"
                            autoComplete="name"
                            required
                            maxLength={80}
                            className={fieldClass}
                          />
                        </label>
                        <label className="flex flex-col gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-3">Email</span>
                          <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={update("email")}
                            placeholder="you@example.com"
                            autoComplete="email"
                            required
                            maxLength={160}
                            className={fieldClass}
                          />
                        </label>
                      </div>

                      <label className="mt-3 flex flex-col gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-3">Message</span>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={update("message")}
                          placeholder="Tell me what you have in mind…"
                          required
                          rows={4}
                          maxLength={4000}
                          className={`${fieldClass} resize-none`}
                        />
                      </label>

                      {/* Honeypot — hidden from people, catches bots */}
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={update("company")}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="pointer-events-none absolute h-0 w-0 opacity-0"
                      />

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <MagneticElement>
                          <button
                            type="submit"
                            disabled={status === "sending"}
                            className="btn btn-primary !min-h-[56px] !px-7 !text-base disabled:cursor-wait disabled:opacity-70"
                          >
                            {status === "sending" ? "Sending…" : "Send an email"}{" "}
                            <span className="btn-arrow">→</span>
                          </button>
                        </MagneticElement>
                        <button
                          type="button"
                          onClick={copy}
                          className="btn btn-ghost !min-h-[56px]"
                          aria-live="polite"
                        >
                          <span className="relative inline-block h-[1.4em] overflow-hidden">
                            <AnimatePresence mode="popLayout" initial={false}>
                              <motion.span
                                key={copied ? "c" : "e"}
                                initial={{ y: "100%" }}
                                animate={{ y: "0%" }}
                                exit={{ y: "-100%" }}
                                transition={{ duration: 0.45, ease: EASE_OUT }}
                                className="block"
                              >
                                {copied ? "Copied to clipboard ✓" : EMAIL}
                              </motion.span>
                            </AnimatePresence>
                          </span>
                        </button>
                      </div>

                      {status === "error" ? (
                        <p className="mt-4 text-sm text-accent-warm" role="alert">
                          {error}{" "}
                          <a href={mailtoHref} className="link-underline text-ink">
                            Open it in your mail app instead
                          </a>
                          .
                        </p>
                      ) : null}
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </div>

          <div className="flex flex-col justify-end gap-3 md:col-span-5">
            {socials.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: 0.05 + i * 0.05, ease: EASE_OUT }}
                className="group relative flex min-h-[72px] items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[var(--c-line)] bg-surface px-5 py-4 transition-colors duration-500 hover:border-accent/40"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-accent/10 to-transparent transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                <span className="relative flex flex-col">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-3">{s.label}</span>
                  <span className="font-display text-lg font-semibold tracking-tight">{s.handle}</span>
                </span>
                <span className="relative grid h-10 w-10 place-items-center rounded-full border border-[var(--c-line-strong)] transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-[#041014]">
                  ↑
                </span>
              </motion.a>
            ))}

            <ScrollReveal delay={0.3}>
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-dashed border-[var(--c-line-strong)] px-5 py-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-3">Based in</span>
                <span className="font-display font-semibold">Lahore, Pakistan</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
