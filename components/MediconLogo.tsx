"use client";

import Image from "next/image";
import { useState } from "react";

interface MediconLogoProps {
  className?: string;
  showSubtitle?: boolean;
}

export function MediconLogo({ className = "", showSubtitle = true }: MediconLogoProps) {
  const [useSvgFallback, setUseSvgFallback] = useState(false);

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {!useSvgFallback ? (
        <div className="relative h-10 w-36">
          <Image
            src="/medicon_logo.png"
            alt="Medicon Group Logo"
            fill
            className="object-contain object-left"
            priority
            onError={() => setUseSvgFallback(true)}
          />
        </div>
      ) : (
        <div className="flex items-center gap-2.5">
          {/* Pristine Vector Origami Logo Mark */}
          <svg
            className="w-9 h-9 flex-shrink-0"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Top Cyan Facet */}
            <path
              d="M20 4L34 16L20 22L6 16L20 4Z"
              fill="url(#topGrad)"
            />
            {/* Left Ocean Blue Facet */}
            <path
              d="M6 16L20 22V36L6 26V16Z"
              fill="url(#leftGrad)"
            />
            {/* Right Deep Navy Facet */}
            <path
              d="M34 16L20 22V36L34 26V16Z"
              fill="url(#rightGrad)"
            />
            {/* Inner Origami Fold Accent */}
            <path
              d="M20 12L28 18L20 24L12 18L20 12Z"
              fill="white"
              fillOpacity="0.25"
            />
            <defs>
              <linearGradient id="topGrad" x1="6" y1="4" x2="34" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00c2cb" />
                <stop offset="1" stopColor="#0284c7" />
              </linearGradient>
              <linearGradient id="leftGrad" x1="6" y1="16" x2="20" y2="36" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0284c7" />
                <stop offset="1" stopColor="#0f4c81" />
              </linearGradient>
              <linearGradient id="rightGrad" x1="20" y1="22" x2="34" y2="36" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0f4c81" />
                <stop offset="1" stopColor="#0a192f" />
              </linearGradient>
            </defs>
          </svg>

          <div className="flex flex-col">
            <span className="text-[19px] font-black tracking-tight text-[#0b1e38] leading-none">
              MEDICON
            </span>
            {showSubtitle && (
              <span className="text-[9px] font-bold tracking-[0.32em] text-slate-500 uppercase mt-0.5 leading-none">
                GROUP
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

