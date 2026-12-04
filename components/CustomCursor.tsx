"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, [data-magnetic], input, textarea, select, [data-cursor]";

/**
 * Dot + lagging ring. All movement is done with transforms in a single rAF
 * loop and DOM writes only — React never re-renders while the mouse moves.
 * Only active on fine pointers without reduced-motion.
 */
export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const ringInnerRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const ok =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");
    return () => document.documentElement.classList.remove("has-custom-cursor");
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const mouse = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let raf = 0;
    let shown = false;
    let lastTarget: Element | null = null;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!shown && rootRef.current) {
        shown = true;
        ring.x = mouse.x;
        ring.y = mouse.y;
        rootRef.current.style.opacity = "1";
      }
    };

    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element).closest(INTERACTIVE);
      if (el === lastTarget) return;
      lastTarget = el;
      const label = el?.getAttribute("data-cursor") ?? "";
      if (labelRef.current) labelRef.current.textContent = label;
      if (bubbleRef.current) bubbleRef.current.style.transform = `translate(-50%,-50%) scale(${label ? 1 : 0})`;
      if (ringInnerRef.current) {
        ringInnerRef.current.style.transform = `translate(-50%,-50%) scale(${label ? 0 : el ? 1.6 : 1})`;
        ringInnerRef.current.style.backgroundColor = el && !label ? "rgba(11,231,255,0.12)" : "transparent";
      }
      if (dotRef.current) dotRef.current.style.opacity = label ? "0" : "1";
    };

    const onLeave = () => {
      shown = false;
      if (rootRef.current) rootRef.current.style.opacity = "0";
    };

    const loop = () => {
      ring.x += (mouse.x - ring.x) * 0.25;
      ring.y += (mouse.y - ring.y) * 0.25;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const ease = "transform .3s cubic-bezier(.16,1,.3,1), background-color .2s";

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-0 z-[200] transition-opacity duration-200"
      style={{ opacity: 0 }}
      aria-hidden
    >
      <div ref={ringRef} className="fixed left-0 top-0 will-change-transform">
        <div
          ref={ringInnerRef}
          className="absolute left-0 top-0 h-9 w-9 rounded-full border border-white/40"
          style={{ transform: "translate(-50%,-50%) scale(1)", transition: ease }}
        />
        <div
          ref={bubbleRef}
          className="absolute left-0 top-0 grid h-[88px] w-[88px] place-items-center rounded-full bg-accent"
          style={{ transform: "translate(-50%,-50%) scale(0)", transition: ease }}
        >
          <span
            ref={labelRef}
            className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#041014]"
          />
        </div>
      </div>
      <div ref={dotRef} className="fixed left-0 top-0 will-change-transform transition-opacity duration-150">
        <div className="h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
      </div>
    </div>
  );
}
