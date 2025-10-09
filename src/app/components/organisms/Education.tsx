/** @format */

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import React from "react";

/* ===================== CONFIG / DATA ===================== */
const CAMPUS = {
  logo: { src: "/edu/Logo_UNINUS.webp", alt: "Universitas Islam Nusantara" },
  degreeTitle: "Bachelor of Electrical Engineering", // atau "S1 Electrical Engineering"
  university: "Universitas Islam Nusantara",
  period: "September 2020 – August 2024",
  gpa: "GPA: 3.86 / 4.00",
};

type SubItem = {
  title: string;
  subtitle?: string;
  year: string;
  logos: { src: string; alt: string }[];
};

const SUB_ITEMS: SubItem[] = [
  {
    title: "MSIB – Independent Study: IoT Development for Smart Industry",
    subtitle: "PT. Linimuda Inspirasi Negeri (MySkill)",
    year: "2023",
    logos: [
      { src: "/edu/msib.webp", alt: "MSIB" },
      { src: "/edu/MySkill.webp", alt: "MySkill" },
    ],
  },
  {
    title: "Merdeka Student Exchange",
    subtitle: "Institut Teknologi Kalimantan",
    year: "2022",
    logos: [
      { src: "/edu/pmm.webp", alt: "PMM" },
      { src: "/edu/ITK.webp", alt: "ITK" },
    ],
  },
];

/* ===================== UI BITS ===================== */
function SoftPill({ children }: { children: React.ReactNode }) {
  // Warna sedikit lebih hidup namun teks putih tetap dominan
  return (
    <span
      className='inline-flex items-center gap-1 text-[12px] font-semibold tracking-wide
                 px-3.5 py-[7px] rounded-full text-white backdrop-blur-sm
                 bg-gradient-to-r from-cyan-400/25 via-sky-500/22 to-indigo-500/25
                 ring-1 ring-white/15'
    >
      {children}
    </span>
  );
}

function YearOrGpaPill({ text }: { text: string }) {
  return <SoftPill>{text}</SoftPill>;
}

function LogoRow({
  logos,
  size = 70, // lebih besar agar jelas
  gap = 20,
}: {
  logos: { src: string; alt: string }[];
  size?: number;
  gap?: number;
}) {
  return (
    <div className='flex items-center' style={{ gap }}>
      {logos.map((l) => (
        <Image
          key={l.src}
          src={l.src}
          alt={l.alt}
          width={size}
          height={size}
          className='object-contain drop-shadow-[0_8px_22px_rgba(0,0,0,0.45)]'
          title={l.alt}
        />
      ))}
    </div>
  );
}

/* ===================== MAIN ===================== */
export default function Education() {
  return (
    <section className='relative overflow-hidden py-18 sm:py-22 bg-gradient-to-b from-[#05070d] via-[#071026] to-[#03050b]'>
      {/* --- Background layers: glow + aurora + subtle grid --- */}

      {/* radial blue glows (pojok) */}
      <div
        className='pointer-events-none absolute inset-0 opacity-[0.2]'
        style={{
          backgroundImage:
            "radial-gradient(800px 500px at 15% -10%, rgba(56,189,248,0.25), transparent 60%), radial-gradient(700px 500px at 90% 110%, rgba(99,102,241,0.22), transparent 58%)",
        }}
      />

      {/* animated aurora (sangat halus) */}
      <motion.div
        aria-hidden
        className='pointer-events-none absolute inset-0'
        style={{
          background:
            "linear-gradient(120deg, rgba(56,189,248,0.10), rgba(99,102,241,0.10), rgba(34,211,238,0.10))",
          backgroundSize: "200% 200%",
          maskImage:
            "radial-gradient(70% 70% at 50% 50%, rgba(255,255,255,0.9), transparent 80%)",
        }}
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
      />

      {/* faint grid texture */}
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 opacity-[0.07]'
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(70% 70% at 50% 50%, black, transparent 80%)",
        }}
      />

      <div className='relative mx-auto max-w-5xl px-5'>
        {/* SECTION TITLE */}
        <div className='mb-7 sm:mb-9 text-center'>
          <h2 className='font-extrabold leading-tight text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-sky-300'>
            EDUCATION
          </h2>
        </div>

        {/* CARD */}
        <motion.article
          initial={{ opacity: 0, y: 14, scale: 0.995 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          whileHover={{
            y: -3,
            scale: 1.008,
            boxShadow:
              "0 28px 76px rgba(0,0,0,0.5), 0 0 0 1px rgba(148,163,184,0.10) inset",
          }}
          className='group relative rounded-3xl border border-white/10 bg-[#0b1022]/90 backdrop-blur-xl
                     p-7 sm:p-9 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.5)]
                     transition-all duration-300 ease-out'
        >
          {/* soft moving glow behind card */}
          <motion.span
            aria-hidden
            className='absolute -inset-6 rounded-[28px]'
            style={{
              background:
                "radial-gradient(600px 220px at 50% 0%, rgba(56,189,248,0.12), transparent 60%)",
            }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* thin gradient ring on hover */}
          <span className='pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-transparent group-hover:ring-white/14 transition duration-300' />

          {/* top accent (lebih halus) */}
          <div className='absolute -top-2 left-1/2 -translate-x-1/2 h-2 w-44 rounded-t-full bg-cyan-300/45 blur-[2px] opacity-80 group-hover:opacity-100 transition' />

          {/* CAMPUS LOGO CENTER AT TOP */}
          <div className='relative w-full flex items-center justify-center mb-6 sm:mb-7'>
            <Image
              src={CAMPUS.logo.src}
              alt={CAMPUS.logo.alt}
              width={120}
              height={120}
              className='object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.5)]'
              priority
            />
          </div>

          {/* TEXTS */}
          <div className='text-center relative'>
            <h3 className='text-white font-black text-[26px] sm:text-[30px] leading-tight'>
              {CAMPUS.degreeTitle}
            </h3>
            <p className='text-slate-300 mt-2 text-[15.5px]'>
              {CAMPUS.university}
            </p>

            <div className='flex flex-wrap items-center justify-center gap-2.5 mt-4'>
              <YearOrGpaPill text={CAMPUS.period} />
              <YearOrGpaPill text={CAMPUS.gpa} />
            </div>
          </div>

          {/* Divider */}
          <div className='my-7 sm:my-9 h-px w-full bg-gradient-to-r from-transparent via-white/12 to-transparent' />

          {/* SUB ITEMS */}
          <div className='grid gap-5 relative'>
            {SUB_ITEMS.map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className='flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-7
                           rounded-2xl bg-white/[0.06] p-5 md:p-6
                           hover:bg-white/[0.08] transition-colors duration-300'
              >
                <div className='min-w-0'>
                  <div className='flex items-center gap-3 flex-wrap'>
                    <h4 className='text-white font-semibold text-[16px] sm:text-[17px] leading-snug'>
                      {item.title}
                    </h4>
                    <YearOrGpaPill text={item.year} />
                  </div>
                  {item.subtitle && (
                    <p className='text-slate-300 text-[14.5px] mt-1'>
                      {item.subtitle}
                    </p>
                  )}
                </div>

                {/* logos tanpa border, lebih besar */}
                <div className='md:shrink-0'>
                  <LogoRow logos={item.logos} size={70} gap={20} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.article>
      </div>
    </section>
  );
}
