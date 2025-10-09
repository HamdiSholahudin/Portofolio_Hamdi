/** @format */

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import RoleTicker from "@/app/components/molecules/RoleTicker";

export default function HeroSection() {
  // Link Drive (halaman "view")
  const CV_URL =
    "https://drive.google.com/file/d/1PgwEGmoL6G1lom6G1nkXrTYp112q6Jcn/view?usp=sharing";

  return (
    <section className='relative bg-gradient-to-b from-black to-[#34377C] min-h-screen flex items-center py-12'>
      <div className='container mx-auto px-6 flex flex-col-reverse lg:flex-row items-center justify-between gap-12'>
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className='text-white w-full lg:max-w-xl'
        >
          <h3 className='text-lg'>Hello Fellas 👋</h3>

          <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold mt-2'>
            I am <span className='text-blue-500'>Hamdi Sholahudin</span>
          </h1>

          {/* Ticker besar, halus, dengan gradient */}
          <div className='mt-3'>
            <RoleTicker
              items={["Hardware Engineer", "IoT Enthusiast"]}
              intervalMs={3200}
              className='text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight'
              spanClassName='
                text-transparent bg-clip-text
                bg-gradient-to-r from-[#7a7cf3] via-[#7bc0ff] to-white
                drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]
              '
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

          {/* Buttons: View CV — My Project — My Experience */}
          <div className='mt-6 flex flex-col sm:flex-row gap-4'>
            {/* View CV (open in new tab) */}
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
              View CV
            </motion.a>

            {/* My Projects */}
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
              My Projects
            </motion.a>

            {/* My Experience */}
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
              My Experience
            </motion.a>
          </div>
        </motion.div>

        {/* Image + Blobs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className='relative w-full flex justify-center items-center lg:w-[50%] sm:w-[30%]'
        >
          {/* Blobs */}
          <Image
            src='/blob_behind_top.svg'
            alt='Blob Behind Top'
            width={400}
            height={400}
            className='absolute top-0 right-4 lg:right-0 w-48 md:w-64 z-0 lg:w-[40rem] lg:h-[40rem]'
          />
          <Image
            src='/blob_behind_bottom.svg'
            alt='Blob Behind Bottom'
            width={400}
            height={400}
            className='absolute bottom-0 right-4 lg:right-0 w-48 md:w-64 z-0 lg:w-[40rem] lg:h-[40rem]'
          />

          {/* Pict of myself */}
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
              className='w-80 h-80 sm:w-96 sm:h-96 lg:w-[40rem] lg:h-[40rem] object-contain'
              priority
            />
          </motion.div>

          {/* Front Blob */}
          <Image
            src='/blob_front.svg'
            alt='Blob Front'
            width={200}
            height={200}
            className='absolute -bottom-22 left-1/2 -translate-x-1/2 w-48 md:w-64 lg:w-[23rem] lg:h-[23rem] z-20'
          />

          {/* Glow */}
          <div className='absolute -bottom-6 -right-6 lg:right-36 w-24 h-24 bg-blue-500 rounded-full blur-2xl opacity-50 z-0' />
        </motion.div>
      </div>
    </section>
  );
}
