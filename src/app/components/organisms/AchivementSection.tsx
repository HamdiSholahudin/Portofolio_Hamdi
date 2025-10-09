/** @format */

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AchievementCard from "../molecules/AchivementCard";

/* ===================== Types ===================== */
type ResultsPerYear = Record<string, string[]>;
type AchievementItem = { title: string; logo: string; results: ResultsPerYear };

/* ===================== DATA FLAT (punyamu) ===================== */
const FLAT_RESULTS: ResultsPerYear = {
  "2024": [
    "Best Academic Graduate at the Universitas Islam Nusantara Commencement",
    "Best Graduate Faculty of Engineering, and Electrical Engineering Program",
  ],
  "2023": [
    "Best IoT Project – MySkill MSIB",
    "Best IoT Participant – MySkill MSIB",
    "3rd Outstanding Student Award, Universitas Islam Nusantara",
    "Finalist Student Project Competition Renewable Energy and Environment Conservation Laboratory (REEC) Chiang Mai University",
    "Participant ON-MIPA Physics Level LLDIKTI-Region 4",
    "Finalist Indonesian Student Debate Competition (KDMI), University Level (UNINUS)",
  ],
  "2022": [
    "University Level Outstanding Student-Universitas Islam Nusantara",
    "1st Place Independent Student Entrepreneurship Program (Smart Alarm for 2-Wheeled Vehicles)",
    "Participant Electrical Engineering Competition (EEC) HME FPTK UPI",
  ],
  "2020": ["1st  Place Place 2020 National Santri Day poetry competition"],
};

/* ===================== KATEGORI & ATURAN ===================== */
const CATEGORY_ENGINEERING = "Engineering & Project-Based Awards";
const CATEGORY_ACADEMIC = "Academic & Leadership Honors";

const ENGINEERING_KEYWORDS = [
  // project/tech/competition
  "IoT",
  "Project",
  "Engineering Competition",
  "EEC",
  "Student Entrepreneurship Program",
  "Smart Alarm",
  "Student Project Competition",
  "REEC",
];

const ACADEMIC_KEYWORDS = [
  // akademik/leadership/ilmiah umum
  "Best Graduate",
  "Outstanding Student",
  "ON-MIPA",
  "Indonesian Student Debate Competition",
  "KDMI",
  "poetry", // kompetisi sastra → non-engineering → academic/leadership
  "Representative",
];

/** cek apakah text mengandung salah satu keyword */
function hasAny(text: string, keywords: string[]): boolean {
  const lower = text.toLowerCase();
  return keywords.some((k) => lower.includes(k.toLowerCase()));
}

/** tentukan kategori untuk satu entri */
function classify(
  entry: string
): typeof CATEGORY_ENGINEERING | typeof CATEGORY_ACADEMIC {
  const isEng = hasAny(entry, ENGINEERING_KEYWORDS);
  const isAcad = hasAny(entry, ACADEMIC_KEYWORDS);
  if (isEng && !isAcad) return CATEGORY_ENGINEERING;
  if (!isEng && isAcad) return CATEGORY_ACADEMIC;
  // jika ambigu, pakai aturan prioritas: yang mengandung "IoT"/"Competition"/"Project" → engineering
  if (hasAny(entry, ["IoT", "Project", "Competition", "Engineering"]))
    return CATEGORY_ENGINEERING;
  return CATEGORY_ACADEMIC;
}

/* ===================== BUILD PER CATEGORY ===================== */
function buildCategoryBuckets(flat: ResultsPerYear) {
  const eng: ResultsPerYear = {};
  const acad: ResultsPerYear = {};

  Object.keys(flat).forEach((year) => {
    for (const row of flat[year] ?? []) {
      const cat = classify(row);
      if (cat === CATEGORY_ENGINEERING) {
        if (!eng[year]) eng[year] = [];
        eng[year].push(row);
      } else {
        if (!acad[year]) acad[year] = [];
        acad[year].push(row);
      }
    }
  });

  return { eng, acad };
}

/* sort years desc & dedup */
const sortYearsDesc = (years: string[]) =>
  [...years].sort((a, b) => Number(b) - Number(a));
const dedup = (arr: string[]) => Array.from(new Set(arr.map((s) => s.trim())));

/** normalize untuk AchivementCard: sort tahun & dedup per tahun */
function normalize(
  title: string,
  logo: string,
  results: ResultsPerYear
): AchievementItem & { years: string[] } {
  const years = sortYearsDesc(Object.keys(results));
  const cleaned: ResultsPerYear = {};
  years.forEach((y) => (cleaned[y] = dedup(results[y] || [])));
  return { title, logo, results: cleaned, years };
}

/* ===================== CONSTRUCT ACHIEVEMENTS ===================== */
const { eng, acad } = buildCategoryBuckets(FLAT_RESULTS);

const ACHIEVEMENTS = [
  normalize(CATEGORY_ENGINEERING, "/achievements/Hon_eng.webp", eng),
  normalize(CATEGORY_ACADEMIC, "/achievements/Hon_id.webp", acad),
];

/* total item */
const totalItems = ACHIEVEMENTS.reduce(
  (sum, c) => sum + Object.values(c.results).reduce((a, r) => a + r.length, 0),
  0
);

/* ===================== Component ===================== */
export default function AchievementsSection() {
  return (
    <section
      id='achievements'
      className='relative overflow-hidden py-24 bg-gradient-to-b from-black via-[#0c0716] to-black'
    >
      {/* Soft glow background */}
      <div className='pointer-events-none absolute inset-0'>
        <div className='absolute top-1/3 left-1/2 -translate-x-1/2 h-[50%] w-[70%] rounded-full bg-[#00103b] blur-3xl opacity-99' />
      </div>

      {/* Header */}
      <header className='relative z-10 mb-16 text-center'>
        <h2 className='text-3xl md:text-4xl font-extrabold tracking-tight'>
          <span className='bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent'>
            Achievements
          </span>
        </h2>
        <p className='mt-3 text-sm md:text-base font-semibold text-blue-200'>
          Current Achievements Collected: {totalItems}
        </p>
      </header>

      {/* List (2 kategori) */}
      <div className='relative z-10 mx-auto max-w-5xl px-4'>
        <motion.div
          initial='hidden'
          whileInView='show'
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: { opacity: 1 },
            show: {
              transition: { staggerChildren: 0.08, delayChildren: 0.05 },
            },
          }}
          className='flex flex-col items-center gap-16'
        >
          {ACHIEVEMENTS.map((item) => (
            <motion.div
              key={item.title}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: "easeOut" },
                },
              }}
              className='w-full'
            >
              <AchievementCard
                title={item.title}
                imgSrc={item.logo}
                years={Object.keys(item.results).sort(
                  (a, b) => Number(b) - Number(a)
                )}
                results={item.results}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Maskot kanan bawah */}
      <div className='absolute bottom-4 right-4 hidden md:block'>
        <Image
          src='/bot_happy1.webp'
          alt='Cute bot'
          width={520}
          height={520}
          className='w-[320px] h-[320px] object-contain opacity-90'
          priority={false}
        />
      </div>
    </section>
  );
}
