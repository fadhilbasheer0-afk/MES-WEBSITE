import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Academics from "@/components/Academics";
import Achievements from "@/components/Achievements";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import CustomCursor from "@/components/motion/CustomCursor";
import SmoothLoader from "@/components/SmoothLoader";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#ffffff] dark:bg-[#030509] text-slate-900 dark:text-slate-100 transition-colors duration-500 relative selection:bg-blue-600 selection:text-white">
      {/* Smooth Apple-inspired Preloader */}
      <SmoothLoader />

      {/* Precision Magnetic Cursor */}
      <CustomCursor />

      {/* Cinematic Navigation */}
      <Navbar />

      {/* SECTION 01 — HOME / HERO */}
      <Hero />

      {/* SECTION 02 — ABOUT */}
      <About />

      {/* SECTION 03 — ACADEMICS */}
      <Academics />

      {/* SECTION 04 — ACHIEVEMENTS */}
      <Achievements />

      {/* SECTION 05 — GALLERY */}
      <Gallery />

      {/* SECTION 06 — CONTACT */}
      <Contact />
    </main>
  );
}
