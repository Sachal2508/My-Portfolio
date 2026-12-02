"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, [data-magnetic], input, textarea, select, [data-cursor]";

/**
 * Dot + lagging ring. The ring swells over interactive elements and shows a
 * label for anything with a data-cursor="Label" attribute.
 * Only active on fine pointers without reduced-motion.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);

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

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      setVisible(true);
    };
    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element).closest(INTERACTIVE);
      setHover(!!el);
      setLabel(el?.getAttribute("data-cursor") ?? "");
    };
    const onLeave = () => setVisible(false);

    const loop = () => {
      ring.x += (mouse.x - ring.x) * 0.16;
      ring.y += (mouse.y - ring.y) * 0.16;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = label ? 92 : hover ? 56 : 34;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[200] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden
    >
      <div ref={ringRef} className="fixed left-0 top-0">
        <div
          className="flex items-center justify-center rounded-full -translate-x-1/2 -translate-y-1/2"
          style={{
            width: size,
            height: size,
            border: label ? "none" : "1px solid rgba(255,255,255,0.35)",
            background: label ? "#0BE7FF" : hover ? "rgba(11,231,255,0.1)" : "transparent",
            transition:
              "width .45s cubic-bezier(.16,1,.3,1), height .45s cubic-bezier(.16,1,.3,1), background .3s, border-color .3s",
          }}
        >
          <span
            className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#041014] transition-opacity duration-200"
            style={{ opacity: label ? 1 : 0 }}
          >
            {label}
          </span>
        </div>
      </div>
      <div ref={dotRef} className="fixed left-0 top-0">
        <div
          className="h-[6px] w-[6px] rounded-full bg-accent -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
          style={{ opacity: label ? 0 : 1 }}
        />
      </div>
    </div>
  );
}
