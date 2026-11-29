"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  GraduationCap, 
  Microscope, 
  Code, 
  TrendingUp, 
  Scale, 
  CheckCircle, 
  Sparkles, 
  Laptop, 
  Layers, 
  BookMarked,
  ArrowRight
} from "lucide-react";
import { SCHOOL_CONFIG } from "@/data/schoolData";
import SplitText from "@/components/motion/SplitText";
import MagneticButton from "@/components/motion/MagneticButton";

const STREAM_ICONS: Record<string, React.ReactNode> = {
  Microscope: <Microscope className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
  Code: <Code className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
  TrendingUp: <TrendingUp className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
  Scale: <Scale className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
};

export default function Academics() {
  const [activeStreamId, setActiveStreamId] = useState<string>(SCHOOL_CONFIG.academics.streams[0].id);

  const activeStream = SCHOOL_CONFIG.academics.streams.find(s => s.id === activeStreamId) || SCHOOL_CONFIG.academics.streams[0];

  return (
    <section id="academics" className="py-24 sm:py-32 relative overflow-hidden bg-white dark:bg-[#030509] transition-colors duration-500">
      {/* Blueprint Ambient Lighting */}
      <div className="absolute top-1/3 -right-48 w-96 h-96 bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-sky-500/10 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start max-w-3xl mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-mono uppercase tracking-widest mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Section 03 • Academic Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white uppercase leading-[1.02]">
            <SplitText>Uncompromising Rigor.</SplitText>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 block leading-tight pb-1">
              <SplitText delay={0.2}>Transformative Pathways.</SplitText>
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed">
            {SCHOOL_CONFIG.academics.overview}
          </p>
        </motion.div>

        {/* Academic Tiers: High School vs Higher Secondary Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {SCHOOL_CONFIG.academics.sections.map((sec, idx) => (
            <motion.div
              key={sec.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-white/[0.02] border border-blue-900/10 dark:border-blue-500/20 shadow-md relative overflow-hidden group hover:border-blue-500/40 hover:shadow-xl transition-all duration-300"
            >
              <div className="inline-block px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 mb-4">
                {sec.tag}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                {sec.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-normal">
                {sec.description}
              </p>

              <div className="space-y-2.5 pt-4 border-t border-slate-200 dark:border-white/10">
                {sec.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                    <CheckCircle className="w-4 h-4 text-blue-500 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Higher Secondary Specialized Streams Showcase */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 block mb-1">
                Higher Secondary Curriculum (HSE Code: {SCHOOL_CONFIG.institution.hseCode})
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Available Plus One & Plus Two Streams
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm font-mono">
              Admissions strictly administered via Kerala Higher Secondary Centralized Allotment Process (HSCAP).
            </p>
          </div>

          {/* Stream Selector Cards Grid - Ergonomic Vertical Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {SCHOOL_CONFIG.academics.streams.map((stream) => {
              const isSelected = activeStreamId === stream.id;
              return (
                <button
                  key={stream.id}
                  onClick={() => setActiveStreamId(stream.id)}
                  className={`p-5 rounded-2xl transition-all duration-300 flex flex-col justify-between gap-4 text-left border ${
                    isSelected
                      ? "bg-blue-600 text-white border-blue-500 shadow-xl shadow-blue-600/30 scale-[1.01]"
                      : "bg-slate-50 dark:bg-white/[0.03] text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-white/10 hover:border-blue-400/30"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className={`p-2.5 rounded-xl ${isSelected ? "bg-white/20 text-white" : "bg-white dark:bg-white/5 text-blue-500 shadow-sm"}`}>
                      {STREAM_ICONS[stream.icon]}
                    </span>
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${isSelected ? "bg-white/20 text-white" : "bg-slate-200/80 dark:bg-white/10 text-slate-500 dark:text-slate-400"}`}>
                      {stream.badge}
                    </span>
                  </div>

                  <div>
                    <span className="font-extrabold text-base leading-snug block">
                      {stream.name}
                    </span>
                    <span className={`text-[11px] font-mono block mt-1 ${isSelected ? "text-blue-100" : "text-slate-500 dark:text-slate-400"}`}>
                      Stream Code: {stream.code}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stream Deep-Dive Display Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStream.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 sm:p-12 rounded-3xl bg-slate-50 dark:bg-[#060c18] border border-blue-900/10 dark:border-blue-500/20 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left Stream Details */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="p-3 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                        {STREAM_ICONS[activeStream.icon]}
                      </span>
                      <div>
                        <div className="text-xs uppercase font-mono font-bold text-slate-500 dark:text-slate-400 tracking-wider">
                          DGE Stream Code: {activeStream.code}
                        </div>
                        <h4 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                          {activeStream.name}
                        </h4>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mt-4 font-normal">
                      {activeStream.description}
                    </p>

                    <div className="mt-8">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white block mb-3 font-mono">
                        Prescribed Core Subject Combination
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {activeStream.coreSubjects.map((sub, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-slate-200 shadow-sm"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 flex items-center justify-between">
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                      Curriculum prescribed by SCERT & NCERT.
                    </span>
                    <MagneticButton as="div" strength={0.25}>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 hover:text-blue-500 group"
                      >
                        <span>Inquire for Admission</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </MagneticButton>
                  </div>
                </div>

                {/* Right Career Pathway Highlights */}
                <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white dark:bg-white/[0.02] border border-blue-900/10 dark:border-blue-500/20 flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="w-4 h-4 text-sky-500" />
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white font-mono">
                        Higher Education & Career Trajectory
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                      Graduates from this stream at MES HSS Mannarkkad successfully advance to competitive national universities, professional institutions, and civil vocations.
                    </p>

                    <div className="space-y-3">
                      {activeStream.careerProspects.map((career, cIdx) => (
                        <div
                          key={cIdx}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                          <span>{career}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-[11px] text-blue-700 dark:text-blue-300">
                    Includes dedicated guidance for NEET, JEE, KEAM, CA Foundation & CUET entrance tests.
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Co-Curricular & Special Pedagogical Wings */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="p-8 sm:p-12 rounded-3xl bg-[#030509] text-white relative overflow-hidden shadow-2xl border border-blue-500/20"
        >
          <div className="max-w-xl mb-8">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-400 block mb-1">
              Kerala IT & Educational Technology Wing
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Little KITES & Digital Cyber Labs
            </h3>
            <p className="text-xs sm:text-sm text-slate-300/80 mt-2 leading-relaxed">
              Equipped under the flagship initiative of Kerala Infrastructure and Technology for Education (KITE), MES HSS Mannarkkad operates an active Little KITES club providing hands-on training in computational logic, free and open-source software, 2D/3D graphics, programming, and electronics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-400/30 transition-colors">
              <Laptop className="w-6 h-6 text-blue-400 mb-2" />
              <div className="text-sm font-bold text-white">FOSS Computer Labs</div>
              <div className="text-xs text-slate-400 mt-1">Linux-powered workstations with high-speed optical broadband.</div>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-400/30 transition-colors">
              <Layers className="w-6 h-6 text-sky-400 mb-2" />
              <div className="text-sm font-bold text-white">Smart Hi-Tech Classrooms</div>
              <div className="text-xs text-slate-400 mt-1">Interactive projectors and multimedia pedagogical aids in all divisions.</div>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-400/30 transition-colors">
              <BookMarked className="w-6 h-6 text-blue-400 mb-2" />
              <div className="text-sm font-bold text-white">Student Mentorship Cell</div>
              <div className="text-xs text-slate-400 mt-1">Remedial learning support, career counselling, and mental wellbeing care.</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
