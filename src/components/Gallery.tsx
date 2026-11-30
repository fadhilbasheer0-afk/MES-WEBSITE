"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Camera, 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Pause, 
  Play
} from "lucide-react";
import SplitText from "@/components/motion/SplitText";

const ROW_ONE_PHOTOS = [
  { id: "p1", url: "/images/mes-heritage-dome.jpg", alt: "MES HSS Mannarkkad Heritage Domed Block" },
  { id: "p2", url: "/images/mes-academic-curved.jpg", alt: "MES HSS Mannarkkad Curved Academic Wing" },
  { id: "p3", url: "/images/kalolsavam-duffmutt.jpg", alt: "MES HSS State Kalolsavam 1st Prize Duff Mutt Champions" },
  { id: "p4", url: "/images/mes-courtyard-quadrangle.jpg", alt: "MES Inner Courtyard Quadrangle & Pine Garden" },
  { id: "p5", url: "/images/mes-campus-paved.jpg", alt: "MES HSS Campus Forecourt" },
  { id: "p6", url: "/images/mes-campus-1.jpg", alt: "MES Campus Architecture & Ground" },
];

const ROW_TWO_PHOTOS = [
  { id: "p7", url: "/images/mes-campus-paved.jpg", alt: "MES HSS Campus Forecourt" },
  { id: "p8", url: "/images/mes-courtyard-quadrangle.jpg", alt: "MES Inner Courtyard Quadrangle & Pine Garden" },
  { id: "p9", url: "/images/mes-academic-curved.jpg", alt: "MES HSS Mannarkkad Curved Academic Wing" },
  { id: "p10", url: "/images/mes-campus-2.jpg", alt: "MES Campus Learning Spaces" },
  { id: "p11", url: "/images/mes-heritage-dome.jpg", alt: "MES HSS Mannarkkad Heritage Domed Block" },
  { id: "p12", url: "/images/kalolsavam-duffmutt.jpg", alt: "MES HSS State Kalolsavam 1st Prize Duff Mutt Champions" },
];

const ALL_PHOTOS = [
  "/images/mes-heritage-dome.jpg",
  "/images/mes-academic-curved.jpg",
  "/images/mes-courtyard-quadrangle.jpg",
  "/images/mes-campus-paved.jpg",
  "/images/kalolsavam-duffmutt.jpg",
  "/images/mes-campus-1.jpg",
  "/images/mes-campus-2.jpg",
];

export default function Gallery() {
  const [isPaused, setIsPaused] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  // Keyboard controls for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhotoIndex === null) return;
      if (e.key === "Escape") setSelectedPhotoIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedPhotoIndex((prev) => (prev !== null ? (prev + 1) % ALL_PHOTOS.length : 0));
      }
      if (e.key === "ArrowLeft") {
        setSelectedPhotoIndex((prev) => (prev !== null ? (prev - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length : 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhotoIndex]);

  const togglePause = () => {
    setIsPaused((prev) => !prev);
  };

  const openLightbox = (url: string) => {
    const idx = ALL_PHOTOS.indexOf(url);
    setSelectedPhotoIndex(idx !== -1 ? idx : 0);
  };

  return (
    <section id="gallery" className="py-24 sm:py-32 relative overflow-hidden bg-white dark:bg-[#030509] transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-mono uppercase tracking-widest mb-4">
              <Camera className="w-3.5 h-3.5" />
              <span>Section 05 • Visual Moments</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white uppercase leading-tight pb-2">
              <SplitText>Genuine Visuals.</SplitText>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 block leading-tight pb-1">
                <SplitText delay={0.2}>Endless Motion Stream.</SplitText>
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-light leading-relaxed">
              Authentic school photographs captured across institutional milestones, state championships, and campus life at MES HSS Mannarkkad.
            </p>
          </div>

          {/* Interactive Marquee Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={togglePause}
              className="px-4 py-2.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2 transition-colors shadow-sm"
              aria-label={isPaused ? "Resume endless gallery motion" : "Pause endless gallery motion"}
            >
              {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5 fill-current" />}
              <span>{isPaused ? "Resume Motion" : "Pause Motion"}</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* TWO SECTIONS ENDLESS MARQUEE (NO TEXT ON PHOTOS) */}
      <div 
        className="w-full space-y-6 sm:space-y-8 overflow-hidden select-none cursor-pointer"
        onClick={() => setIsPaused((prev) => !prev)}
        title="Click anywhere to pause or resume motion"
      >
        {/* SECTION 1: Endless Loop Moving Left */}
        <div className="relative w-full overflow-hidden flex items-center">
          <div className={`animate-marquee-left flex gap-6 sm:gap-8 ${isPaused ? "marquee-paused" : ""}`}>
            {/* Set 1 */}
            {ROW_ONE_PHOTOS.map((photo, i) => (
              <div
                key={`row1-${i}`}
                onClick={(e) => {
                  e.stopPropagation();
                  openLightbox(photo.url);
                }}
                className="relative shrink-0 w-[280px] sm:w-[400px] lg:w-[480px] aspect-[16/10] rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 dark:border-white/10 shadow-lg group hover:scale-[1.02] transition-transform duration-300"
              >
                <img
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
            {/* Seamless duplicate for infinite loop */}
            {ROW_ONE_PHOTOS.map((photo, i) => (
              <div
                key={`row1-dup-${i}`}
                onClick={(e) => {
                  e.stopPropagation();
                  openLightbox(photo.url);
                }}
                className="relative shrink-0 w-[280px] sm:w-[400px] lg:w-[480px] aspect-[16/10] rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 dark:border-white/10 shadow-lg group hover:scale-[1.02] transition-transform duration-300"
              >
                <img
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: Endless Loop Moving Right */}
        <div className="relative w-full overflow-hidden flex items-center">
          <div className={`animate-marquee-right flex gap-6 sm:gap-8 ${isPaused ? "marquee-paused" : ""}`}>
            {/* Set 1 */}
            {ROW_TWO_PHOTOS.map((photo, i) => (
              <div
                key={`row2-${i}`}
                onClick={(e) => {
                  e.stopPropagation();
                  openLightbox(photo.url);
                }}
                className="relative shrink-0 w-[280px] sm:w-[400px] lg:w-[480px] aspect-[16/10] rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 dark:border-white/10 shadow-lg group hover:scale-[1.02] transition-transform duration-300"
              >
                <img
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
            {/* Seamless duplicate for infinite loop */}
            {ROW_TWO_PHOTOS.map((photo, i) => (
              <div
                key={`row2-dup-${i}`}
                onClick={(e) => {
                  e.stopPropagation();
                  openLightbox(photo.url);
                }}
                className="relative shrink-0 w-[280px] sm:w-[400px] lg:w-[480px] aspect-[16/10] rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 dark:border-white/10 shadow-lg group hover:scale-[1.02] transition-transform duration-300"
              >
                <img
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Full-Screen Photo Lightbox (No Text, Just the Photo) */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhotoIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Top Bar with Counter and Close Button */}
            <div className="flex items-center justify-between z-10 max-w-7xl mx-auto w-full">
              <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-mono font-semibold text-white">
                {selectedPhotoIndex + 1} / {ALL_PHOTOS.length}
              </span>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPhotoIndex(null);
                }}
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Close full-screen image"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Central High-Resolution Viewport */}
            <div 
              className="relative flex-1 flex items-center justify-center my-4 overflow-hidden max-w-6xl mx-auto w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => {
                  setSelectedPhotoIndex((selectedPhotoIndex - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length);
                }}
                className="absolute left-2 sm:left-4 z-20 p-3.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/15 transition-colors shadow-2xl"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.img
                key={ALL_PHOTOS[selectedPhotoIndex]}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                src={ALL_PHOTOS[selectedPhotoIndex]}
                alt="MES HSS Mannarkkad Photograph"
                className="max-h-[82vh] max-w-full rounded-2xl object-contain shadow-2xl"
              />

              <button
                onClick={() => {
                  setSelectedPhotoIndex((selectedPhotoIndex + 1) % ALL_PHOTOS.length);
                }}
                className="absolute right-2 sm:right-4 z-20 p-3.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/15 transition-colors shadow-2xl"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Minimal Footer Notice */}
            <div className="max-w-md mx-auto text-center z-10 text-slate-400 text-xs font-mono">
              Press ESC or tap background to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
