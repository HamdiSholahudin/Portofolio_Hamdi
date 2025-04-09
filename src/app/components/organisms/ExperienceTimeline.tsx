"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Experience {
    side: "left" | "right";
    logo: string;
    title: string;
    company: string;
    date: string;
    details: string[];
    stacks?: string[]; // Add this line
}

const experiences: Experience[] = [
    {
        side: "right",
        title: "Junior Robot Software Engineer (Research Team)",
        company: "IRIS",
        date: "May 2021 - Jul 2022",
        logo: "/experiences/iris.webp",
        details: [
            "Learned ROS and C++ programming fundamentals.",
            "Developed and maintained robot control software using C++ and ROS.",
            "Studied kinematics and control systems for wheeled robots.",
            "Assisted in data collection and parameter tuning for autonomous systems.",
        ],
        stacks: ["cpp", "ros", "python", "git", "ubuntu"],
    },
    {
        side: "left",
        title: "Lead Robot Software Engineer (Research Team)",
        company: "IRIS",
        date: "Jul 2022 - Aug 2023",
        logo: "/experiences/iris.webp",
        details: [
            "Refactored a legacy codebase in just 1 month with a team of 2.",
            "Reorganized the team's GitHub repositories and workflows.",
            "Developed potential field algorithms for obstacle avoidance and path planning.",
            "Built the core software for an autonomous vehicle simulation.",
            "Designed and implemented a goalkeeper algorithm for a robotic soccer system.",
            "Contributed to localization algorithm research.",
            "Managed a 7-member programming team and led 4 major research initiatives in one year.",
        ],
        stacks: ["cpp", "ros", "python", "git", "ubuntu", "bash", "Management"],
    },
    {
        side: "right",
        title: "Robot Interface Engineer (Contract)",
        company: "PUI-AIHeS",
        date: "Mar 2023 - Jan 2024",
        logo: "/experiences/aihes.webp",
        details: [
            "Developed a user interface for the RYAN robot using Node.js and React.",
            "Integrated robot communication protocols to control UI displays dynamically.",
        ],
        stacks: ["react", "nodejs"],
    },
    {
        side: "left",
        title: "Research and Development Engineer (Internship)",
        company: "PUI-AIHeS",
        date: "Aug 2023 - Dec 2023",
        logo: "/experiences/aihes.webp",
        details: [
            "Invented a new obstacle avoidance method using a custom-designed mathematical equation—entirely conditional-free.",
            "Built and configured advanced simulation environments using Gazebo for robot testing and development.",
        ],
        stacks: ["cpp", "ros", "gazebo", "git", "ubuntu", "bash"],
    },
    {
        side: "right",
        title: "Robot Software Engineer (Fulltime)",
        company: "Widya Robotics",
        date: "Feb 2024 - Feb 2025",
        logo: "/experiences/widya.webp",
        details: [
            "Engineered the Automatic Load Scanner Robot with ROS Noetic.",
            "Developed communication bridges between ROS systems and a desktop application.",
            "Processed LIDAR and Point Cloud data for environment perception.",
            "Enhanced system accuracy and reliability across deployments.",
            "Maintained over 20 robots deployed on-site.",
            "Delivered 5 major feature rollouts within one year.",
            "Collaborated closely with hardware, mechanical, and software teams to ensure smooth product development.",
        ],
        stacks: ["cpp", "ros", "gazebo", "git", "ubuntu", "bash", "PCL"],
    },
    {
        side: "left",
        title: "Robot Software Engineer (Freelance Project Based)",
        company: "Kakarobot",
        date: "Mar 2025 - Now",
        logo: "/experiences/kakarobot.webp",
        details: [
            "Built an autonomous service robot with full path planning and obstacle avoidance.",
            "Developed a centralized communication system for multi-agent coordination in robotic soccer systems.",
        ],
        stacks: ["cpp", "ros", "gazebo", "git", "ubuntu", "bash", "PCL", "matlab"],
    },
    {
        side: "right",
        title: "Self Employed (Freelance)",
        company: "Jivanusa Robotics",
        date: "Jan 2025 - Current",
        logo: "/experiences/jiva.webp",
        details: [
            "Established core project documentation templates and processes.",
            "Developed a photobooth application using React and Go.",
            "Led the design of an autonomous car platform using ROS.",
        ],
        stacks: [
            "cpp",
            "ros",
            "gazebo",
            "bash",
            "matlab",
            "golang",
            "nodejs",
            "react",
            "Management",
        ],
    },
    {
        side: "left",
        title: "Senior Robot Software Engineer (Fulltime)",
        company: "Widya Robotics",
        date: "Feb 2025 - Current",
        logo: "/experiences/widya.webp",
        details: [
            "Improved system safety protocols across multiple platforms.",
            "Continued collaboration with cross-functional teams to optimize systems.",
            "Initiated and standardized ROS engineering documentation processes.",
            "Maintained and organized GitLab repositories.",
        ],
        stacks: ["cpp", "ros", "gazebo", "git", "ubuntu", "bash", "PCL", "Management"],
    },
];


export default function ExperienceTimeline() {
    const iconStacks = ["cpp", "ros", "python", "git", "ubuntu", "bash", "docker", "gazebo", "react", "nodejs", "matlab", "golang",];

    const getTotalMonths = (startDate: string, endDate?: string): number => {
        const [startMonth, startYear] = startDate.split(" ");
        const start = new Date(`${startMonth} 1, ${startYear}`);
        const end = endDate && !["Now", "Current"].includes(endDate)
            ? new Date(endDate.split(" ").reverse().join(" "))
            : new Date();

        const months =
            (end.getFullYear() - start.getFullYear()) * 12 +
            (end.getMonth() - start.getMonth());

        return months + 1;
    };


    const totalExperienceMonths = experiences.reduce((total, exp) => {
        const [startStr, endStr] = exp.date.split(" - ");
        return total + getTotalMonths(startStr, endStr);
    }, 0);

    const years = Math.floor(totalExperienceMonths / 12);
    const months = totalExperienceMonths % 12;

    return (
        <section className="relative bg-gradient-to-b from-black to-[#1f012f] py-24 overflow-hidden" id="experiences">
            <h2 className="text-center text-blue-400 text-4xl font-bold mb-4">Experiences</h2>
            <h2 className="text-center text-blue-200 text-xl font-bold mb-16">
                Total Experience: {years} year{years !== 1 ? "s" : ""} {months > 0 ? `${months} month${months !== 1 ? "s" : ""}` : ""}
            </h2>

            <div className="relative max-w-5xl mx-auto px-4">
                {/* Vertical Line (hidden on small screens) */}
                <div className="hidden md:block absolute top-0 bottom-0 left-1/2 transform -translate-x-1/2 w-1 bg-white/30 z-0" />

                {/* Timeline Items */}
                <div className="flex flex-col gap-20 relative z-10">
                    {experiences.map((exp, index) => {
                        const isRight = exp.side === "right";

                        return (
                            <motion.div
                                key={index}
                                className="flex flex-col md:flex-row items-center md:items-stretch"
                                initial={{ opacity: 0, x: isRight ? 100 : -100 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                                viewport={{ once: true }}
                            >
                                {/* Handle mobile: always full width, no left/right logic */}
                                <div className={`w-full md:w-1/2 px-6 ${isRight ? "md:ml-auto" : "md:mr-auto"} relative`}>
                                    {/* Bubble Point */}
                                    <div className={`absolute hidden md:block ${isRight ? "-left-10" : "-right-10"} top-1/2 transform -translate-y-1/2 z-20`}>
                                        <div className="w-20 h-20 rounded-full bg-black border-4 border-cyan-400 flex items-center justify-center text-white text-sm font-bold animate-pulse">
                                            <Image src={exp.logo} className="object-fit w-10" width={400} height={400} alt="" />
                                        </div>
                                    </div>

                                    {/* Mobile Bubble on top */}
                                    <div className="block md:hidden mb-4 w-full flex justify-center">
                                        <div className="w-16 h-16 rounded-full bg-black border-4 border-cyan-400 flex items-center justify-center text-white text-sm font-bold animate-pulse">
                                            <Image src={exp.logo} className="object-fit w-8" width={400} height={400} alt="" />
                                        </div>
                                    </div>

                                    {/* Card */}
                                    <div className={`
                                bg-purple-900 text-white rounded-md shadow-lg p-6 relative
                                hover:scale-[1.02] transition duration-300 ease-in-out
                                before:absolute before:w-1 before:h-1/2 before:bg-cyan-400
                                after:absolute after:w-1/2 after:h-1 after:bg-cyan-400
                                ${isRight
                                            ? "md:ml-10 before:right-0 before:top-1/2 after:right-0 after:bottom-0"
                                            : "md:mr-10 before:left-0 before:top-1/2 after:left-0 after:bottom-0"}
                            `}>
                                        <h3 className="font-bold text-lg mb-1">{exp.title}</h3>
                                        <p className="text-sm text-gray-300 mb-2">{exp.company}</p>
                                        <p className="text-xs text-gray-400 mb-4">{exp.date}</p>
                                        <ul className="list-disc list-inside text-sm space-y-1">
                                            {exp.details.map((d, i) => (
                                                <li key={i}>{d}</li>
                                            ))}
                                        </ul>
                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {exp.stacks?.length !== 0 &&
                                                exp.stacks?.map((stack, idx) =>
                                                    iconStacks.includes(stack.toLowerCase()) ? (
                                                        <Image
                                                            key={idx}
                                                            src={`/techstack/${stack.toLowerCase()}.webp`}
                                                            alt={stack}
                                                            width={400}
                                                            height={400}
                                                            className="w-8 h-8 object-contain"
                                                            title={stack.toUpperCase()}
                                                        />
                                                    ) : (
                                                        <span
                                                            key={idx}
                                                            className="px-2 py-2 bg-gray-400 text-black text-xs rounded-md font-semibold"
                                                        >
                                                            {stack}
                                                        </span>
                                                    )
                                                )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>

    );
}
