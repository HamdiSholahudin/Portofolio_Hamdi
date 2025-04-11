"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
    return (
        <section className="relative bg-gradient-to-b from-black to-[#413072] min-h-screen flex items-center py-12">
            <div className="container mx-auto px-6 flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-white w-full lg:max-w-xl"
                >
                    <h3 className="text-lg">Hello Fellas</h3>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
                        I am <span className="text-blue-500">Danendra Clevero Ananada</span>
                    </h1>
                    <p className="text-gray-400 mt-2 text-sm sm:text-base">
                        Robotics & Website Enthusiast
                    </p>
                    <hr className="my-4 border-t border-white" />
                    <h4 className="text-md sm:text-xl font-bold text-blue-400 mt-4 drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]">
                        &quot;Turning Code into Motion&quot;
                    </h4>
                    <p className="text-gray-300 mt-2 leading-relaxed text-sm sm:text-base">
                        With more than 4 years of experience in ROS, I specialize in crafting intelligent software for advanced robotics. From precise control algorithms to immersive simulations, my focus is on creating innovative solutions that push the boundaries of what’s possible in robotics.
                    </p>

                    <div className="mt-6 flex flex-col sm:flex-row gap-4">
                        <motion.a
                            href="/docs/Resume ATS Robotic Danendra.pdf"
                            download
                            whileHover={{ scale: 1.05, boxShadow: "0 0 12px rgba(59,130,246,0.7)" }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-blue-500 text-white px-6 py-2 rounded-lg text-center"
                        >
                            Download CV
                        </motion.a>

                        <motion.a
                            whileHover={{ scale: 1.05, boxShadow: "0 0 12px rgba(255,255,255,0.4)" }}
                            whileTap={{ scale: 0.98 }}
                            className="border border-gray-500 text-white px-6 py-2 rounded-lg text-center"
                            href="#experiences"
                        >
                            My Experiences
                        </motion.a>

                        <motion.a
                            whileHover={{ scale: 1.05, boxShadow: "0 0 12px rgba(255,255,255,0.4)" }}
                            whileTap={{ scale: 0.98 }}
                            className="border border-gray-500 text-white px-6 py-2 rounded-lg text-center"
                            href="#publications"
                        >
                            My Publications
                        </motion.a>
                    </div>
                </motion.div>

                {/* Image + Blobs */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className="relative w-full flex justify-center items-center lg:w-[50%] sm:w-[30%]"
                >
                    {/* Blobs */}
                    <Image
                        src="/blob_behind_top.svg"
                        alt="Blob Behind Top"
                        width={400}
                        height={400}
                        className="absolute top-0 right-4 lg:right-0 w-48 md:w-64 z-0 lg:w-[40rem] lg:h-[40rem]"
                    />
                    <Image
                        src="/blob_behind_bottom.svg"
                        alt="Blob Behind Bottom"
                        width={400}
                        height={400}
                        className="absolute bottom-0 right-4 lg:right-0 w-48 md:w-64 z-0 lg:w-[40rem] lg:h-[40rem]"
                    />

                    {/* Pict of myself */}
                    <motion.div
                        whileHover={{ scale: 1.05, rotate: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="relative z-10"
                    >
                        <Image
                            src="/my_picture.webp"
                            alt="Danendra Clevero Ananada"
                            width={500}
                            height={500}
                            className="w-80 h-80 sm:w-96 sm:h-96 lg:w-[40rem] lg:h-[40rem] object-contain"
                        />
                    </motion.div>

                    {/* Front Blob */}
                    <Image
                        src="/blob_front.svg"
                        alt="Blob Front"
                        width={400}
                        height={400}
                        className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-48 md:w-64 lg:w-[23rem] lg:h-[23rem] z-20"
                    />

                    {/* Glow */}
                    <div className="absolute -bottom-6 -right-6 lg:right-36 w-24 h-24 bg-blue-500 rounded-full blur-2xl opacity-50 z-0"></div>
                </motion.div>
            </div>
        </section>
    );
}
