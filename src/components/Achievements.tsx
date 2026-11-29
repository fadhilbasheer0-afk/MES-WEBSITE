"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Trophy, 
  Calendar, 
  Award,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { SCHOOL_CONFIG } from "@/data/schoolData";
import SplitText from "@/components/motion/SplitText";

const CATEGORIES = ["All", "Arts & Culture", "Science & IT", "Academics", "Civic & Community", "Sports"] as const;

export default function Achievements() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredAchievements = selectedCategory === "All"
    ? SCHOOL_CONFIG.achievements
    : SCHOOL_CONFIG.achievements.filter((item) => item.category === selectedCategory);

  return (
    <section id="achievements" className="py-24 sm:py-32 relative overflow-hidden bg-slate-50 dark:bg-[#030509] transition-colors duration-500">
      {/* Blueprint Ambient Lighting */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -right-48 w-96 h-96 bg-sky-500/10 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start max-w-3xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-mono uppercase tracking-widest mb-4">
            <Trophy className="w-3.5 h-3.5" />
            <span>Section 04 • Verified Institutional Laurels</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white uppercase leading-tight pb-2">
            <SplitText>A Record of Distinction.</SplitText>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 block leading-tight pb-1">
              <SplitText delay={0.2}>State & Regional Honors.</SplitText>
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed">
            A comprehensive record of authentic achievements, state-level festival championships, academic distinctions, and community service milestones attained by the students and faculty of MES HSS Mannarkkad.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-200 whitespace-nowrap ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                  : "bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Text-Only Achievement Grid (No Photos, No Square Stat Boxes) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence>
            {filteredAchievements.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className={`p-8 sm:p-9 rounded-3xl bg-white dark:bg-[#060c18] border transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1 ${
                  item.highlight
                    ? "border-blue-500/50 dark:border-blue-500/40 ring-1 ring-blue-500/30"
                    : "border-blue-900/10 dark:border-blue-500/15 hover:border-blue-400/30"
                }`}
              >
                <div>
                  {/* Category Pill & Year */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                      {item.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-blue-500" />
                      {item.year}
                    </span>
                  </div>

                  {/* Title of What Achieved */}
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                    {item.title}
                  </h3>

                  {/* Subtitle / Level */}
                  <p className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 mb-4 font-mono">
                    {item.subtitle}
                  </p>

                  {/* Narrative of What Achieved */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                {/* Source / Record Verification Footer */}
                <div className="mt-8 pt-5 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-mono min-w-0 max-w-[70%]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    <span className="truncate">{item.sourceVerification}</span>
                  </div>

                  {item.metric && (
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-white/5 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-white/10 shrink-0">
                      {item.metric}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
