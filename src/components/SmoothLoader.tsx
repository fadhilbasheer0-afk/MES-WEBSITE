"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MESLogo from "@/components/MESLogo";

export default function SmoothLoader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Quick, smooth progressive ramp
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 200);
          return 100;
        }
        return prev + Math.floor(Math.random() * 25) + 15;
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030509] text-white select-none"
        >
          {/* Subtle background ambient blue glow */}
          <div className="absolute w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />

          {/* Center Logo with Pulse */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center relative z-10"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 p-2.5 rounded-3xl bg-white shadow-2xl shadow-blue-500/20 border border-blue-500/30 mb-4 flex items-center justify-center">
              <img
                src="/images/mes-logo.jpg"
                alt="MES Logo"
                className="w-full h-full object-contain"
              />
            </div>

            <span className="font-mono text-xs uppercase tracking-widest text-blue-400 font-bold mb-1">
              MES HSS MANNARKKAD
            </span>
            <span className="text-[11px] font-serif italic text-slate-400 mb-6">
              &ldquo;A Legacy of Learning. A Future of Possibilities.&rdquo;
            </span>

            {/* Progress Bar */}
            <div className="w-48 sm:w-60 h-[2.5px] bg-white/10 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 via-sky-400 to-blue-600 rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
            <div className="text-[10px] font-mono text-slate-400 mt-2">
              {Math.min(progress, 100)}%
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
