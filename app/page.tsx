"use client";

import { useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  const [ready, setReady] = useState(false);

  return (
    <SmoothScroll paused={!ready}>
      <Preloader onDone={() => setReady(true)} />
      <div className="noise" aria-hidden />
      <CustomCursor />
      <Navbar ready={ready} />

      <main>
        <Hero ready={ready} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </SmoothScroll>
  );
}
