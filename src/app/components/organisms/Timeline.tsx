'use client';

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const timelineEvents = [
    {
        date: "Aug 2020",
        imgSrc: "/timelines/aug2020.webp",
        description:
            "The inception of my academic journey—accepted into the prestigious Bachelor of Electrical Engineering program at Institut Teknologi Sepuluh Nopember (ITS). A new chapter of discovery and innovation had begun.",
    },
    {
        date: "Apr 2021",
        imgSrc: "/timelines/apr2021.webp",
        description:
            "Armed with foundational knowledge of C++, I embarked on my first robotics apprenticeship. It was here that raw logic transformed into functioning machines, and where I discovered the power of applied code.",
    },
    {
        date: "May 2021",
        imgSrc: "/timelines/may2021.webp",
        description:
            "I earned a coveted position as a core programmer in IRIS, one of ITS’s most acclaimed robotics teams. It was a significant leap that marked the beginning of a rigorous, exhilarating, and fulfilling journey. Explore their work at iris.its.ac.id.",
    },
    {
        date: "Sept 2021",
        imgSrc: "/timelines/sept2021.webp",
        description:
            "A moment of triumph—our team emerged as the Grand Champion of the 2021 Kontes Robot Indonesia. At just 18, I had achieved a milestone I once thought unreachable, contributing to a legacy that would stretch over four consecutive years.",
    },
    {
        date: "July 2022",
        imgSrc: "/timelines/july2022.webp",
        description:
            "Victory, once again. We secured our place as Grand Champion in 2022, continuing an unparalleled 5-year winning streak. Our team also clinched first place in both regional and national competitions, reinforcing our dominance.",
    },
    {
        date: "Aug 2022",
        imgSrc: "/timelines/aug2022.webp",
        description:
            "Fuelled by ambition, we reached beyond national borders and secured third place at the MSL RoboCup 2022—with only two weeks of preparation. Though I supported from the sidelines, the pride I felt in our international recognition was immeasurable.",
    },
    {
        date: "Nov 2022",
        imgSrc: "/timelines/nov2022.webp",
        description:
            "My first personal international triumph—our team was crowned Grand Champion at the RoboCup Asia-Pacific 2022. A moment that validated every late night, every line of code, every ounce of effort.",
    },
    {
        date: "April 2023",
        imgSrc: "/timelines/apr2023.webp",
        description:
            "From team member to team leader—I assumed the role of Lead Programmer, guiding our team through a year packed with research milestones and technical breakthroughs. Leadership wasn't just a title; it was responsibility, strategy, and growth.",
    },
    {
        date: "July 2023",
        imgSrc: "/timelines/july2023.webp",
        description:
            "Taking on autonomy—our team triumphed at the FIRA RoboWorldCup 2023, once again proving that with vision and precision, no frontier is too far.",
    },
    {
        date: "April 2024",
        imgSrc: "/timelines/apr2024.webp",
        description:
            "Culmination of years of dedication—I officially graduated with a Bachelor of Electrical Engineering degree from ITS. With a GPA of 3.56/4.00 and completed in just 3.5 years, the journey concluded with both pride and gratitude.",
    },
];


export default function Timeline() {
    const [index, setIndex] = useState(0);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const resetTimer = () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => {
            setIndex((prev) => (prev + 1) % timelineEvents.length);
        }, 5000);
    };

    useEffect(() => {
        resetTimer();
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    const handleNext = () => {
        setIndex((prev) => (prev + 1) % timelineEvents.length);
        resetTimer();
    };

    const handlePrev = () => {
        setIndex((prev) =>
            prev === 0 ? timelineEvents.length - 1 : prev - 1
        );
        resetTimer();
    };

    const currentEvent = timelineEvents[index];

    return (
        <div className="relative bg-gradient-to-b from-[#413072] to-black min-h-screen flex flex-col items-center justify-center px-4 py-12">
            <h2 className="text-center text-blue-500 drop-shadow-[0_0_8px_rgba(96,165,250,0.8)] text-3xl md:text-5xl font-bold mb-12">
                The Spark Behind My Robotics Journey
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 items-center w-full gap-8 text-white">
                {/* Left Arrow */}
                <div className="flex justify-center md:justify-end">
                    <motion.button
                        whileHover={{ x: -4, scale: 1.05 }}
                        whileTap={{ scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        onClick={handlePrev}
                        className="p-3 bg-black/50 hover:bg-black/70 rounded-full hover:cursor-pointer"
                    >
                        <ChevronLeft className="w-8 h-8" />
                    </motion.button>
                </div>

                {/* Main Content */}
                <div className="text-center">
                    <AnimatePresence mode="wait">
                        <motion.h3
                            key={currentEvent.date}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.4 }}
                            className="text-2xl md:text-3xl font-bold mb-12"
                        >
                            {currentEvent.date}
                        </motion.h3>

                        <motion.div
                            key={currentEvent.imgSrc}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4 }}
                            className="relative mx-auto w-fit max-w-md mb-6"
                        >
                            {/* Border Corner Box */}
                            <div className="absolute inset-0 pointer-events-none">
                                <div className="absolute -top-5 -left-5 w-12 h-12 border-t-4 border-l-4 border-purple-500 rounded-tl-lg" />
                                <div className="absolute -top-5 -right-5 w-12 h-12 border-t-4 border-r-4 border-purple-500 rounded-tr-lg" />
                                <div className="absolute -bottom-5 -left-5 w-12 h-12 border-b-4 border-l-4 border-purple-500 rounded-bl-lg" />
                                <div className="absolute -bottom-5 -right-5 w-12 h-12 border-b-4 border-r-4 border-purple-500 rounded-br-lg" />
                            </div>

                            {/* Image */}
                            <div className="relative w-[280px] sm:w-[300px] md:w-[400px] aspect-video rounded-xl overflow-hidden">
                                <Image
                                    src={currentEvent.imgSrc}
                                    alt="Timeline Event"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Right Arrow */}
                <div className="flex justify-center md:justify-start">
                    <motion.button
                        whileHover={{ x: 4, scale: 1.05 }}
                        whileTap={{ scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        onClick={handleNext}
                        className="p-3 bg-black/50 hover:bg-black/70 rounded-full hover:cursor-pointer"
                    >
                        <ChevronRight className="w-8 h-8" />
                    </motion.button>
                </div>
            </div>

            {/* Description */}
            <div className="w-full flex justify-center mt-10 px-4">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={currentEvent.description}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4 }}
                        className="text-sm md:text-base text-center leading-relaxed w-[280px] sm:w-[300px] md:w-[400px]"
                    >
                        {currentEvent.description}
                    </motion.p>
                </AnimatePresence>
            </div>
        </div>

    );
}
