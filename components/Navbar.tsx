"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE_OUT, scrollToTarget } from "@/lib/scroll";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Sachal2508" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-sachal-9a929136a/" },
  { label: "Instagram", href: "https://www.instagram.com/muhammad.sachal.773/" },
];

export default function Navbar({ ready = true }: { ready?: boolean }) {
  const [active, setActive] = useState("home");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    const s = y > 40;
    const h = y > prev && y > 400 && !open;
    setScrolled((v) => (v === s ? v : s));
    setHidden((v) => (v === h ? v : h));
  });

  // Track which section is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    if (open) {
      window.__lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      window.__lenis?.start();
      document.documentElement.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    if (open) {
      setOpen(false);
      window.setTimeout(() => scrollToTarget(`#${id}`), 300);
    } else {
      scrollToTarget(`#${id}`);
    }
  };

  return (
    <>
      {/* Scroll progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-accent to-accent-2"
      />

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={ready ? { y: hidden ? -100 : 0, opacity: 1 } : { y: -100, opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="fixed inset-x-0 top-0 z-[70] pt-4 md:pt-5"
      >
        <nav
          aria-label="Main navigation"
          className="container-x flex items-center justify-between gap-4"
        >
          {/* Logo */}
          <button
            onClick={() => go("home")}
            aria-label="Go to top"
            className={`group flex h-12 items-center gap-2.5 rounded-full pl-1.5 pr-4 transition-[background-color,border-color] duration-300 ${
              scrolled || open ? "glass" : "border border-transparent"
            }`}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent font-display text-sm font-extrabold text-[#041014] transition-transform duration-500 group-hover:rotate-[360deg]">
              MS
            </span>
            <span className="font-display text-sm font-semibold tracking-tight">
              Sachal<span className="text-accent">.</span>
            </span>
          </button>

          {/* Desktop links */}
          <ul className="glass hidden items-center gap-1 rounded-full p-1.5 md:flex">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    active === l.id ? "text-[#041014]" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{l.label}</span>
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <button onClick={() => go("contact")} className="btn btn-primary hidden !min-h-[44px] md:inline-flex">
            Let&apos;s talk <span className="btn-arrow">→</span>
          </button>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="glass relative z-[90] grid h-12 w-12 place-items-center rounded-full md:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-[1.5px] w-full bg-ink transition-all duration-500 ease-out-expo ${
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] bg-ink transition-all duration-500 ease-out-expo ${
                  open ? "top-1/2 w-full -translate-y-1/2 -rotate-45" : "bottom-0 w-3/5"
                }`}
              />
            </span>
          </button>
        </nav>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.1 } }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-[65] flex flex-col justify-between bg-[#0a0c10] px-[var(--gutter)] pb-10 pt-28 md:hidden"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_50%_at_100%_0%,rgba(11,231,255,0.12),transparent_70%)]" />

            <ul className="relative flex flex-col gap-1">
              {LINKS.map((l, i) => (
                <li key={l.id} className="overflow-hidden">
                  <motion.button
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%", transition: { duration: 0.2, delay: 0 } }}
                    transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.08 + i * 0.04 }}
                    onClick={() => go(l.id)}
                    className="flex w-full items-baseline gap-4 py-1 text-left"
                  >
                    <span className="font-mono text-xs text-ink-3">0{i + 1}</span>
                    <span
                      className={`font-display text-[clamp(2.75rem,13vw,4.5rem)] font-bold leading-[1.05] tracking-tight ${
                        active === l.id ? "text-accent" : "text-ink"
                      }`}
                    >
                      {l.label}
                    </span>
                  </motion.button>
                </li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.25, duration: 0.4, ease: EASE_OUT }}
              className="relative flex flex-col gap-5 border-t border-[var(--c-line)] pt-6"
            >
              <a href="mailto:sachalm58@gmail.com" className="font-display text-lg font-semibold">
                sachalm58@gmail.com
              </a>
              <div className="flex flex-wrap gap-2">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="chip !py-2 !px-4 !text-xs">
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
