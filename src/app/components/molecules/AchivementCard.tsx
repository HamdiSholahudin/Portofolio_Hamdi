"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface AchievementCardProps {
    title: string;
    imgSrc: string;
    years: string[];
    results: Partial<Record<string, string[]>>;
}

export default function AchievementCard({
    title,
    imgSrc,
    years,
    results,
}: AchievementCardProps) {
    const [selectedYear, setSelectedYear] = useState(years[0]);

    return (
        <div className="flex flex-col md:flex-row items-center gap-8">
            {/* LEFT CARD */}
            <div className="flex flex-col relative items-center bg-[#2b014d] rounded-2xl shadow-lg p-6 gap-6 w-[300px]">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-[50%] h-3 bg-blue-500 rounded-t-full" />
                <div className="text-white font-semibold text-center">{title}</div>
                <div className="w-24 h-24 rounded-full flex items-center justify-center shadow-md bg-white">
                    <Image src={imgSrc} alt={title} width={100} height={100} />
                </div>
                <div className="flex gap-3 mt-2">
                    {years.map((year) => (
                        <button
                            key={year}
                            onClick={() => setSelectedYear(year)}
                            className={`px-3 py-1 text-sm font-semibold rounded-full hover:cursor-pointer ${selectedYear === year
                                ? "bg-blue-500 text-white"
                                : "bg-black text-white border border-gray-700"
                                }`}
                        >
                            {year}
                        </button>
                    ))}
                </div>
            </div>

            {/* Timeline */}
            <div className="relative pl-8 flex flex-col gap-8">
                <div className="absolute left-[39px] -z-10 top-0 bottom-0 w-0.5 bg-white" />
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedYear}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col gap-8"
                    >
                        {(results[selectedYear] || []).map((text, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2, delay: idx * 0.05 }}
                                className="flex items-center gap-3"
                            >
                                <div className="w-4 h-4 rounded-full bg-cyan-600 border-2 border-white" />
                                <div className="flex items-center text-white text-sm min-w-[340px]">
                                    <span className="bg-[#023774] px-4 py-1 rounded-l text-sm font-bold min-w-[100px] text-center">
                                        {text.split(" ")[0]}
                                    </span>
                                    <span className="bg-gray-700 px-2 py-1 rounded-r text-sm w-7/12 md:w-full">
                                        {text.split(" ").slice(1).join(" ")}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
