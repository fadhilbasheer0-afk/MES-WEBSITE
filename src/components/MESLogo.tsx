"use client";

import React, { useState } from "react";
import Image from "next/image";

interface MESLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showInstitutionText?: boolean;
  forceWhiteText?: boolean;
}

export default function MESLogo({
  className = "",
  size = "md",
  showInstitutionText = true,
  forceWhiteText = false,
}: MESLogoProps) {
  const sizeMap = {
    sm: "w-8 h-8",
    md: "w-11 h-11",
    lg: "w-16 h-16",
    xl: "w-24 h-24 sm:w-28 sm:h-28",
  };

  const imagePx = {
    sm: 32,
    md: 44,
    lg: 64,
    xl: 112,
  }[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Authentic Official School Emblem Provided Directly by the Institution */}
      <div
        className={`relative shrink-0 ${sizeMap[size]} rounded-2xl bg-white p-1.5 shadow-md border border-slate-200/80 dark:border-white/15 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105`}
        title="Official Emblem of MES HSS Mannarkkad (ESTD. 1964 - Rabbi Zidni Ilma)"
      >
        <img
          src="/images/mes-logo.jpg"
          alt="MES HSS Mannarkkad Official Emblem"
          className="w-full h-full object-contain filter contrast-125"
          width={imagePx}
          height={imagePx}
        />
      </div>

      {/* Institutional Branding Typography */}
      {showInstitutionText && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-black text-sm sm:text-base tracking-tight uppercase ${
                forceWhiteText ? "text-white" : "text-slate-900 dark:text-white"
              }`}
            >
              MES HSS
            </span>
            <span className="text-[10px] font-bold tracking-widest uppercase px-1.5 py-0.5 rounded-full bg-blue-500/10 dark:bg-blue-400/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-mono">
              MANNARKKAD
            </span>
          </div>
          <span
            className={`text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase mt-1 font-mono truncate max-w-[140px] sm:max-w-none ${
              forceWhiteText ? "text-slate-300" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            Govt. Aided • Code 21104
          </span>
        </div>
      )}
    </div>
  );
}
