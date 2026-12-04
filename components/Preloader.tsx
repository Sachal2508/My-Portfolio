"use client";

import { AnimatePresence, animate, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/scroll";

const WORDS = ["Hello", "Salaam", "Hola", "Bonjour", "Konnichiwa", "Halo"];

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("ms-preloaded") === "1";
      sessionStorage.setItem("ms-preloaded", "1");
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShow(false);
      onDone();
      return;
    }

    const controls = animate(0, 100, {
      duration: 1,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setShow(false),
    });
    const words = window.setInterval(() => setWordIdx((i) => Math.min(i + 1, WORDS.length - 1)), 170);

    return () => {
      controls.stop();
      window.clearInterval(words);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#060709] px-[var(--gutter)] py-8 text-ink"
          exit={{ y: "-100%" }}
          initial={{ y: 0 }}
          transition={{ duration: 0.6, ease: EASE_IN_OUT }}
        >
          <div className="flex items-center justify-between">
            <span className="eyebrow">Muhammad Sachal</span>
            <span className="eyebrow">Portfolio ©{new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIdx}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.15, ease: EASE_OUT }}
                className="font-serif italic text-5xl md:text-7xl"
              >
                {WORDS[wordIdx]}
                <span className="text-accent">.</span>
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="h-px flex-1 bg-[var(--c-line)] overflow-hidden self-center">
              <div
                className="h-full bg-accent origin-left"
                style={{ transform: `scaleX(${count / 100})` }}
              />
            </div>
            <span className="font-display font-bold tabular-nums text-6xl md:text-8xl leading-none tracking-tighter">
              {count}
              <span className="text-ink-3">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
