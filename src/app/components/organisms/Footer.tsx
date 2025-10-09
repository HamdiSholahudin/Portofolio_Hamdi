/** @format */

"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      id='contact'
      className='scroll-mt-24 bg-gradient-to-b from-[#000000] via-[#0b0b14]/60 to-[#00103b] text-white'
    >
      <div className='container mx-auto max-w-4xl px-6 py-16 text-center'>
        {/* Title with the same gradient vibe as Hero */}
        <h2
          className='
            text-2xl sm:text-3xl font-extrabold tracking-tight
            text-transparent bg-clip-text
            bg-gradient-to-r from-[#7a7cf3] via-[#7bc0ff] to-white
            drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]
          '
        >
          Get in Touch
        </h2>

        {/* Paraphrased copy — no icons */}
        <p className='mt-3 text-sm sm:text-base text-gray-300 leading-relaxed'>
          Have an IoT concept or a hardware challenge in mind? I’m open to
          collaborations, quick consultations, or simply exchanging ideas. You
          can reach me via the button below or use the floating social panel on
          the right side of the page.
        </p>

        {/* CTA row: bigger button + big animated arrow to the right */}
        <div className='mt-9 flex items-center justify-center gap-4 sm:gap-6'>
          <motion.a
            href='mailto:your.email@domain.com' // <- update with your email
            whileHover={{
              scale: 1.06,
              boxShadow: "0 0 16px rgba(123,192,255,0.5)",
            }}
            whileTap={{ scale: 0.98 }}
            className='
              inline-flex items-center justify-center gap-2
              px-8 py-3 md:px-10 md:py-4
              rounded-2xl
              bg-gradient-to-r from-[#5a7af6] to-[#7bc0ff]
              text-white font-semibold
              text-base md:text-lg
              shadow-[0_10px_36px_rgba(90,122,246,0.28)]
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#7bc0ff] focus:ring-offset-transparent
            '
            aria-label='Open email to contact me'
          >
            Contact Me
            <motion.span
              aria-hidden='true'
              initial={{ x: 0 }}
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className='text-xl md:text-2xl'
            >
              →
            </motion.span>
          </motion.a>

          {/* Big animated right arrow hinting the floating social rail */}
          <motion.div
            aria-hidden='true'
            className='hidden sm:flex select-none pointer-events-none text-3xl md:text-5xl text-white/70'
            animate={{ x: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            ➜
          </motion.div>

          <span className='hidden md:inline text-xs text-gray-400 ml-1'>
            see social panel →
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className='border-t border-white/10' />

      {/* Copyright */}
      <div className='container mx-auto px-6 py-6 text-center'>
        <p className='text-[13px] text-gray-400'>
          © 2025 Hamdi Sholahudin. Built and customized by me. Inspired by a
          design from{" "}
          <a
            href='https://www.cleverrobotics.dev'
            target='_blank'
            rel='noreferrer'
            className='underline decoration-dotted underline-offset-2 hover:text-gray-300'
          >
            www.cleverrobotics.dev
          </a>.
        </p>
      </div>
    </footer>
  );
}
