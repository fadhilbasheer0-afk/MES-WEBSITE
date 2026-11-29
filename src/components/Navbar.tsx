"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, ArrowUpRight, Phone, ShieldCheck } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { SCHOOL_CONFIG } from "@/data/schoolData";
import MESLogo from "@/components/MESLogo";
import MagneticButton from "@/components/motion/MagneticButton";

const NAV_LINKS = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Academics", href: "#academics" },
  { name: "Achievements", href: "#achievements" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress(totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0);
      setScrolled(currentScroll > 40);

      // Section spy
      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-50 bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-white/85 dark:bg-[#030509]/85 backdrop-blur-2xl border-b border-blue-900/10 dark:border-blue-500/20 shadow-sm dark:shadow-2xl"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Institution Branding with Official MES Vector Emblem */}
          <a
            href="#hero"
            className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl"
          >
            <MESLogo size="md" showInstitutionText={true} forceWhiteText={!scrolled && theme === "dark"} />
          </a>

          {/* Desktop Navigation Links */}
          <nav className={`hidden md:flex items-center gap-1 lg:gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md transition-colors duration-300 ${
            scrolled
              ? "bg-slate-100/70 dark:bg-white/[0.04] border-slate-200/80 dark:border-white/10"
              : theme === "dark"
              ? "bg-white/[0.06] border-white/15"
              : "bg-blue-50/70 border-blue-200/60"
          }`}>
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <MagneticButton key={link.name} as="div" strength={0.2}>
                  <a
                    href={link.href}
                    className={`relative px-4 py-1.5 rounded-full text-xs lg:text-sm font-medium tracking-wide transition-all duration-300 block ${
                      isActive
                        ? "text-blue-600 dark:text-blue-400 font-semibold"
                        : scrolled || theme === "light"
                        ? "text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-300"
                        : "text-slate-200 hover:text-white"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute inset-0 bg-blue-500/15 rounded-full -z-10 border border-blue-400/30"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </MagneticButton>
              );
            })}
          </nav>

          {/* Right Action: Theme Switcher & Call to Action */}
          <div className="flex items-center gap-2 sm:gap-3">
            <MagneticButton as="div" strength={0.3}>
              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                className="p-2.5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/30 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 transition-transform duration-300 hover:rotate-45 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 transition-transform duration-300 hover:-rotate-12 text-slate-700" />
                )}
              </button>
            </MagneticButton>

            <MagneticButton as="div" strength={0.25}>
              <a
                href="#contact"
                className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 hover:from-blue-500 hover:to-sky-400 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 active:scale-95"
              >
                <span>Admissions</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </a>
            </MagneticButton>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2.5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:text-blue-500 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 pt-24 px-6 pb-8 bg-white/95 dark:bg-[#030509]/95 backdrop-blur-2xl flex flex-col justify-between md:hidden border-b border-slate-200 dark:border-white/10"
          >
            <div className="flex flex-col gap-2 mt-4">
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
                Navigation
              </span>
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 + 0.1 }}
                  className="py-3 text-2xl font-black tracking-tight text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 flex items-center justify-between border-b border-slate-100 dark:border-white/5"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </motion.a>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col gap-3">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                School Code: {SCHOOL_CONFIG.institution.schoolCode} • HSE Code: {SCHOOL_CONFIG.institution.hseCode}
              </div>
              <a
                href={`tel:${SCHOOL_CONFIG.institution.contact.phoneHs}`}
                className="w-full py-3.5 px-4 rounded-2xl text-center font-bold text-sm flex items-center justify-center gap-2 bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
              >
                <Phone className="w-4 h-4" />
                Call School Office ({SCHOOL_CONFIG.institution.contact.phoneHs})
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
