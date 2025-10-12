/** @format */

"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

type IconItem = {
  href: string;
  label: string;
  bgClass: string; // brand background (solid/gradient via Tailwind arbitrary value)
  svg: ReactNode;  // SVG uses currentColor
};

const icons: IconItem[] = [
  {
    href: "https://www.linkedin.com/in/hamdi-sholahudin",
    label: "LinkedIn",
    bgClass: "bg-[#0A66C2] hover:brightness-110",
    svg: (
      <svg viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" className="w-full h-full" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20.447 20.452h-3.554V14.78c0-1.352-.027-3.09-1.882-3.09-1.883 0-2.171 1.47-2.171 2.988v5.774H9.285V9h3.414v1.561h.047c.476-.9 1.637-1.848 3.368-1.848 3.6 0 4.268 2.37 4.268 5.455v6.284zM5.337 7.433a2.067 2.067 0 1 1 0-4.134 2.067 2.067 0 0 1 0 4.134zM6.897 20.452H3.776V9h3.121v11.452z"
        />
      </svg>
    ),
  },
  {
    href: "https://www.instagram.com/hamdi_sholahudin/",
    label: "Instagram",
    // Gradient resmi IG
    bgClass:
      "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] hover:brightness-110",
    // FIX: versi outline (stroke) agar tajam di ukuran kecil
    svg: (
      <svg viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" className="w-full h-full" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    href: "https://github.com/HamdiSholahudin",
    label: "GitHub",
    bgClass: "bg-[#181717] hover:brightness-110",
    svg: (
      <svg viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" className="w-full h-full" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 0C5.37 0 0 5.37 0 12c0 5.302 3.438 9.8 8.205 11.387.6.111.82-.261.82-.58 0-.287-.011-1.244-.017-2.257-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.758-1.333-1.758-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.419-1.305.762-1.606-2.665-.303-5.467-1.333-5.467-5.933 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 6.003 0c2.292-1.552 3.298-1.23 3.298-1.23.655 1.653.243 2.873.12 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.628-5.48 5.922.43.372.814 1.102.814 2.222 0 1.606-.015 2.902-.015 3.296 0 .321.218.696.825.578C20.565 21.796 24 17.298 24 12c0-6.63-5.37-12-12-12z"
        />
      </svg>
    ),
  },
  {
    href: "https://gitlab.com/HamdiSholahudin",
    label: "GitLab",
    bgClass: "bg-[#FC6D26] hover:brightness-110",
    svg: (
      <svg viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" className="w-full h-full" aria-hidden="true">
        <path
          fill="currentColor"
          d="M22.545 9.68l-2.08-6.4a1.12 1.12 0 0 0-2.13 0l-1.565 4.82H7.23L5.666 3.28a1.12 1.12 0 0 0-2.13 0l-2.08 6.4a1.18 1.18 0 0 0 .42 1.32l9.99 7.27 9.99-7.27a1.18 1.18 0 0 0 .42-1.32z"
        />
      </svg>
    ),
  },
  {
    href: "mailto:hamdi.sholahuddin@gmail.com",
    label: "Email",
    bgClass: "bg-[#EA4335] hover:brightness-110",
    svg: (
      <svg viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" className="w-full h-full" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 3.5L12 13 4 7.5V6l8 6 8-6v1.5z"
        />
      </svg>
    ),
  },
];

const FloatingSocials = () => {
  const [open, setOpen] = useState(true);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {open &&
          icons.map(({ href, svg, bgClass, label }, idx) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.2, delay: idx * 0.05 }}
              className={`w-11 h-11 ${bgClass} text-white rounded-xl p-2.5 ring-1 ring-white/10 hover:ring-white/20 flex items-center justify-center shadow-md hover:scale-105 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40`}
              title={label}
            >
              {svg}
            </motion.a>
          ))}
      </AnimatePresence>

      <button
        onClick={() => setOpen((prev) => !prev)}
        className="w-10 h-10 rounded-xl bg-gray-800 ring-1 ring-white/10 hover:ring-white/20 text-white flex items-center justify-center shadow-lg hover:scale-105 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        title={open ? "Hide" : "Show"}
        aria-label={open ? "Hide social links" : "Show social links"}
      >
        {open ? (
          <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
            <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
            <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M12 4v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default FloatingSocials;
