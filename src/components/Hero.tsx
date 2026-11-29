"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin, Sparkles, Building, Layers, CheckCircle } from "lucide-react";
import { SCHOOL_CONFIG } from "@/data/schoolData";
import SplitText from "@/components/motion/SplitText";
import MagneticButton from "@/components/motion/MagneticButton";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax layers
  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative isolate min-h-screen w-full flex flex-col justify-between overflow-hidden text-slate-900 dark:text-white pt-28 sm:pt-32 pb-12 bg-gradient-to-b from-blue-50/70 via-white to-blue-50/40 dark:from-[#030509] dark:via-[#030509] dark:to-[#030509] transition-colors duration-500"
    >
      {/* Background Architectural Canvas with Parallax */}
      <motion.div
        style={{ y: yBackground, scale: scaleImage }}
        className="absolute inset-0 w-full h-[120%] -top-[10%] z-0"
      >
        {/* Subtle Architectural Blueprint Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.08] dark:opacity-[0.14] pointer-events-none" />

        {/* Ambient Royal Blue Lighting Cones */}
        <div className="absolute -top-32 left-1/3 w-[800px] h-[500px] bg-blue-500/10 dark:bg-blue-600/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[600px] h-[400px] bg-sky-400/10 dark:bg-sky-500/10 rounded-full blur-[160px] pointer-events-none" />

        {/* Multi-tier Editorial Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-white/60 dark:from-[#030509] dark:via-[#030509]/80 dark:to-[#030509]/45" />
      </motion.div>

      {/* Top Banner Tag: Official Affiliation & Geographical Heritage */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/80 dark:bg-white/[0.05] backdrop-blur-xl border border-blue-500/20 text-xs font-medium text-blue-700 dark:text-blue-300 shadow-sm dark:shadow-2xl"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="tracking-widest uppercase font-mono font-bold text-[11px] text-blue-600 dark:text-blue-400">
            Govt.-Aided • Est. {SCHOOL_CONFIG.institution.establishedYear}
          </span>
          <span className="text-slate-300 dark:text-white/20">•</span>
          <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 text-xs">
            <MapPin className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
            {SCHOOL_CONFIG.institution.location.town}, {SCHOOL_CONFIG.institution.location.district}
          </span>
          <span className="hidden sm:inline text-slate-300 dark:text-white/20">•</span>
          <span className="hidden sm:inline text-slate-500 dark:text-slate-400 font-mono text-[11px]">
            U-DISE: {SCHOOL_CONFIG.institution.udiseCode}
          </span>
        </motion.div>
      </div>

      {/* Central Hero Composition */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 my-auto py-10 sm:py-14">
        <motion.div
          style={{ y: yContent, opacity: opacityText }}
          className="flex flex-col items-start max-w-5xl"
        >
          {/* Malayalam Sacred Title & Arabic Quranic Motto Line */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-4"
          >
            <span className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider text-sm sm:text-base">
              {SCHOOL_CONFIG.institution.malayalamName}
            </span>
            <span className="text-slate-300 dark:text-white/20">•</span>
            <span className="text-blue-700 dark:text-sky-300 font-serif italic text-sm sm:text-base tracking-wide bg-blue-500/10 px-3 py-0.5 rounded-full border border-blue-500/25">
              &ldquo;{SCHOOL_CONFIG.institution.motto}&rdquo;
            </span>
          </motion.div>

          {/* School Name with Authentic MES Logo on the Right Side under the Arabic Tagline */}
          <div className="flex flex-col md:flex-row md:items-center gap-6 lg:gap-10 w-full justify-between">
            {/* School Name Typography with SplitText Reveal */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-slate-900 dark:text-white uppercase leading-[0.92] drop-shadow-sm dark:drop-shadow-2xl">
              <span className="block">
                <SplitText delay={0.15}>MES HSS</SplitText>
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 dark:from-white dark:via-sky-100 dark:to-blue-400 block">
                <SplitText delay={0.25}>MANNARKKAD</SplitText>
              </span>
            </h1>

            {/* Authentic MES Logo Placed on the Right Side under Arabic Tagline */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, x: 20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="shrink-0 p-4 sm:p-5 rounded-3xl bg-white/80 dark:bg-white/[0.04] border border-blue-500/20 dark:border-blue-500/30 backdrop-blur-2xl shadow-xl dark:shadow-2xl flex items-center gap-4 group hover:border-blue-500/60 transition-all duration-300"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 p-2 rounded-2xl bg-white shadow-md flex items-center justify-center group-hover:scale-105 transition-transform duration-300 border border-slate-100 dark:border-none">
                <img
                  src="/images/mes-logo.jpg"
                  alt="MES HSS Mannarkkad Official Crest"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
                  Official Emblem
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white tracking-tight mt-0.5">
                  The Muslim Educational Society
                </span>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1">
                  ESTD. 1964 • CALICUT
                </span>
                <span className="text-[10px] font-mono text-blue-600 dark:text-blue-300/80 mt-0.5">
                  Code: 21104 | HSE: 9055
                </span>
              </div>
            </motion.div>
          </div>

          {/* Cinematic Tagline & Subtext */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 sm:mt-8 flex flex-col gap-3"
          >
            <p className="text-xl sm:text-2xl md:text-3xl font-light tracking-tight text-blue-700 dark:text-blue-300 max-w-2xl leading-snug">
              &ldquo;{SCHOOL_CONFIG.institution.tagline}&rdquo;
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300/80 max-w-2xl font-normal leading-relaxed">
              {SCHOOL_CONFIG.institution.subTagline}
            </p>
          </motion.div>

          {/* Magnetic Interactive CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton as="div" strength={0.3}>
              <a
                href="#about"
                className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 block"
              >
                Explore Heritage & Campus
              </a>
            </MagneticButton>

            <MagneticButton as="div" strength={0.2}>
              <a
                href="#academics"
                className="px-7 py-4 rounded-full bg-blue-50 hover:bg-blue-100 dark:bg-white/[0.08] dark:hover:bg-white/[0.14] text-blue-900 dark:text-white font-semibold text-xs uppercase tracking-widest backdrop-blur-xl border border-blue-200 dark:border-blue-500/30 transition-all duration-300 block"
              >
                Higher Secondary Streams
              </a>
            </MagneticButton>

            <div className="flex items-center gap-3 pl-2 sm:border-l border-slate-200 dark:border-white/15 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">General School</span>
                <span className="font-bold text-slate-900 dark:text-white text-sm">Code: {SCHOOL_CONFIG.institution.schoolCode}</span>
              </div>
              <div className="flex flex-col pl-3 border-l border-slate-200 dark:border-white/15">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Higher Secondary</span>
                <span className="font-bold text-slate-900 dark:text-white text-sm">HSE: {SCHOOL_CONFIG.institution.hseCode}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Ribbon: 6 Verified Institutional Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 pt-6 border-t border-slate-200 dark:border-white/10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-4 items-center">
          {SCHOOL_CONFIG.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.05 + idx * 0.05 }}
              className="flex flex-col group hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white flex items-baseline">
                <span>{stat.value.toLocaleString()}</span>
                <span className="text-blue-600 dark:text-blue-400 font-bold text-lg sm:text-xl ml-0.5">{stat.suffix}</span>
              </div>
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-0.5">{stat.label}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">{stat.subtext}</div>
            </motion.div>
          ))}
        </div>

        {/* Scroll Cue Indicator */}
        <div className="flex justify-center mt-8">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="flex flex-col items-center gap-2 group text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <span className="text-[10px] uppercase tracking-widest font-mono font-bold group-hover:text-blue-600 dark:group-hover:text-blue-400">
              Scroll to Explore
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="p-1.5 rounded-full border border-slate-300 dark:border-white/20 group-hover:border-blue-400/50 bg-white dark:bg-white/5 shadow-sm"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.div>
          </a>
        </div>
      </div>
    </section>
  );
}
