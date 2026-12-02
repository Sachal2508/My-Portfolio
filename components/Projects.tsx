"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import { EASE_OUT, scrollToTarget } from "@/lib/scroll";

type Project = {
  id: number;
  category: string;
  title: string;
  description: string;
  video: string | null;
  logo: string | null;
  tags: string[];
  year: string;
  live: string | null;
  github: string | null;
  btnLabel: string;
  tint: string;
  isMobileApp: boolean;
};

const projects: Project[] = [
  {
    id: 0,
    category: "Full-Stack Web App",
    title: "Tailor Shop Management",
    description:
      "Enterprise bilingual (Urdu & English) tailor management system for managing customer measurements, multi-item suit orders, kareegar wages, and automated invoicing. Built with React and Node.js, backed by PostgreSQL, and deployed on Koyeb.",
    video: "/videos/TailorShop.mp4",
    logo: "/images/TailorShop.png",
    tags: ["React", "Node.js", "PostgreSQL", "Koyeb"],
    year: "2025",
    live: null,
    github: "https://github.com/Sachal2508/Tailor-Shop",
    btnLabel: "View Repository",
    tint: "139,92,246",
    isMobileApp: false,
  },
  {
    id: 1,
    category: "AI & RAG Platform",
    title: "Islam AI",
    description:
      "A local-first, search-augmented Islamic AI assistant utilizing FAISS vector indices and local embeddings for millisecond retrieval across 200,000+ Quranic verses, Hadiths, and Tafseer records. Features OpenRouter LLM integration with an offline-capable fine-tuned fallback model, built with Python, FastAPI, and React.",
    video: "/videos/Islam%20AI.mp4",
    logo: null,
    tags: ["Python", "FastAPI", "React", "FAISS", "OpenRouter"],
    year: "2025",
    live: null,
    github: "https://github.com/Sachal2508/Islam-AI",
    btnLabel: "View Repository",
    tint: "20,184,166",
    isMobileApp: false,
  },
  {
    id: 2,
    category: "Web Application",
    title: "StudyTrove",
    description:
      "A comprehensive digital resource platform for students, providing organized study materials, past papers, and structured course notes.",
    video: "/videos/StudyTrove.mp4",
    logo: "/images/ST%20logo.png",
    tags: ["Next.js", "Tailwind CSS", "Vercel"],
    year: "2025",
    live: "https://studytrove.vercel.app/",
    github: null,
    btnLabel: "Visit Website",
    tint: "11,231,255",
    isMobileApp: false,
  },
  {
    id: 3,
    category: "Mobile App",
    title: "FlexPro",
    description:
      "Personalized fitness tracking and workout management application built for high-performance exercise routines and goal tracking.",
    video: "/videos/FlexPro.mp4",
    logo: "/images/FP%20logo.jpg",
    tags: ["React Native", "Firebase", "Expo"],
    year: "2025",
    live: "https://github.com/Sachal2508/FlexPro-App/releases/tag/v1.0.2",
    github: "https://github.com/Sachal2508/FlexPro-App",
    btnLabel: "Download APK",
    tint: "59,130,246",
    isMobileApp: true,
  },
  {
    id: 4,
    category: "Android App",
    title: "Al-Qur'an",
    description:
      "Feature-rich offline Quranic application with verse-by-verse recitation, translations, prayer times, Qibla compass, and nearby Masjid finder.",
    video: "/videos/AlQuran.mp4",
    logo: "/images/ALQuran.png",
    tags: ["React.js", "Capacitor", "JavaScript"],
    year: "2024",
    live: "https://drive.google.com/uc?export=download&id=1g9JoQBjF4X4KwmW6rkTVT2o1JRBPIJ6B",
    github: "https://github.com/Sachal2508/AL-Quran",
    btnLabel: "Download APK",
    tint: "16,185,129",
    isMobileApp: true,
  },
  {
    id: 5,
    category: "Web Platform & Utilities",
    title: "Nutter Tools",
    description:
      "An all-in-one developer and web utility suite featuring image converters, text manipulators, color toolkits, and web utility helpers.",
    video: "/videos/NutterTools.mp4",
    logo: null,
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    year: "2025",
    live: "https://nutter-tools.vercel.app/",
    github: "https://github.com/Sachal2508/NutterTools",
    btnLabel: "Visit Website",
    tint: "99,102,241",
    isMobileApp: false,
  },
];

/** Plays only while on screen — saves battery & data on phones. */
function LazyVideo({ src, eager, className }: { src: string; eager: boolean; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} loop muted playsInline preload={eager ? "auto" : "metadata"} className={className} />;
}

function ProjectMedia({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const href = project.live || project.github || "#";

  // 3D tilt
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 160, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 160, damping: 20 });
  const glare = useTransform(
    [mx, my],
    ([x, y]: number[]) =>
      `radial-gradient(600px circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.08), transparent 45%)`
  );

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const urlText = (project.live || project.github || "github.com").replace("https://", "");

  return (
    <div style={{ perspective: 1200 }}>
      <motion.a
        ref={ref}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="View"
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ clipPath: "inset(12% 8% 12% 8% round 28px)", opacity: 0.3 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.3, ease: EASE_OUT }}
        className="group/card relative flex aspect-[4/3.4] w-full items-center justify-center overflow-hidden rounded-[28px] border border-[var(--c-line)] p-3 sm:aspect-[5/4] sm:p-8"
      >
        {/* tinted backdrop */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(120% 90% at 80% 0%, rgba(${project.tint},0.35), transparent 55%), radial-gradient(90% 70% at 0% 100%, rgba(${project.tint},0.18), transparent 60%), #0b0d11`,
          }}
        />
        <motion.div className="pointer-events-none absolute inset-0 z-30" style={{ background: glare }} />

        {/* window */}
        <div className="relative z-10 flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/70 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] transition-transform duration-700 ease-out-expo group-hover/card:scale-[1.025]">
          {!project.isMobileApp && (
            <div className="absolute inset-x-0 top-0 z-20 flex items-center gap-1.5 border-b border-white/10 bg-black/60 px-3 py-2 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57] sm:h-2.5 sm:w-2.5" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e] sm:h-2.5 sm:w-2.5" />
              <span className="h-2 w-2 rounded-full bg-[#28c840] sm:h-2.5 sm:w-2.5" />
              <span className="ml-2 flex h-4 flex-1 items-center truncate rounded-full border border-white/10 bg-black/40 px-2 font-mono text-[9px] text-ink-3">
                {urlText}
              </span>
            </div>
          )}

          {project.video ? (
            project.isMobileApp ? (
              <div className="relative my-auto flex aspect-[9/19] h-[92%] items-center justify-center overflow-hidden rounded-[1.6rem] border-[3px] border-[#26282d] bg-black shadow-2xl sm:rounded-[2rem] sm:border-4">
                <div className="absolute top-1.5 z-30 h-2.5 w-12 rounded-full bg-[#151515] sm:h-3 sm:w-16" />
                <LazyVideo
                  src={project.video}
                  eager={index === 0}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover/card:scale-105"
                />
              </div>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-black/90 p-1.5 pt-8 sm:p-2 sm:pt-9">
                <LazyVideo
                  src={project.video}
                  eager={index === 0}
                  className="h-full w-full rounded-md object-contain transition-transform duration-700 ease-out-expo group-hover/card:scale-[1.04]"
                />
              </div>
            )
          ) : project.logo ? (
            <Image src={project.logo} alt={project.title} width={800} height={600} className="h-full w-full object-contain p-2 pt-8" />
          ) : null}
        </div>

        {/* Hover "open" pill (shown when there's no custom cursor, e.g. touch) */}
        <span className="absolute right-5 top-5 z-30 grid h-11 w-11 place-items-center rounded-full bg-accent text-[#041014] opacity-100 transition-all duration-500 ease-out-expo sm:opacity-0 sm:scale-50 sm:group-hover/card:opacity-100 sm:group-hover/card:scale-100 [.has-custom-cursor_&]:hidden">
          ↗
        </span>
      </motion.a>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.getAttribute("data-index") ?? 0));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    cardRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="projects" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Selected work"
          title="Things I've *built."
          description="Thoughtfully crafted digital experiences that blend utility, performance, and modern aesthetics."
          className="mb-16 md:mb-24"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 md:gap-x-10">
          {/* ── Sticky index (desktop) ── */}
          <div className="sticky top-28 col-span-4 hidden h-fit md:block">
            <div className="flex items-baseline font-display font-extrabold leading-none tracking-[-0.06em] text-[clamp(6rem,12vw,11rem)]">
              <span className="text-[#1d2027]">0</span>
              <span className="relative inline-block h-[1em] w-[0.62em] overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={active}
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.7, ease: EASE_OUT }}
                    className="absolute inset-0 text-gradient"
                  >
                    {active + 1}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>

            <ul className="mt-10 flex flex-col gap-1 border-l border-[var(--c-line)]">
              {projects.map((p, i) => (
                <li key={p.id}>
                  <button
                    onClick={() => {
                      const el = cardRefs.current[i];
                      if (el) scrollToTarget(el, -window.innerHeight * 0.15);
                    }}
                    className={`relative -ml-px flex w-full items-center gap-3 border-l py-2 pl-5 text-left text-sm transition-all duration-500 ${
                      active === i ? "border-accent text-ink" : "border-transparent text-ink-3 hover:text-ink-2"
                    }`}
                  >
                    <span className="font-mono text-[11px]">0{i + 1}</span>
                    <span className={`transition-transform duration-500 ease-out-expo ${active === i ? "translate-x-1" : ""}`}>
                      {p.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Cards ── */}
          <div className="flex min-w-0 flex-col gap-24 md:col-span-8 md:gap-36">
            {projects.map((p, i) => {
              const href = p.live || p.github || "#";
              return (
                <article
                  key={p.id}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  data-index={i}
                  className="flex flex-col gap-7"
                >
                  <ProjectMedia project={p} index={i} />

                  <div className="flex flex-col gap-4">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.8, ease: EASE_OUT }}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-accent md:hidden">0{i + 1}</span>
                        <span className="eyebrow !text-[11px]">{p.category}</span>
                      </div>
                      <span className="chip !text-accent">{p.year}</span>
                    </motion.div>

                    <motion.h3
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.9, delay: 0.05, ease: EASE_OUT }}
                      className="font-display text-[clamp(1.9rem,5vw,3.25rem)] font-bold leading-[1] tracking-[-0.035em]"
                    >
                      <a href={href} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-accent transition-colors duration-500">
                        {p.title}
                      </a>
                    </motion.h3>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.9, delay: 0.1, ease: EASE_OUT }}
                      className="max-w-[60ch] text-sm leading-relaxed text-ink-2 md:text-base"
                    >
                      {p.description}
                    </motion.p>

                    <div className="mt-2 flex flex-col gap-5 border-t border-[var(--c-line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {p.tags.map((t, ti) => (
                          <motion.span
                            key={t}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.15 + ti * 0.05, ease: EASE_OUT }}
                            className="chip"
                          >
                            {t}
                          </motion.span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        {p.github && p.live && (
                          <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1 !min-h-[44px] !px-5 !text-sm sm:flex-none">
                            GitHub <span className="btn-arrow">↗</span>
                          </a>
                        )}
                        <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-primary flex-1 !min-h-[44px] !px-5 !text-sm sm:flex-none">
                          {p.btnLabel} <span className="btn-arrow">{p.btnLabel.startsWith("Download") ? "↓" : "↗"}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
