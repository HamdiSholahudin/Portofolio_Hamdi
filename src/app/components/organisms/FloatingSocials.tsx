/** @format */

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const icons = [
  {
    href: "https://www.linkedin.com/in/hamdi-sholahudin",
    label: "LinkedIn",
    color: "bg-blue-600",
    svg: (
      <svg fill='white' viewBox='0 0 24 24' className='w-4 h-4'>
        <path d='M4.98 3.5C4.98 5.43 3.43 7 1.5 7S-2 5.43-2 3.5 0.57 0 2.5 0 4.98 1.57 4.98 3.5zM0 8h5v16H0V8zm7.5 0h4.75v2.2h.07c.66-1.25 2.27-2.56 4.68-2.56 5 0 5.92 3.3 5.92 7.6V24H18V15.1c0-2.13-.04-4.87-3-4.87-3 0-3.46 2.3-3.46 4.7V24H7.5V8z' />
      </svg>
    ),
  },
  {
    href: "https://www.instagram.com/hamdi_sholahudin/",
    label: "Instagram",
    color: "bg-pink-500",
    svg: (
      <svg
        fill='white'
        viewBox='0 0 24 24'
        className='w-4 h-4'
        aria-hidden='true'
      >
        <path d='M12 2.163c3.204 0 3.584.012 4.85.07 1.17.056 1.97.24 2.43.403.61.237 1.045.52 1.5.975.455.455.738.89.975 1.5.163.46.347 1.26.403 2.43.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.056 1.17-.24 1.97-.403 2.43-.237.61-.52 1.045-.975 1.5-.455.455-.89.738-1.5.975-.46.163-1.26.347-2.43.403-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.97-.24-2.43-.403-.61-.237-1.045-.52-1.5-.975-.455-.455-.738-.89-.975-1.5-.163-.46-.347-1.26-.403-2.43C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.056-1.17.24-1.97.403-2.43.237-.61.52-1.045.975-1.5.455-.455.89-.738 1.5-.975.46-.163 1.26-.347 2.43-.403C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.74 0 8.332.014 7.052.072 5.775.13 4.897.304 4.158.555c-.78.27-1.444.63-2.103 1.29-.66.66-1.02 1.323-1.29 2.102-.251.74-.425 1.618-.483 2.895C.014 8.332 0 8.74 0 12c0 3.26.014 3.668.072 4.948.058 1.277.232 2.155.483 2.895.27.78.63 1.444 1.29 2.103.66.66 1.323 1.02 2.102 1.29.74.251 1.618.425 2.895.483C8.332 23.986 8.74 24 12 24s3.668-.014 4.948-.072c1.277-.058 2.155-.232 2.895-.483.78-.27 1.444-.63 2.103-1.29.66-.66 1.02-1.323 1.29-2.102.251-.74.425-1.618.483-2.895.058-1.28.072-1.688.072-4.948s-.014-3.668-.072-4.948c-.058-1.277-.232-2.155-.483-2.895-.27-.78-.63-1.444-1.29-2.103-.66-.66-1.323-1.02-2.102-1.29-.74-.251-1.618-.425-2.895-.483C15.668.014 15.26 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162A3.999 3.999 0 1 1 12 7.999a4 4 0 0 1 0 8.001zm6.406-11.845a1.44 1.44 0 1 1-2.882 0 1.44 1.44 0 0 1 2.882 0z' />
      </svg>
    ),
  },
  // {
  //   href: "https://medium.com/@danendraclever24",
  //   label: "Medium",
  //   color: "bg-black",
  //   svg: (
  //     <svg fill='white' viewBox='0 0 24 24' className='w-4 h-4'>
  //       <path d='M2 4.5h2l4.25 9.5L12 7.25 15.75 14l4.25-9.5H22v15h-2v-9.5l-4.25 9.5L12 9.25 7.25 19 2 4.5z' />
  //     </svg>
  //   ),
  // },
  {
    href: "https://github.com/HamdiSholahudin",
    label: "GitHub",
    color: "bg-black",
    svg: (
      <svg viewBox='0 0 24 24' fill='white' className='w-4 h-4'>
        <path d='M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.94.58.11.79-.25.79-.56v-2.1c-3.2.69-3.87-1.54-3.87-1.54-.53-1.35-1.29-1.71-1.29-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.26 3.4.96.11-.76.41-1.26.74-1.55-2.55-.29-5.24-1.27-5.24-5.64 0-1.25.45-2.27 1.19-3.07-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.19 1.18a11.09 11.09 0 012.91-.39c.99.01 1.99.13 2.91.39 2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.24 2.76.12 3.05.74.8 1.19 1.82 1.19 3.07 0 4.38-2.7 5.35-5.26 5.63.42.36.79 1.08.79 2.17v3.22c0 .31.21.67.8.56A10.51 10.51 0 0023.5 12c0-6.27-5.23-11.5-11.5-11.5z' />
      </svg>
    ),
  },
  {
    href: "https://gitlab.com/HamdiSholahudin",
    label: "GitLab",
    color: "bg-orange-600",
    svg: (
      <svg fill='white' viewBox='0 0 24 24' className='w-4 h-4'>
        <path d='M22.548 9.644l-2.06-6.34a1.14 1.14 0 00-2.17 0l-1.514 4.662H7.196L5.683 3.304a1.14 1.14 0 00-2.17 0l-2.06 6.34a1.15 1.15 0 00.41 1.29l10.01 7.29 10.01-7.29a1.15 1.15 0 00.41-1.29z' />
      </svg>
    ),
  },
  {
    href: "mailto:hamdi.sholahuddin@gmail.com",
    label: "Email",
    color: "bg-red-500",
    svg: (
      <svg
        viewBox='0 0 24 24'
        fill='white'
        className='w-4 h-4'
        aria-hidden='true'
      >
        <path d='M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z' />
      </svg>
    ),
  },
];

const FloatingSocials = () => {
  const [open, setOpen] = useState(true);

  return (
    <div className='fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3'>
      <AnimatePresence>
        {open &&
          icons.map(({ href, svg, color, label }, idx) => (
            <motion.a
              key={label}
              href={href}
              target='_blank'
              rel='noopener noreferrer'
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.2, delay: idx * 0.05 }}
              className={`w-12 h-12 rounded-full ${color} flex items-center justify-center shadow-md hover:scale-110 transition`}
              title={label}
            >
              {svg}
            </motion.a>
          ))}
      </AnimatePresence>

      {/* Toggle Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className='w-12 h-12 rounded-full bg-gray-800 hover:cursor-pointer text-white flex items-center justify-center shadow-lg hover:scale-105 transition'
        title={open ? "Hide" : "Show"}
      >
        {open ? (
          <svg viewBox='0 0 24 24' fill='none' className='w-5 h-5'>
            <path
              d='M6 18L18 6M6 6l12 12'
              stroke='white'
              strokeWidth='2'
              strokeLinecap='round'
            />
          </svg>
        ) : (
          <svg viewBox='0 0 24 24' fill='none' className='w-5 h-5'>
            <path
              d='M4 12h16'
              stroke='white'
              strokeWidth='2'
              strokeLinecap='round'
            />
            <path
              d='M12 4v16'
              stroke='white'
              strokeWidth='2'
              strokeLinecap='round'
            />
          </svg>
        )}
      </button>
    </div>
  );
};

export default FloatingSocials;
