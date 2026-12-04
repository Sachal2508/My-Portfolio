"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({
  children,
  paused = false,
}: {
  children: React.ReactNode;
  paused?: boolean;
}) {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    // Native momentum scrolling feels best on touch devices.
    if (reduceMotion || coarse) return;

    const lenis = new Lenis({
      lerp: 0.14,
      smoothWheel: true,
      wheelMultiplier: 1,
    });
    window.__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(refresh);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // Lock scroll while the preloader is showing
  useEffect(() => {
    const root = document.documentElement;
    if (paused) {
      window.__lenis?.stop();
      root.style.overflow = "hidden";
    } else {
      window.__lenis?.start();
      root.style.overflow = "";
    }
  }, [paused]);

  return <>{children}</>;
}
