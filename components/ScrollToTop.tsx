"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useState } from "react";
import { scrollToTarget } from "@/lib/scroll";

export default function ScrollToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 600));

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll to top"
          onClick={() => scrollToTarget("#home")}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          whileTap={{ scale: 0.9 }}
          className="glass group fixed bottom-5 right-5 z-[60] grid h-12 w-12 place-items-center rounded-full sm:bottom-8 sm:right-8 sm:h-14 sm:w-14"
        >
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 50 50" aria-hidden>
            <circle cx="25" cy="25" r="23" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
            <motion.circle
              cx="25"
              cy="25"
              r="23"
              fill="none"
              stroke="#0BE7FF"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: progress }}
            />
          </svg>
          <span className="text-sm text-ink transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">↑</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
