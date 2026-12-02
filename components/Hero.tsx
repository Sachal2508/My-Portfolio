"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import MagneticElement from "./MagneticElement";
import { EASE_OUT, scrollToTarget } from "@/lib/scroll";

const ROLES = ["scalable web apps", "AI-powered tools", ".NET backends", "mobile apps"];
const NAME = "SACHAL".split("");
const STACK = ["C#", ".NET", "Python", "FastAPI", "React", "Next.js", "Node.js", "PostgreSQL", "TensorFlow", "Docker"];

export default function Hero({ ready }: { ready: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [roleIdx, setRoleIdx] = useState(0);

  // Rotate roles
  useEffect(() => {
    if (!ready) return;
    const id = window.setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 2600);
    return () => window.clearInterval(id);
  }, [ready]);

  // Pointer spotlight (desktop only — written to CSS vars, no re-renders)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  // Scroll-out: content drifts up, shrinks and fades
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  const show = ready ? "show" : "hidden";
  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: "blur(6px)" },
    animate: ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
    transition: { duration: 1, delay, ease: EASE_OUT },
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
      style={{ ["--mx" as string]: "50%", ["--my" as string]: "40%" }}
    >
      {/* ── Background ── */}
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="aurora aurora-1" />
        <div className="aurora aurora-2" />
        <div className="aurora aurora-3" />
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "radial-gradient(500px circle at var(--mx) var(--my), rgba(11,231,255,0.09), transparent 60%)",
          }}
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--c-bg)]" />

      {/* ── Content ── */}
      <motion.div
        style={{ y, scale, opacity }}
        className="container-x relative z-10 flex flex-1 flex-col justify-center pb-28 pt-32 md:pb-32 md:pt-36"
      >
        {/* Availability badge */}
        <motion.div {...fadeUp(0.1)} className="mb-8 flex flex-wrap items-center gap-3 md:mb-10">
          <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-ink-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to new opportunities
          </span>
          <span className="eyebrow hidden sm:inline">Lahore, PK — CS @ FAST NUCES</span>
        </motion.div>

        {/* Name */}
        <div className="mb-2 overflow-hidden">
          <motion.p
            initial={{ y: "100%" }}
            animate={ready ? { y: 0 } : undefined}
            transition={{ duration: 1, delay: 0.15, ease: EASE_OUT }}
            className="font-serif text-[clamp(1.75rem,5vw,3.5rem)] italic leading-tight text-ink-2"
          >
            Hi, I&apos;m Muhammad —
          </motion.p>
        </div>

        <h1 aria-label="Sachal" className="flex select-none overflow-hidden pb-[0.04em] leading-[0.82]">
          {NAME.map((c, i) => (
            <motion.span
              key={i}
              aria-hidden
              initial="hidden"
              animate={show}
              variants={{
                hidden: { y: "105%", rotate: 8 },
                show: { y: "0%", rotate: 0, transition: { duration: 1.2, delay: 0.25 + i * 0.06, ease: EASE_OUT } },
              }}
              className="inline-block origin-bottom-left font-display font-extrabold tracking-[-0.06em] text-ink text-[clamp(4.5rem,21vw,17rem)]"
            >
              {c}
            </motion.span>
          ))}
          <motion.span
            initial={{ scale: 0 }}
            animate={ready ? { scale: 1 } : undefined}
            transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.9 }}
            className="ml-[0.02em] inline-block self-end font-display font-extrabold text-accent text-[clamp(4.5rem,21vw,17rem)]"
            aria-hidden
          >
            .
          </motion.span>
        </h1>

        {/* Rotating role + description */}
        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-[1.1fr_1fr] md:items-end md:gap-16">
          <motion.p {...fadeUp(0.75)} className="text-[clamp(1.35rem,3vw,2.25rem)] font-display font-medium leading-tight tracking-tight text-ink">
            I design &amp; build{" "}
            <span className="relative inline-flex h-[1.2em] overflow-hidden align-bottom">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={ROLES[roleIdx]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE_OUT }}
                  className="inline-block whitespace-nowrap font-serif italic font-normal text-gradient pr-1"
                >
                  {ROLES[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.p>

          <motion.div {...fadeUp(0.9)} className="flex flex-col gap-6">
            <p className="max-w-md text-base leading-relaxed text-ink-2 md:text-lg">
              Full-stack developer crafting fast, clean and scalable software — from enterprise APIs to
              AI-driven products.
            </p>
            <div className="flex flex-wrap gap-3">
              <MagneticElement>
                <button onClick={() => scrollToTarget("#projects")} className="btn btn-primary">
                  View my work <span className="btn-arrow">→</span>
                </button>
              </MagneticElement>
              <MagneticElement>
                <a href="/Resume.pdf" download className="btn btn-ghost">
                  Resume <span className="btn-arrow">↓</span>
                </a>
              </MagneticElement>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Tech stack ticker ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.2, duration: 1 }}
        className="relative z-10 border-y border-[var(--c-line)] bg-[rgba(6,7,9,0.5)] py-4 backdrop-blur-sm"
      >
        <div className="marquee-wrap mask-fade-x overflow-hidden">
          <div className="marquee" style={{ ["--marquee-speed" as string]: "35s" }}>
            {[...STACK, ...STACK].map((t, i) => (
              <span key={i} className="flex items-center gap-8 pr-8 font-display text-sm font-medium uppercase tracking-[0.2em] text-ink-3 md:text-base">
                {t}
                <span className="text-accent">✦</span>
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
