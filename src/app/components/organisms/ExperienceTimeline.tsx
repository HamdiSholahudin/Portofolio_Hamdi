/** @format */

"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type EmploymentType =
  | "Full-time"
  | "Internship"
  | "Project"
  | "Contract"
  | "Part-time"
  | "Freelance"
  | "Organization"
  | "Other";

interface Experience {
  side?: "left" | "right";
  logo: string;
  title: string;
  company: string;
  date: string;
  type: EmploymentType;
  details: string[];
  stacks?: string[];
}

/* ====== DATA (punyamu) ====== */
const experiences: Experience[] = [
  /* --- Work / Project --- */
  {
    side: "right",
    title: "Hardware Engineer",
    company: "PT Widya Inovasi Indonesia",
    date: "April 2025 - November 2025",
    type: "Contract",
    logo: "/experiences/widya.webp",
    details: [
      "Programmed a GUI application to automate Quality Control (QC), enhancing board testing efficiency and reliability.",
      "Designed 2 custom PCB layouts using KiCad, including an asset tracking system and an optimized microcontroller board for improved system connectivity.",
      "Executed QC for 5+ production-level boards, ensuring technical quality standards.",
      "Validated Battery Management System (BMS) reliability, identifying and resolving 4 critical vulnerabilities.",
      "Authored 5+ key technical documents, including troubleshooting guides and hardware analysis reports.",
    ],
    stacks: [
      "KiCad",
      "EasyEDA",
      "Embedded Systems",
      "GUI",
      "QC",
      "BMS",
      "Documentation",
    ],
  },
  {
    side: "left",
    title: "Technical Lead",
    company: "UNINUS Smart Greenhouse Project",
    date: "September 2024 - January 2025",
    type: "Project",
    logo: "/experiences/uninus.webp",
    details: [
      "Led the development of 3 IoT-based Smart Greenhouse systems for climate control and hydro/aeroponic management.",
      "Managed a team of 8+ engineering students in integrating technological solutions to enhance crop yields and energy efficiency.",
      "Optimized sensor data processing, reducing system errors by 20%.",
      "Developed operational training programs for system maintenance and troubleshooting.",
    ],
    stacks: [
      "IoT",
      "Embedded Systems",
      "PCB Design",
      "Hardware Integration",
      "Management",
      "Team Leadership",
    ],
  },
  {
    side: "right",
    title: "Associate Hardware Engineer",
    company: "PT. Datacakra Solusi Jaganata",
    date: "October 2023 - April 2024",
    type: "Internship",
    logo: "/experiences/datacakra.webp",
    details: [
      "Assembled 6 paper moisture detectors with Bluetooth connectivity.",
      "Prototyped a LoRaWAN-based fire detection device, validating data transmission up to 2km to the Antares IoT platform.",
      "Engineered an IoT system for 17 flood detection sensors in the BSD area.",
      "Installed 12 new IoT GPS devices and maintained 15 units for logistics car fleets.",
      "Contributed to the installation and wiring of 2 car fast charging panels and 1 motorbike fast charging panel prototype.",
    ],
    stacks: ["LoRaWAN", "Bluetooth", "STM32", "Hardware Assembly", "Wiring"],
  },
  {
    side: "left",
    title: "Embedded System Engineer",
    company: "PT. Havo Smart Industry",
    date: "April 2022 - June 2022",
    type: "Internship",
    logo: "/experiences/havo.webp",
    details: [
      "Analyzed IoT device needs in Industry 4.0.",
      "Engineered Smart Water Reservoirs, reducing water wastage by 40% and generating significant client cost savings.",
      "Designed and created 2 single-layer PCB layouts.",
    ],
    stacks: ["IoT", "Embedded Systems", "PCB Design", "Hardware Prototyping"],
  },

  /* --- Organization / Leadership --- */
  {
    side: "right",
    title: "Directorate General MBKM | Education and Culture Division",
    company: "Students Council of Universitas Islam Nusantara",
    date: "September 2023 – July 2024",
    type: "Organization",
    logo: "/experiences/dema.webp",
    details: [
      "Monitored 8 MBKM programs and researched 120 MBKM participants at Universitas Islam Nusantara.",
      "Formulated campus MBKM program guidelines in collaboration with the student affairs department.",
      "Organized and conducted MBKM webinars and debriefings.",
    ],
    stacks: [
      "Leadership",
      "Time Management",
      "Public Speaking",
      "Collaboration",
    ],
  },
  {
    side: "left",
    title: "Vice President of Student Senate",
    company: "Senate of FTEK Universitas Islam Nusantara",
    date: "Januari 2023 – Agustus 2023",
    type: "Organization",
    logo: "/experiences/senat_ftek.webp",
    details: [
      "Assisted the chairman of the senate in managing and supervising the activities and programs of engineering student organizations.",
      "Coordinated the implementation of 4 major events of the Faculty Senate and 10 events of the Student Association.",
      "Oversaw coordination with 3 organizations under the Engineering Student Senate.",
    ],
    stacks: ["Leadership", "Problem Solving", "Public Speaking", "Teamwork"],
  },
  {
    side: "right",
    title: "Head of Research and Potential Development Department",
    company: "HME Universitas Islam Nusantara",
    date: "September 2021 - September 2022",
    type: "Organization",
    logo: "/experiences/hme.webp",
    details: [
      "Created and coordinated 5 works programs, 20+ Instagram posts, 4 student research surveys, and 2 events for potential Electrical Engineering students.",
      "Authored 4 training modules and conducted 20+ trainings in robotics, IoT, algorithms, and basic electrical engineering.",
    ],
    stacks: [
      "Teamwork",
      "Time Management",
      "Documentation",
      "Collaboration",
      "Training Creation",
    ],
  },
];

/* ====== HELPERS: parsing & sorting ====== */
const MONTH_INDEX: Record<string, number> = {
  // EN
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
  // ID
  januari: 0,
  februari: 1,
  maret: 2,
  mei: 4,
  juni: 5,
  juli: 6,
  agustus: 7,
  agu: 7,
  agt: 7,
  oktober: 9,
  okt: 9,
  desember: 11,
  des: 11,
};

function parseMonYear(token: string): Date | null {
  if (!token) return null;
  const clean = token.trim().replace(/\./g, "").replace(/\s+/g, " ");
  const parts = clean.split(" ");
  if (parts.length < 2) return null;
  const [monRaw, yearRaw] = [parts[0], parts[1]];
  const m = MONTH_INDEX[monRaw.toLowerCase()];
  const y = Number(yearRaw);
  if (Number.isNaN(m) || Number.isNaN(y)) return null;
  return new Date(y, m, 1);
}

function parseRange(range: string): {
  start: Date;
  end: Date;
  ongoing: boolean;
} {
  const normalized = range.replace(/[–—]/g, "-");
  const [startStr, endStrRaw] = normalized.split(" - ").map((s) => s.trim());
  const start = parseMonYear(startStr)!;
  const ongoing =
    !endStrRaw || /^(now|current|sekarang|berjalan)$/i.test(endStrRaw);
  const end = ongoing ? new Date() : parseMonYear(endStrRaw) ?? new Date();
  return { start, end, ongoing };
}

function sortByRangeDesc(a: Experience, b: Experience) {
  const A = parseRange(a.date);
  const B = parseRange(b.date);
  if (A.ongoing !== B.ongoing) return A.ongoing ? -1 : 1;
  if (B.end.getTime() !== A.end.getTime())
    return B.end.getTime() - A.end.getTime();
  return B.start.getTime() - A.start.getTime();
}

const workExperiences = experiences
  .filter((e) => e.type !== "Organization")
  .sort(sortByRangeDesc);
const orgExperiences = experiences
  .filter((e) => e.type === "Organization")
  .sort(sortByRangeDesc);
const displayExperiences = [...workExperiences, ...orgExperiences];

/* ====== UTIL DURASI TOTAL (tetap) ====== */
const iconStacks = [
  "cpp",
  "ros",
  "python",
  "git",
  "ubuntu",
  "bash",
  "docker",
  "gazebo",
  "react",
  "nodejs",
  "matlab",
  "golang",
];

function diffInMonths(a: Date, b: Date) {
  return (
    (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()) + 1
  );
}
const getTotalMonths = (range: string): number => {
  const { start, end } = parseRange(range);
  return diffInMonths(start, end);
};
const totalExperienceMonths = displayExperiences.reduce(
  (t, e) => t + getTotalMonths(e.date),
  0
);

/* ====== TITLE GRADIENT  ====== */
const WORK_TITLE_GRADIENT = "from-cyan-400 to-fuchsia-400";
const ORG_TITLE_GRADIENT = "from-indigo-300 to-violet-400";

function titleGradient(type: EmploymentType) {
  return type === "Organization" ? ORG_TITLE_GRADIENT : WORK_TITLE_GRADIENT;
}

function ribbonStyle(type: EmploymentType) {
  switch (type) {
    case "Full-time":
      return "bg-emerald-500 text-emerald-950 border-emerald-400/60";
    case "Internship":
      return "bg-cyan-400 text-cyan-950 border-cyan-300/70";
    case "Project":
      return "bg-violet-400 text-violet-950 border-violet-300/70";
    case "Contract":
      return "bg-amber-400 text-amber-950 border-amber-300/70";
    case "Part-time":
      return "bg-blue-400 text-blue-950 border-blue-300/70";
    case "Freelance":
      return "bg-rose-400 text-rose-950 border-rose-300/70";
    case "Organization":
      return "bg-indigo-400 text-indigo-950 border-indigo-300/70";
    default:
      return "bg-slate-300 text-slate-900 border-white/40";
  }
}

export default function ExperienceTimeline() {
  const years = Math.floor(totalExperienceMonths / 12);
  const months = totalExperienceMonths % 12;

  return (
    <section
      id='experiences'
      className='relative min-h-screen bg-gradient-to-b from-[#34377C] to-black flex items-center py-16'
    >
      {/* dekorasi soft */}
      <div className='pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl' />
      <div className='pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl' />

      <div className='mx-auto max-w-6xl px-4'>
        <header className='mb-14 text-center'>
          <h2 className='text-4xl md:text-5xl font-extrabold tracking-tight text-white'>
            Experiences
          </h2>
          <p className='mt-3 text-cyan-200/85 text-base md:text-lg font-medium'>
            Total Experience: {years} year{years !== 1 ? "s" : ""}{" "}
            {months > 0 ? `${months} month${months !== 1 ? "s" : ""}` : ""}
          </p>
        </header>

        <div className='relative'>
          <div className='hidden md:block pointer-events-none absolute top-0 bottom-0 left-[32%] -translate-x-1/2 w-[2px] bg-white/24' />
          <div className='relative z-10 flex flex-col gap-12 md:gap-16'>
            {displayExperiences.map((exp, index) => (
              <motion.div
                key={`${exp.title}-${exp.company}-${exp.date}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                  delay: index * 0.06,
                }}
                viewport={{ once: true, amount: 0.2 }}
                className='grid md:grid-cols-[32%_2px_1fr] items-center'
              >
                {/* ICON AREA */}
                <div className='relative hidden md:grid col-[1/2] grid-cols-[auto_1fr] items-center justify-end pr-6 gap-6'>
                  {/* Icon with background glow behind */}
                  <div className='relative isolate'>
                    {/* GLOW di belakang */}
                    <div className='pointer-events-none absolute inset-0 -z-10 flex items-center justify-center'>
                      <div className='size-[130px] rounded-full blur-2xl bg-cyan-400/25 animate-pulse [animation-duration:3.2s] [animation-timing-function:ease-in-out]' />
                    </div>

                    {/* BULATAN ICON */}
                    <div className='relative z-10 size-[88px] rounded-full bg-[#0b0d18] border-4 border-cyan-400 grid place-items-center shadow-[0_0_32px_rgba(34,211,238,0.3)]'>
                      <Image
                        src={exp.logo}
                        alt=''
                        width={72}
                        height={72}
                        className='object-contain w-11 h-11'
                      />
                    </div>
                  </div>

                  {/* dashed dari icon → line */}
                  <span className='h-px w-full border-t border-dashed border-cyan-300/70' />
                </div>

                {/* CENTER LINE spacer */}
                <div className='hidden md:block col-[2/3] h-full' />

                {/* ICON MOBILE */}
                <div className='md:hidden mb-4 w-full flex justify-center col-span-3'>
                  <div className='relative isolate'>
                    {/* GLOW di belakang */}
                    <div className='pointer-events-none absolute inset-0 -z-10 flex items-center justify-center'>
                      <div className='size-[100px] rounded-full blur-2xl bg-cyan-400/25 animate-pulse [animation-duration:3.2s] [animation-timing-function:ease-in-out]' />
                    </div>

                    {/* BULATAN ICON */}
                    <div className='relative z-10 size-[68px] rounded-full bg-[#0b0d18] border-4 border-cyan-400 grid place-items-center shadow-[0_0_24px_rgba(34,211,238,0.28)]'>
                      <Image
                        src={exp.logo}
                        alt=''
                        width={60}
                        height={60}
                        className='object-contain w-10 h-10'
                      />
                    </div>
                  </div>
                </div>

                {/* CARD AREA */}
                <div className='relative col-[3/4] w-full md:pl-6'>
                  <div className='grid grid-cols-[28px_1fr] items-center'>
                    <span className='h-px w-full border-t border-dashed border-cyan-300/70' />
                    <div className='relative rounded-2xl p-[1px] bg-gradient-to-br from-cyan-400/55 via-fuchsia-500/35 to-transparent'>
                      <div className='relative rounded-2xl bg-[#0f1226]/90 backdrop-blur-md border border-white/10 p-6 md:p-7 lg:p-8 shadow-[0_10px_40px_rgba(0,0,0,0.35)] hover:shadow-[0_12px_58px_rgba(34,211,238,0.18)] hover:-translate-y-0.5 transition'>
                        {/* RIBBON pojok kanan atas */}
                        <div
                          className={`absolute -top-2 -right-2 rotate-6 rounded-md border px-2 py-1 text-[11px] font-bold shadow-sm ${ribbonStyle(
                            exp.type
                          )}`}
                          title={exp.type}
                        >
                          {exp.type}
                        </div>

                        {/* Header: TITLE (gradient seragam per kategori) + DATE di bawah judul */}
                        <div className='flex flex-col gap-1'>
                          <h3
                            className={`text-xl md:text-2xl lg:text-[26px] font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r ${titleGradient(
                              exp.type
                            )}`}
                          >
                            {exp.title}
                          </h3>
                          <div className='flex items-center gap-2 text-[12.5px] md:text-[13.5px] text-cyan-200/85'>
                            <span className='inline-block size-1.5 rounded-full bg-cyan-300/80' />
                            <span className='font-semibold tracking-wide'>
                              {exp.date}
                            </span>
                          </div>
                        </div>

                        {/* Company / Org */}
                        <p className='mt-1 text-sm md:text-base text-slate-300'>
                          {exp.company}
                        </p>

                        {/* Details */}
                        <ul className='mt-4 grid gap-2 text-[13.5px] md:text-[15px] leading-relaxed text-slate-200/90'>
                          {exp.details.map((d, i) => (
                            <li key={i} className='pl-4 relative'>
                              <span className='absolute left-0 top-2 size-1.5 rounded-full bg-cyan-300/80' />
                              {d}
                            </li>
                          ))}
                        </ul>

                        {/* Stacks */}
                        {exp.stacks?.length ? (
                          <div className='mt-5 flex flex-wrap gap-2'>
                            {exp.stacks.map((stack, idx) =>
                              iconStacks.includes(stack.toLowerCase()) ? (
                                <Image
                                  key={idx}
                                  src={`/techstack/${stack.toLowerCase()}.webp`}
                                  alt={stack}
                                  width={32}
                                  height={32}
                                  className='w-8 h-8 object-contain'
                                  title={stack.toUpperCase()}
                                />
                              ) : (
                                <span
                                  key={idx}
                                  className='px-2.5 py-1 rounded-md text-[11.5px] font-semibold bg-slate-200 text-slate-900'
                                >
                                  {stack}
                                </span>
                              )
                            )}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
