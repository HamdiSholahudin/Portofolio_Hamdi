/** @format */

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import RoleTicker from "@/app/components/molecules/RoleTicker";
import AnimatedSignalWave from "@/app/components/atoms/AnimatedSignalWave";

export default function HeroSection() {
  const CV_URL =
    "https://drive.google.com/file/d/1jbFSFZU_GUXMuTMG1SsicVbpn2EDMrcc/view?usp=sharing";

  return (
    <section className='relative bg-gradient-to-b from-black to-[#34377C] min-h-screen flex items-center py-20 lg:py-12 overflow-hidden'>
      {/* Gelombang untuk Layar Besar (Desktop) */}
      <AnimatedSignalWave
        className='absolute top-4 left-0 w-full h-12 hidden lg:block z-0 pointer-events-none'
        color='rgba(59, 130, 246, 0.3)'
        amplitude={10}
        duration={5}
      />

      <div className='container mx-auto px-6 flex flex-col-reverse lg:flex-row items-center justify-between gap-12'>
        {/* ... (Konten Teks Anda tetap sama) ... */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className='text-white w-full lg:max-w-xl z-10'
        >
          <h3 className='text-lg'>Hello, World 👋</h3>
          <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold mt-2'>
            I am <span className='text-blue-500'>Hamdi Sholahudin</span>
          </h1>
          <div className='mt-3'>
            <RoleTicker
              items={["Hardware Engineer", "IoT Enthusiast"]}
              intervalMs={3200}
              className='text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight'
              spanClassName='text-transparent bg-clip-text bg-gradient-to-r from-[#7a7cf3] via-[#7bc0ff] to-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]'
            />
          </div>
          <hr className='my-4 border-t border-white/30' />
          <h4 className='text-md sm:text-xl font-bold text-blue-400 mt-4 drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]'>
            &quot;From Silicon to Solution&quot;
          </h4>
          <p className='text-gray-300 mt-2 leading-relaxed text-sm sm:text-base'>
            I am a Hardware Engineer with over a year of experience specializing
            in the end-to-end development of IoT and embedded systems. I thrive
            on the full hardware lifecycle—from concept and PCB design to final
            testing. I enjoy technical challenges, ranging from team-based IoT
            system development to independent hardware sensor prototyping. My
            goal is to create hardware that is reliable, efficient, and solves
            real-world challenges.
          </p>
          <div className='mt-6 flex flex-col sm:flex-row gap-4'>
            <motion.a
              href={CV_URL}
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Open CV in a new tab'
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 12px rgba(59,130,246,0.7)",
              }}
              whileTap={{ scale: 0.98 }}
              className='bg-blue-500 text-white px-6 py-2 rounded-lg text-center'
            >
              {" "}
              View CV{" "}
            </motion.a>
            <motion.a
              href='#projects'
              aria-label='Go to My Projects'
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 12px rgba(255,255,255,0.4)",
              }}
              whileTap={{ scale: 0.98 }}
              className='border border-gray-500 text-white px-6 py-2 rounded-lg text-center'
            >
              {" "}
              My Projects{" "}
            </motion.a>
            <motion.a
              href='#experiences'
              aria-label='Go to My Experience'
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 12px rgba(255,255,255,0.4)",
              }}
              whileTap={{ scale: 0.98 }}
              className='border border-gray-500 text-white px-6 py-2 rounded-lg text-center'
            >
              {" "}
              My Experience{" "}
            </motion.a>
          </div>
        </motion.div>
        {/* Kontainer Gambar & Efek Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className='relative w-full lg:w-1/2 flex justify-center items-center circuit-glow-bg'
        >
          {/* Gelombang untuk Layar Kecil (Mobile) */}
          <AnimatedSignalWave
            className='absolute top-1/2 -translate-y-1/2 left-0 w-full h-24 lg:hidden z-0 pointer-events-none'
            color='rgba(59, 130, 246, 0.2)'
            amplitude={20}
            duration={4}
          />
          <motion.div
            whileHover={{ scale: 1.05, rotate: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className='relative z-10'
          >
            <Image
              src='/Hamdi_picture.webp'
              alt='Hamdi Sholahudin'
              width={500}
              height={500}
              className='w-80 h-80 sm:w-96 sm:h-96 lg:w-[40rem] lg:h-[40rem] object-contain image-fade-bottom'
              priority
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
