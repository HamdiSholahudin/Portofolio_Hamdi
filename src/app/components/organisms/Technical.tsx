/** @format */
"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

type TechnicalItem = {
  title: string;
  description: string;
  icon: string;
};

const items: TechnicalItem[] = [
  {
    title: "Hardware & PCB Design",
    description:
      "PCB design (Kicad & EasyEDA), component assembly, hardware prototyping & integration.",
    icon: "/technical/hardware.webp",
  },
  {
    title: "Embedded Systems",
    description:
      "C++, Python (firmware), ESP32 & ATmega328P microcontrollers, Arduino IDE, Platform.io.",
    icon: "/technical/embedded.webp",
  },
  {
    title: "IoT Architecture & Connectivity",
    description:
      "End-to-end IoT system integration using MQTT, LoRaWAN, Wi-Fi, Modbus; otomasi & visualisasi dengan Node-RED.",
    icon: "/technical/iot.webp",
  },
  {
    title: "3D Design & Prototyping",
    description:
      "3D modeling untuk housing, mechanical design, rapid prototyping (SketchUp, Fusion 360).",
    icon: "/technical/3D.webp",
  },
];

const titleColors = [
  "text-blue-200",
  "text-emerald-200",
  "text-fuchsia-200",
  "text-amber-200",
] as const;

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
};

const itemVar: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Technical() {
  return (
    <section className='relative min-h-screen bg-gradient-to-b from-[#34377C] to-black flex items-center py-16'>
      {/* grid dekor halus */}
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_40%_at_50%_20%,black,transparent)]'
      >
        <div className='absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,rgba(255,255,255,.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.10)_1px,transparent_1px)] bg-[size:36px_36px]' />
      </div>

      <div className='container mx-auto px-4'>
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className='text-center font-extrabold tracking-tight mb-12'
        >
          <span className='text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-white to-blue-300 text-4xl md:text-5xl'>
            Technical Skills
          </span>
        </motion.h2>

        {/* 4 kolom, seragam tinggi */}
        <motion.div
          variants={container}
          initial='hidden'
          whileInView='show'
          viewport={{ once: true, amount: 0.2 }}
          className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch'
        >
          {items.map((it, idx) => {
            const titleColor = titleColors[idx % titleColors.length];
            return (
              <motion.div
                key={it.title}
                variants={itemVar}
                className='h-full'
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 240, damping: 20 }}
              >
                {/* bingkai: solid + outline ganda, no blur */}
                <div className='relative h-full rounded-2xl p-[1px] bg-[linear-gradient(150deg,rgba(147,197,253,.45),rgba(255,255,255,.08),transparent)]'>
                  <div className='relative h-full rounded-2xl border border-white/12 bg-[#0D0B1E]/90'>
                    {/* inner ring */}
                    <div className='pointer-events-none absolute inset-0 rounded-[1rem] ring-1 ring-white/5' />

                    {/* corner dots */}
                    <span className='absolute top-3 left-3 w-1.5 h-1.5 rounded-full bg-white/30' />
                    <span className='absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-white/30' />
                    <span className='absolute bottom-3 left-3 w-1.5 h-1.5 rounded-full bg-white/30' />
                    <span className='absolute bottom-3 right-3 w-1.5 h-1.5 rounded-full bg-white/30' />

                    {/* konten */}
                    <div className='relative flex h-full flex-col items-center text-center px-5 md:px-6 py-8'>
                      {/* ikon di atas */}
                      <div className='mb-4'>
                        <div className='w-14 h-14 md:w-16 md:h-16 rounded-xl border border-white/15 bg-[#17132F] flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,.35)]'>
                          <Image
                            src={it.icon}
                            alt={it.title}
                            width={36}
                            height={36}
                            className='object-contain'
                          />
                        </div>
                      </div>

                      {/* judul berwarna */}
                      <h3
                        className={`font-semibold text-base md:text-lg leading-tight ${titleColor}`}
                      >
                        {it.title}
                      </h3>

                      <p className='mt-2 text-sm text-white/85 leading-relaxed'>
                        {it.description}
                      </p>

                      <div className='mt-auto' />
                    </div>

                    {/* efek hover: shadow & border brighten */}
                    <div className='pointer-events-none absolute inset-0 rounded-2xl transition-all duration-200' />
                  </div>
                </div>

                {/* bayangan hover di luar card */}
                <div className='absolute inset-0 rounded-2xl -z-10 opacity-0 transition-opacity duration-200 hover:opacity-100 shadow-[0_10px_25px_rgba(80,120,255,0.18)]' />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
