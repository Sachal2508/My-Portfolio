"use client";

import { motion } from "framer-motion";
import { SplitReveal } from "./SplitText";
import ScrollReveal from "./ScrollReveal";
import { EASE_OUT } from "@/lib/scroll";

export default function SectionHeading({
  index,
  label,
  title,
  description,
  className = "",
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-6 md:gap-8 ${className}`}>
      <div className="flex items-center gap-4">
        <span className="eyebrow text-accent">{index}</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className="h-px w-12 origin-left bg-[var(--c-line-strong)]"
        />
        <span className="eyebrow">{label}</span>
      </div>

      <SplitReveal
        text={title}
        className="font-display font-bold tracking-[-0.035em] leading-[0.95] text-ink text-[clamp(2.6rem,8.5vw,7rem)]"
      />

      {description && (
        <ScrollReveal delay={0.1}>
          <p className="max-w-[46ch] text-ink-2 text-base md:text-lg leading-relaxed">{description}</p>
        </ScrollReveal>
      )}
    </div>
  );
}
