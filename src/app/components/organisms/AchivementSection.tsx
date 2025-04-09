"use client"
import Image from "next/image";
import AchievementCard from "../molecules/AchivementCard";
import { motion } from "framer-motion";

const achievements = [
    {
        title: "Kontes Robot Indonesia",
        logo: "/achievements/kri_logo.png",
        years: ["2021", "2022", "2023"],
        results: {
            "2021": ["2nd Place KRSBI-B Regional II", "2nd Place KRSBI-B National", "Grand Champion"],
            "2022": ["1st KRSBI-B Regional II", "1st KRSBI-B National", "Nomination Best Strategy", "Grand Champion"],
            "2023": ["2nd KRSBI-B Regional II", "3rd KRSBI-B National", "Nomination Best Strategy", "Grand Champion"],
        },
    },
    {
        title: "Robocup",
        logo: "/achievements/robocup_logo.png",
        years: ["2022"],
        results: {
            "2022": ["3rd Place"],
        },
    },
    {
        title: "FIRA RoboWorldCup",
        logo: "/achievements/fira_logo.png",
        years: ["2023"],
        results: {
            "2023": ["1st Place Autonomous Car Simulation"],
        },
    },
    {
        title: "Robocup Asia Pacific",
        logo: "/achievements/rcap_logo.png",
        years: ["2021", "2022"],
        results: {
            "2021": ["2nd Place Video Challenge", "4th Place Scientific Challenge"],
            "2022": ["1st Place Open Challenge", "1st Place Cooperation Challenge"],
        },
    },];

export default function AchievementsSection() {
    return (
        <section className="relative bg-black py-24 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-[#1f012f] rounded-full blur-3xl opacity-90 z-0" />
            <h2 className="text-center text-blue-400 text-3xl md:text-4xl font-bold mb-5">
                Achivements
            </h2>

            <h2 className="text-center text-blue-200 font-bold mb-20">
                Current Achivements Collected: {
                    Object.values(achievements).reduce((total, comp) => {
                        return total + Object.values(comp.results).flat().length;
                    }, 0)
                }
            </h2>

            <div className="relative max-w-5xl mx-auto px-4">
                <div className="w-full flex flex-col items-center gap-16 relative z-10">
                    {/* 1st Card + Achievements */}
                    {achievements.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <AchievementCard
                                title={item.title}
                                imgSrc={item.logo}
                                years={item.years}
                                results={item.results}
                            />
                        </motion.div>
                    ))}

                </div>
            </div>

            {/* Optional Cute Bot on bottom-left */}
            <div className="absolute bottom-4 right-4 w-160 opacity-90 hidden md:block">
                <Image src="/bot_angry.png" alt="Cute bot" width={520} height={520} />
            </div>
        </section>
    );
}
