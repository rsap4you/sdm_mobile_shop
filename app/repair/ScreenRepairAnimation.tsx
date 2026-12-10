"use client";

import { useId } from "react";

/**
 * ScreenRepairAnimation
 * A looping 6s animation: cracked phone -> tool "repairs" it -> screen lights up -> tick.
 * Pure SVG + CSS, no libraries. Respects prefers-reduced-motion.
 *
 * Usage:
 *   import ScreenRepairAnimation from "@/components/ScreenRepairAnimation";
 *   <ScreenRepairAnimation />                     // default size
 *   <ScreenRepairAnimation className="w-48" />    // custom width (Tailwind)
 */
export default function ScreenRepairAnimation({ className = "w-44" }: { className?: string }) {
  // unique ids so the component can be used more than once on a page
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradId = `sr-screen-${uid}`;
  const clipId = `sr-clip-${uid}`;
  return (
    <div className={className} aria-label="Phone screen being repaired" role="img">
      <style>{`
        .sr-cracks   { animation: sr-cracks 6s ease-in-out infinite; }
        .sr-lit      { animation: sr-lit 6s ease-in-out infinite; }
        .sr-tool     { animation: sr-tool 6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        .sr-check    { animation: sr-check 6s ease-out infinite; transform-origin: 100px 170px; transform-box: view-box; }
        .sr-spark    { animation: sr-spark 6s ease-in-out infinite; }
        .sr-spark.b  { animation-delay: -5.75s; }
        .sr-spark.c  { animation-delay: -5.5s; }
        .sr-label    { animation: sr-label 6s ease-in-out infinite; }

        .sr-cracks, .sr-lit, .sr-tool, .sr-check, .sr-spark, .sr-label { animation-fill-mode: both; }

        @keyframes sr-cracks {
          0%, 40% { opacity: 1; }
          55%, 95% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes sr-lit {
          0%, 45% { opacity: 0; }
          60%, 92% { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes sr-tool {
          0%, 8%   { transform: translate(90px, -30px) rotate(0deg); opacity: 0; }
          15%      { transform: translate(30px, 20px) rotate(-8deg); opacity: 1; }
          22%      { transform: translate(-10px, 60px) rotate(8deg); }
          30%      { transform: translate(20px, 110px) rotate(-8deg); }
          38%      { transform: translate(-10px, 150px) rotate(8deg); }
          46%      { transform: translate(10px, 190px) rotate(0deg); opacity: 1; }
          55%, 100% { transform: translate(90px, 230px) rotate(0deg); opacity: 0; }
        }
        @keyframes sr-check {
          0%, 58% { transform: scale(0); opacity: 0; }
          68%     { transform: scale(1.15); opacity: 1; }
          72%, 92% { transform: scale(1); opacity: 1; }
          97%, 100% { transform: scale(0); opacity: 0; }
        }
        @keyframes sr-spark {
          0%, 56% { opacity: 0; transform: scale(0); }
          64%     { opacity: 1; transform: scale(1); }
          80%, 100% { opacity: 0; transform: scale(1.4); }
        }
        @keyframes sr-label {
          0%, 55%  { opacity: 0; }
          65%, 92% { opacity: 1; }
          100%     { opacity: 0; }
        }

        @media (prefers-reduced-motion: reduce) {
          .sr-cracks, .sr-lit, .sr-tool, .sr-check, .sr-spark, .sr-label { animation: none !important; }
          .sr-cracks { opacity: 0; }
          .sr-lit, .sr-check, .sr-label { opacity: 1; }
          .sr-tool, .sr-spark { opacity: 0; }
        }
      `}</style>

      <svg viewBox="0 0 200 360" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6366f1" />
            <stop offset="1" stopColor="#ec4899" />
          </linearGradient>
          <clipPath id={clipId}>
            <rect x="18" y="38" width="164" height="284" rx="14" />
          </clipPath>
        </defs>

        {/* Phone body */}
        <rect x="6" y="6" width="188" height="348" rx="28" fill="#111827" />
        <rect x="14" y="14" width="172" height="332" rx="22" fill="#1f2937" />

        {/* Screen: dark (broken) state */}
        <rect x="18" y="38" width="164" height="284" rx="14" fill="#0b1020" />

        {/* Screen: repaired (lit) state */}
        <g className="sr-lit" clipPath={`url(#${clipId})`}>
          <rect x="18" y="38" width="164" height="284" fill={`url(#${gradId})`} />
          <circle cx="60" cy="90" r="26" fill="#fff" opacity=".18" />
          <rect x="34" y="250" width="132" height="10" rx="5" fill="#fff" opacity=".25" />
          <rect x="34" y="270" width="90" height="10" rx="5" fill="#fff" opacity=".18" />
        </g>

        {/* Cracks */}
        <g className="sr-cracks" clipPath={`url(#${clipId})`} stroke="#e5e7eb" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M120 38 L108 90 L128 130 L102 170 L124 214 L98 262 L112 322" />
          <path d="M108 90 L70 104 L44 150" />
          <path d="M128 130 L170 142 L182 186" />
          <path d="M102 170 L58 196 L30 244" />
          <path d="M124 214 L166 236 L182 280" />
          <path d="M98 262 L62 290" />
        </g>

        {/* Notch / camera */}
        <rect x="76" y="22" width="48" height="8" rx="4" fill="#0b1020" />

        {/* Tool (screwdriver) */}
        <g className="sr-tool" opacity="0">
          <rect x="88" y="20" width="12" height="46" rx="6" fill="#f59e0b" />
          <rect x="91" y="64" width="6" height="40" fill="#9ca3af" />
          <path d="M91 104 L97 104 L94 114 Z" fill="#6b7280" />
        </g>

        {/* Sparkles */}
        <g fill="#fde68a">
          <path className="sr-spark" style={{ transformOrigin: "50px 120px", transformBox: "view-box" }} d="M50 108 L54 118 L64 120 L54 124 L50 134 L46 124 L36 120 L46 118 Z" />
          <path className="sr-spark b" style={{ transformOrigin: "152px 90px", transformBox: "view-box" }} d="M152 80 L155 88 L163 90 L155 93 L152 101 L149 93 L141 90 L149 88 Z" />
          <path className="sr-spark c" style={{ transformOrigin: "150px 230px", transformBox: "view-box" }} d="M150 220 L153 228 L161 230 L153 233 L150 241 L147 233 L139 230 L147 228 Z" />
        </g>

        {/* Tick */}
        <g className="sr-check" opacity="0">
          <circle cx="100" cy="170" r="34" fill="#22c55e" />
          <path d="M84 171 L96 183 L118 158" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Label */}
        <text className="sr-label" x="100" y="215" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" opacity="0">
          Screen fixed!
        </text>
      </svg>
    </div>
  );
}