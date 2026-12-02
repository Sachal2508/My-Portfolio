"use client";

import Image from "next/image";
import { animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { ScrollHighlight } from "./SplitText";
import { EASE_OUT } from "@/lib/scroll";

const education = [
  { degree: "B.S. Computer Science", school: "FAST NUCES, Lahore", year: "2023 – 2027", note: "5th Semester · HCI, AI/ML, Data Science" },
  { degree: "FSc Pre-Engineering", school: "Govt. College Graduate of Science", year: "2021 – 2023", note: "Grade: A" },
  { degree: "Matriculation (Science)", school: "Govt. Chishtia High School", year: "2019 – 2021", note: "Grade: A+" },
];

const stats = [
  { value: 8, suffix: "+", label: "Projects shipped" },
  { value: 5, suffix: "+", label: "Languages" },
  { value: 3, suffix: "+", label: "Frameworks" },
];

const exploring = ["JavaScript", "React.js", "Julia", "Next.js", "AI/ML"];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 1.6, ease: EASE_OUT, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  // Tilt on hover (desktop)
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 18 });
  const sry = useSpring(ry, { stiffness: 150, damping: 18 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div className="relative mx-auto w-full max-w-[420px]" style={{ perspective: 1000 }}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{ rotateX: srx, rotateY: sry }}
        initial={{ clipPath: "inset(18% 18% 18% 18% round 28px)", opacity: 0 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.4, ease: EASE_OUT }}
        className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-[var(--c-line)] bg-surface"
      >
        <motion.div style={{ y: imgY }} className="absolute -inset-[10%]">
          <Image
            src="/images/sachal.jpg"
            alt="Muhammad Sachal"
            fill
            sizes="(max-width: 768px) 90vw, 420px"
            className="object-cover"
            priority
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#060709] via-transparent to-transparent opacity-80" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
          <span className="glass rounded-full px-3.5 py-1.5 text-xs font-medium">Muhammad Sachal</span>
          <span className="glass rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-accent">
            Lahore · PK
          </span>
        </div>
      </motion.div>

      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
        whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.6 }}
        className="absolute -right-2 -top-5 grid h-24 w-24 place-items-center rounded-full bg-accent text-center font-display text-[11px] font-bold uppercase leading-tight tracking-wide text-[#041014] shadow-[0_20px_60px_-10px_rgba(11,231,255,0.5)] sm:-right-6 sm:h-28 sm:w-28"
      >
        <span>
          CS @<br />
          FAST
          <br />
          NUCES
        </span>
      </motion.div>
    </div>
  );
}

export default function About() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 0.8", "end 0.6"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="about" className="section-y relative">
      <div className="container-x">
        <div className="mb-12 flex items-center gap-4 md:mb-16">
          <span className="eyebrow text-accent">01</span>
          <span className="h-px w-12 bg-[var(--c-line-strong)]" />
          <span className="eyebrow">About me</span>
        </div>

        <ScrollHighlight
          className="max-w-[22ch] font-display text-[clamp(1.9rem,5.4vw,4.6rem)] font-semibold leading-[1.08] tracking-[-0.03em] md:max-w-[24ch]"
          text="I'm a developer who turns ideas into *fast, *clean and *scalable software — from .NET backends to AI-powered products that solve real problems."
        />

        <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-12 md:gap-12 lg:gap-20">
          {/* Portrait */}
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <Portrait />
            </div>
          </div>

          {/* Bio + stats + education */}
          <div className="flex flex-col gap-14 md:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-ink-2 md:text-lg">
              <ScrollReveal>
                <p>
                  I&apos;m <span className="text-ink">Muhammad Sachal</span>, a developer specializing in Python and
                  C/C++ who loves solving real-world problems with technology. Fast, clean, and scalable —
                  that&apos;s how I build.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.08}>
                <p>
                  With experience across C/C++, Assembly (Intel 8086), ASP.NET Core, and Python, I continuously
                  explore emerging tech like AI/ML and cloud computing. I thrive in collaborative environments
                  and love working across the full stack.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.16}>
                <p>
                  Beyond code, I enjoy learning languages (Indonesian, Japanese, Arabic), reading about AI
                  advancements, and building side projects that scratch my curiosity.
                </p>
              </ScrollReveal>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {stats.map((s, i) => (
                <ScrollReveal key={s.label} delay={i * 0.08} y={24}>
                  <div className="group h-full rounded-2xl border border-[var(--c-line)] bg-surface p-4 transition-colors duration-500 hover:border-accent/40 sm:p-6">
                    <p className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
                      <Counter value={s.value} suffix={s.suffix} />
                    </p>
                    <p className="mt-2 text-[11px] leading-snug text-ink-3 sm:text-sm">{s.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Education timeline */}
            <div>
              <ScrollReveal>
                <h3 className="eyebrow mb-8">Education</h3>
              </ScrollReveal>
              <div ref={timelineRef} className="relative pl-8">
                <div className="absolute bottom-2 left-[3px] top-2 w-px bg-[var(--c-line)]" />
                <motion.div
                  style={{ scaleY: lineScale }}
                  className="absolute bottom-2 left-[3px] top-2 w-px origin-top bg-gradient-to-b from-accent to-accent-2"
                />
                <div className="flex flex-col gap-10">
                  {education.map((item, i) => (
                    <motion.div
                      key={item.degree}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.9, delay: i * 0.1, ease: EASE_OUT }}
                      className="group relative"
                    >
                      <span className="absolute -left-8 top-1.5 h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_0_4px_var(--c-bg),0_0_14px_rgba(11,231,255,0.7)]" />
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{item.year}</p>
                      <h4 className="mt-1.5 font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-accent md:text-2xl">
                        {item.degree}
                      </h4>
                      <p className="mt-1 text-sm text-ink-2">{item.school}</p>
                      <p className="mt-1 font-mono text-xs text-ink-3">{item.note}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Currently exploring */}
            <ScrollReveal>
              <div className="rounded-2xl border border-[var(--c-line)] bg-gradient-to-br from-surface to-transparent p-6">
                <p className="eyebrow mb-4 text-accent">Currently exploring</p>
                <div className="flex flex-wrap gap-2">
                  {exploring.map((t, i) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 260, damping: 18, delay: i * 0.06 }}
                      className="chip !text-xs !px-3.5 !py-1.5 hover:border-accent/50 hover:text-ink transition-colors"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
