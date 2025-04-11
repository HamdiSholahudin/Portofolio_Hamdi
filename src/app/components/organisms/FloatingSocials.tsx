"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const icons = [
    {
        href: "https://www.linkedin.com/in/danendraclevero/",
        label: "LinkedIn",
        color: "bg-blue-600",
        svg: (
            <svg fill="white" viewBox="0 0 24 24" className="w-4 h-4">
                <path d="M4.98 3.5C4.98 5.43 3.43 7 1.5 7S-2 5.43-2 3.5 0.57 0 2.5 0 4.98 1.57 4.98 3.5zM0 8h5v16H0V8zm7.5 0h4.75v2.2h.07c.66-1.25 2.27-2.56 4.68-2.56 5 0 5.92 3.3 5.92 7.6V24H18V15.1c0-2.13-.04-4.87-3-4.87-3 0-3.46 2.3-3.46 4.7V24H7.5V8z" />
            </svg>
        ),
    },
    {
        href: "https://www.instagram.com/cleverroboticsdev",
        label: "Instagram",
        color: "bg-pink-500",
        svg: (
            <svg fill="white" viewBox="0 0 24 24" className="w-4 h-4">
                <path d="M7.75 2C4.43 2 2 4.43 2 7.75v8.5C2 19.57 4.43 22 7.75 22h8.5C19.57 22 22 19.57 22 16.25v-8.5C22 4.43 19.57 2 16.25 2h-8.5zM12 8a4 4 0 110 8 4 4 0 010-8zm5.5-.75a1 1 0 110 2 1 1 0 010-2zM12 10a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
        ),
    },
    {
        href: "https://medium.com/@danendraclever24",
        label: "Medium",
        color: "bg-black",
        svg: (
            <svg fill="white" viewBox="0 0 24 24" className="w-4 h-4">
                <path d="M2 4.5h2l4.25 9.5L12 7.25 15.75 14l4.25-9.5H22v15h-2v-9.5l-4.25 9.5L12 9.25 7.25 19 2 4.5z" />
            </svg>
        ),
    },
    {
        href: "https://github.com/danendra10",
        label: "GitHub",
        color: "bg-black",
        svg: (
            <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.94.58.11.79-.25.79-.56v-2.1c-3.2.69-3.87-1.54-3.87-1.54-.53-1.35-1.29-1.71-1.29-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.26 3.4.96.11-.76.41-1.26.74-1.55-2.55-.29-5.24-1.27-5.24-5.64 0-1.25.45-2.27 1.19-3.07-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.19 1.18a11.09 11.09 0 012.91-.39c.99.01 1.99.13 2.91.39 2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.24 2.76.12 3.05.74.8 1.19 1.82 1.19 3.07 0 4.38-2.7 5.35-5.26 5.63.42.36.79 1.08.79 2.17v3.22c0 .31.21.67.8.56A10.51 10.51 0 0023.5 12c0-6.27-5.23-11.5-11.5-11.5z" />
            </svg>
        ),
    },
    {
        href: "https://gitlab.com/danendra10",
        label: "GitLab",
        color: "bg-orange-600",
        svg: (
            <svg fill="white" viewBox="0 0 24 24" className="w-4 h-4">
                <path d="M22.548 9.644l-2.06-6.34a1.14 1.14 0 00-2.17 0l-1.514 4.662H7.196L5.683 3.304a1.14 1.14 0 00-2.17 0l-2.06 6.34a1.15 1.15 0 00.41 1.29l10.01 7.29 10.01-7.29a1.15 1.15 0 00.41-1.29z" />
            </svg>
        ),
    },
    {
        href: "mailto:danendraclever24@outlook.com",
        label: "Email",
        color: "bg-red-500",
        svg: (
            <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                <path d="M12 13.065L2 6.5v11h20v-11l-10 6.565zM22 5.5v-.5H2v.5l10 6.5 10-6.5z" />
            </svg>
        ),
    },
];

const FloatingSocials = () => {
    const [open, setOpen] = useState(true);

    return (
        <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
            <AnimatePresence>
                {open &&
                    icons.map(({ href, svg, color, label }, idx) => (
                        <motion.a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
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
                className="w-12 h-12 rounded-full bg-gray-800 hover:cursor-pointer text-white flex items-center justify-center shadow-lg hover:scale-105 transition"
                title={open ? "Hide" : "Show"}
            >
                {open ? (
                    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                        <path
                            d="M6 18L18 6M6 6l12 12"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                ) : (
                    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                        <path
                            d="M4 12h16"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                        <path
                            d="M12 4v16"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                )}
            </button>
        </div>
    );
};

export default FloatingSocials;
