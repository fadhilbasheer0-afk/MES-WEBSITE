"use client";

import React, { useState } from "react";
import { Camera, Info, Check, Copy } from "lucide-react";

interface PhotoPlaceholderProps {
  title: string;
  category: string;
  aspectRatio?: "landscape" | "portrait" | "wide" | "hero";
  slotId: string;
  recommendedResolution?: string;
  className?: string;
  caption?: string;
}

export default function PhotoPlaceholder({
  title,
  category,
  aspectRatio = "landscape",
  slotId,
  recommendedResolution = "1920 × 1080 px (16:9)",
  className = "",
  caption,
}: PhotoPlaceholderProps) {
  const [copied, setCopied] = useState(false);
  const [showHelper, setShowHelper] = useState(false);

  const copyConfigKey = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(
      `// In src/data/schoolData.ts -> slot: "${slotId}"\nimageUrl: "/images/${slotId}.jpg",\nisGenuine: true`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      className={`relative w-full min-h-[300px] sm:min-h-[340px] rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-[#0a0f1d] to-[#040711] border border-slate-700/50 dark:border-white/10 shadow-xl group flex flex-col justify-between p-5 sm:p-6 select-none ${className}`}
    >
      {/* Precision Blueprint Grid & Crosshair Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

      {/* Crosshair Corner Marks */}
      <div className="absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-emerald-500/60 pointer-events-none" />
      <div className="absolute top-3 right-3 w-2.5 h-2.5 border-t border-r border-emerald-500/60 pointer-events-none" />
      <div className="absolute bottom-3 left-3 w-2.5 h-2.5 border-b border-l border-emerald-500/60 pointer-events-none" />
      <div className="absolute bottom-3 right-3 w-2.5 h-2.5 border-b border-r border-emerald-500/60 pointer-events-none" />

      {/* Top Meta Bar */}
      <div className="relative z-10 flex items-center justify-between w-full gap-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono uppercase tracking-wider truncate max-w-[70%]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span className="truncate">{category}</span>
          <span className="text-white/20 shrink-0">•</span>
          <span className="shrink-0">#{slotId}</span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowHelper(!showHelper);
          }}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-emerald-400 transition-colors text-[10px] font-mono flex items-center gap-1 shrink-0 backdrop-blur-md"
          title="Click to view file replacement instructions"
        >
          <Info className="w-3 h-3" />
          <span>Upload Slot</span>
        </button>
      </div>

      {/* Center Architectural Aperture Graphic */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto py-3 px-2">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-slate-800/80 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-2.5 shadow-lg shadow-emerald-500/10 group-hover:scale-105 transition-transform duration-300">
          <Camera className="w-6 h-6 stroke-[1.5]" />
        </div>

        <div className="inline-block px-2.5 py-0.5 rounded-full bg-black/60 border border-amber-500/30 text-amber-300 text-[9px] font-mono font-bold uppercase tracking-wider mb-1.5">
          Authentic Photograph Slot
        </div>

        <h4 className="text-base sm:text-lg font-bold text-white tracking-tight drop-shadow-md max-w-sm leading-snug">
          {title}
        </h4>

        {caption && (
          <p className="text-[11px] text-slate-300/80 mt-1.5 max-w-sm line-clamp-2 italic leading-relaxed">
            &ldquo;{caption}&rdquo;
          </p>
        )}
      </div>

      {/* Bottom Coordinates & Replacement Guidance */}
      <div className="relative z-10 flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-white/10 pt-2.5">
        <span className="truncate">LOC: 10.9892° N, 76.4586° E</span>
        <span className="text-emerald-400 font-semibold shrink-0 ml-2">Zero Stock Asset Policy</span>
      </div>

      {/* Slide-Up Helper Tray */}
      {showHelper && (
        <div className="absolute inset-x-3 bottom-3 z-20 p-4 rounded-2xl bg-[#0e1726]/95 border border-emerald-500/40 backdrop-blur-xl shadow-2xl text-left animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Asset Replacement Guide:
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowHelper(false);
              }}
              className="text-xs text-slate-400 hover:text-white"
            >
              ✕
            </button>
          </div>
          <p className="text-[10px] text-slate-300 leading-relaxed mb-2.5">
            Place your real photo in <code>/public/images/{slotId}.jpg</code> and update slot <code>&quot;{slotId}&quot;</code> in <code>src/data/schoolData.ts</code>.
          </p>
          <button
            onClick={copyConfigKey}
            className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-[10px] font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied Snippet to Clipboard!" : "Copy Configuration Snippet"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
