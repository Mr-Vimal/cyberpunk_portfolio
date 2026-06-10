"use client";
import { useState } from "react";
import BiosScreen from "@/components/BiosScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [booted, setBooted] = useState(false);

  return (
    <>
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* BIOS boot screen */}
      <BiosScreen onDone={() => setBooted(true)} />

      {/* Main site — fades in after boot */}
      <div
        style={{
          opacity: booted ? 1 : 0,
          transition: "opacity 0.8s ease",
          pointerEvents: booted ? "auto" : "none",
        }}
      >
        <Navbar />
        <main>
          <Hero />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
