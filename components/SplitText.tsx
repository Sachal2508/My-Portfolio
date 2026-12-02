"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useMemo, useRef, type ElementType, type ReactNode } from "react";
import { EASE_OUT } from "@/lib/scroll";

/**
 * Masked word-by-word reveal. Each word slides up from behind a mask.
 * Wrap a word in *asterisks* to render it in the italic serif accent.
 */
export function SplitReveal({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
  stagger = 0.06,
  animate,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  /** If set, animate on this flag instead of when scrolled into view. */
  animate?: boolean;
}) {
  const words = text.split(" ");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const MotionTag = useMemo(() => motion(Tag), [Tag]);
  const trigger =
    animate === undefined
      ? { whileInView: "show", viewport: { once: true, margin: "0px 0px -60px 0px" } }
      : { animate: animate ? "show" : "hidden" };

  return (
    <MotionTag className={className} initial="hidden" {...trigger} aria-label={text.replace(/\*/g, "")}>
      {words.map((raw, i) => {
        const accent = raw.startsWith("*");
        const word = raw.replace(/\*/g, "");
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className={`inline-block ${accent ? "font-serif italic font-normal text-gradient pr-[0.06em]" : ""}`}
              variants={{
                hidden: { y: "110%", rotate: 4 },
                show: {
                  y: "0%",
                  rotate: 0,
                  transition: { duration: 1, ease: EASE_OUT, delay: delay + i * stagger },
                },
              }}
            >
              {word}
            </motion.span>
            {i < words.length - 1 && " "}
          </span>
        );
      })}
    </MotionTag>
  );
}

/** Words light up one by one as the paragraph scrolls through the viewport. */
export function ScrollHighlight({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        const accent = w.startsWith("*");
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]} accent={accent}>
            {w.replace(/\*/g, "")}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  accent,
}: {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.25em] ${accent ? "font-serif italic font-normal text-accent" : ""}`}
    >
      {children}
    </motion.span>
  );
}
