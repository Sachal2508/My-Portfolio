"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE_OUT, scrollToTarget } from "@/lib/scroll";

const NAV = [
  { id: "#home", label: "Home" },
  { id: "#about", label: "About" },
  { id: "#skills", label: "Skills" },
  { id: "#projects", label: "Work" },
  { id: "#contact", label: "Contact" },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Sachal2508" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-sachal-9a929136a/" },
  { label: "Instagram", href: "https://www.instagram.com/muhammad.sachal.773/" },
  { label: "Email", href: "mailto:sachalm58@gmail.com" },
];

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Karachi",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-[var(--c-line)] bg-[#050608] pt-16 md:pt-24">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-[radial-gradient(60%_80%_at_50%_100%,rgba(11,231,255,0.12),transparent_70%)]" />

      <div className="container-x relative">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="max-w-sm font-display text-2xl font-semibold leading-snug tracking-tight md:text-3xl">
              Full-stack developer &amp; AI/ML engineer crafting{" "}
              <span className="font-serif italic font-normal text-accent">modern</span> digital experiences.
            </p>
            <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-[var(--c-line)] bg-surface px-4 py-2 font-mono text-xs text-ink-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Lahore, PK <span className="tabular-nums text-accent">{time || "UTC+5"}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-6 md:justify-items-end">
            <div>
              <p className="eyebrow mb-4">Navigation</p>
              <ul className="flex flex-col gap-2.5">
                {NAV.map((n) => (
                  <li key={n.id}>
                    <button onClick={() => scrollToTarget(n.id)} className="link-underline text-ink-2 transition-colors hover:text-ink">
                      {n.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Socials</p>
              <ul className="flex flex-col gap-2.5">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline text-ink-2 transition-colors hover:text-ink">
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="mt-16 flex select-none justify-between overflow-hidden md:mt-24" aria-hidden>
          {"SACHAL".split("").map((c, i) => (
            <motion.span
              key={i}
              initial={{ y: "100%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.04, ease: EASE_OUT }}
              className="inline-block bg-gradient-to-b from-ink to-ink/10 bg-clip-text font-display text-[clamp(4rem,21vw,19rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent"
            >
              {c}
            </motion.span>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--c-line)] py-6 font-mono text-[11px] uppercase tracking-wider text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Muhammad Sachal. All rights reserved.</p>
          <button onClick={() => scrollToTarget("#home")} className="link-underline w-fit hover:text-ink">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
