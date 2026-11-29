"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  BookOpen, 
  FlaskConical, 
  Cpu, 
  HeartHandshake, 
  Target, 
  Compass, 
  CheckCircle2, 
  Building2, 
  Sparkles,
  Award,
  GraduationCap,
  Library,
  Layers,
  ArrowRight
} from "lucide-react";
import { SCHOOL_CONFIG } from "@/data/schoolData";
import SplitText from "@/components/motion/SplitText";

const ICONS_MAP: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
  FlaskConical: <FlaskConical className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
  Cpu: <Cpu className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
  HeartHandshake: <HeartHandshake className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
};

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden bg-slate-50 dark:bg-[#030509] transition-colors duration-500">
      {/* Decorative Blueprint Ambient Glows */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-sky-500/10 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 editorial-grid opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Editorial Tag */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start max-w-3xl mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-mono uppercase tracking-widest mb-4 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Section 02 • Editorial & Institutional Heritage</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white uppercase leading-tight pb-1">
            <SplitText>A Tradition of Honor.</SplitText>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400">
              <SplitText delay={0.2}>A Future of Possibility.</SplitText>
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed">
            M.E.S. Higher Secondary School Mannarkkad stands as a premier educational sanctuary nestled in the serene foothills of the Silent Valley ranges. Guided by the overarching humanist ideals of the Muslim Educational Society, our mission transcends textbooks to empower future-ready, ethically anchored young minds.
          </p>
        </motion.div>

        {/* Editorial Story & Verified Institutional Credentials Matrix (NO IMAGE PLACEHOLDER) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-24">
          {/* Left Column: Philosophy Narrative */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between gap-6 p-8 sm:p-10 rounded-3xl bg-white dark:bg-white/[0.02] border border-blue-900/10 dark:border-blue-500/20 shadow-xl dark:shadow-2xl relative overflow-hidden group hover:border-blue-500/40 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-blue-500/10 transition-colors" />

            <div className="space-y-6">
              <div className="relative pl-6 border-l-2 border-blue-500">
                <span className="text-xs uppercase font-mono font-bold tracking-widest text-blue-600 dark:text-blue-400 block mb-2">
                  Educational Philosophy
                </span>
                <blockquote className="text-xl sm:text-2xl font-serif italic text-slate-800 dark:text-slate-100 leading-snug">
                  &ldquo;{SCHOOL_CONFIG.about.heroQuote}&rdquo;
                </blockquote>
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                Operating under the government-aided framework of Kerala State&apos;s General Education system, MES HSS Mannarkkad serves thousands of students across secondary (Standards 8-10) and higher secondary (Plus One and Plus Two) tiers. Here, democratic access to premier science, commerce, and humanities curricula is paired with compassionate mentorship and state-sponsored digital modernization.
              </p>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100 dark:border-white/5">
              <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-500/10 flex items-start gap-3 hover:border-blue-400/40 transition-colors">
                <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Campus Domain</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">{SCHOOL_CONFIG.institution.campusArea}</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-500/10 flex items-start gap-3 hover:border-blue-400/40 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Official State Codes</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">School: {SCHOOL_CONFIG.institution.schoolCode} • HSE: {SCHOOL_CONFIG.institution.hseCode}</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Institutional Credentials & Academic Pillars Matrix (NO PHOTO PLACEHOLDER) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {/* Credential Card 1 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-blue-900/10 dark:border-blue-500/20 shadow-md hover:border-blue-500/50 hover:shadow-blue-500/10 transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">Academic Standard</div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Govt-Aided Excellence</h4>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Supervised by the General Education Department of Kerala, ensuring standard curriculum adherence, scholarship disbursement, and universal student welfare.
              </p>
            </div>

            {/* Credential Card 2 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-blue-900/10 dark:border-blue-500/20 shadow-md hover:border-blue-500/50 hover:shadow-blue-500/10 transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                  <Library className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">Learning Sanctuary</div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Central Reference Vault</h4>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Over 7,000 catalogued volumes across Malayalam, English, and Arabic, complemented by high-speed broadband journals and state-of-the-art reading spaces.
              </p>
            </div>

            {/* Credential Card 3 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-blue-900/10 dark:border-blue-500/20 shadow-md hover:border-blue-500/50 hover:shadow-blue-500/10 transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">Modern Infrastructure</div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Hi-Tech Smart Classrooms</h4>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Powered by KITE Kerala with digital projectors, dedicated science labs (Physics, Chemistry, Biology), and Little KITEs IT computing suites.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Vision & Mission Split Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-white/[0.02] border border-blue-900/10 dark:border-blue-500/20 shadow-md relative overflow-hidden group hover:border-blue-500/50 hover:shadow-xl transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-xs uppercase font-mono font-bold tracking-widest text-blue-600 dark:text-blue-400 block mb-2">
              Strategic Vision
            </span>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Our Vision
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-light">
              {SCHOOL_CONFIG.about.vision}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-white/[0.02] border border-blue-900/10 dark:border-blue-500/20 shadow-md relative overflow-hidden group hover:border-blue-500/50 hover:shadow-xl transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Compass className="w-6 h-6 text-sky-500 dark:text-sky-400" />
            </div>
            <span className="text-xs uppercase font-mono font-bold tracking-widest text-sky-600 dark:text-sky-400 block mb-2">
              Action Mandate
            </span>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Our Mission
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-light">
              {SCHOOL_CONFIG.about.mission}
            </p>
          </motion.div>
        </div>

        {/* Four Foundational Pillars */}
        <div className="mb-24">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Institutional Framework
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              The Four Pillars of Excellence
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SCHOOL_CONFIG.about.pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-blue-900/10 dark:border-blue-500/20 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 flex flex-col justify-between group shadow-sm"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center mb-4 group-hover:bg-blue-500/10 group-hover:scale-110 transition-all">
                    {ICONS_MAP[pillar.icon]}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Milestone Chronology / Verified Timeline */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="p-8 sm:p-12 rounded-3xl bg-[#030509] text-white relative overflow-hidden shadow-2xl border border-blue-500/20"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-400 block mb-1">
              Historical Milestones
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              The Journey of MES HSS Mannarkkad
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {SCHOOL_CONFIG.about.history.map((milestone) => (
              <div key={milestone.year} className="flex flex-col relative group">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl font-black text-blue-400 font-mono group-hover:text-sky-300 transition-colors">{milestone.year}</span>
                  <div className="h-[1px] flex-1 bg-blue-500/30 group-hover:bg-blue-400 transition-colors" />
                </div>
                <h4 className="text-base font-bold text-white mb-2">{milestone.title}</h4>
                <p className="text-xs text-slate-300/80 leading-relaxed">{milestone.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
