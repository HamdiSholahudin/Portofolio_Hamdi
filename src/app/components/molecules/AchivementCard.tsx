/** @format */

"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface AchievementCardProps {
  title: string;
  imgSrc: string;
  /** opsional: kalau tidak dikirim, otomatis diambil dari Object.keys(results) */
  years?: string[];
  results: Partial<Record<string, string[]>>;
}

/* ====== badge styles per rank ====== */
const RANK_STYLES: Record<string, string> = {
  best: "bg-gradient-to-br from-cyan-500 to-sky-500 text-white",
  "1st": "bg-gradient-to-br from-blue-600 to-indigo-600 text-white",
  "2nd": "bg-gradient-to-br from-slate-500 to-slate-600 text-white",
  "3rd": "bg-gradient-to-br from-amber-500 to-orange-500 text-white",
  finalist: "bg-gradient-to-br from-fuchsia-500 to-pink-600 text-white",
  representative: "bg-gradient-to-br from-emerald-500 to-teal-500 text-white",
  participant: "bg-gradient-to-br from-gray-500 to-slate-600 text-white",
  outstanding: "bg-gradient-to-br from-violet-500 to-purple-600 text-white",
  default: "bg-gradient-to-br from-slate-500 to-slate-600 text-white",
};

/* Pisahkan badge + teks, support format:
   - "Best — Judul ..."
   - "1st Place — Judul ..." => "1st"
   - "3rd Judul ..." (tanpa dash) */
function splitBadgeAndText(raw: string): { badge: string; text: string } {
  const s = raw.trim().replace(/\s+/g, " ");

  const dash = s.split("—");
  if (dash.length > 1) {
    const left = dash[0]
      .trim()
      .replace(/\bPlace\b/gi, "")
      .trim();
    const right = dash.slice(1).join("—").trim();
    return { badge: left, text: right };
  }

  const m = s.match(
    /^(Best\b|[123](?:st|nd|rd)\b(?:\s+Place)?|Finalist\b|Representative\b|Participant\b|Outstanding\b)\s+(.+)$/i
  );
  if (m)
    return { badge: m[1].replace(/\bPlace\b/gi, "").trim(), text: m[2].trim() };

  const [first, ...rest] = s.split(" ");
  return { badge: first, text: rest.join(" ").trim() };
}

function badgeClassOf(badge: string): string {
  const k = badge.toLowerCase();
  if (k.startsWith("best")) return RANK_STYLES.best;
  if (k.startsWith("1st")) return RANK_STYLES["1st"];
  if (k.startsWith("2nd")) return RANK_STYLES["2nd"];
  if (k.startsWith("3rd")) return RANK_STYLES["3rd"];
  if (k.startsWith("finalist")) return RANK_STYLES.finalist;
  if (k.startsWith("representative")) return RANK_STYLES.representative;
  if (k.startsWith("participant")) return RANK_STYLES.participant;
  if (k.startsWith("outstanding")) return RANK_STYLES.outstanding;
  return RANK_STYLES.default;
}

export default function AchievementCard({
  title,
  imgSrc,
  years,
  results,
}: AchievementCardProps) {
  /** Ambil tahun dari props ATAU dari results; sort desc; aman kalau kosong */
  const localYears = useMemo(() => {
    const fromProp = Array.isArray(years) ? years : [];
    const fromResults = results ? Object.keys(results) : [];
    const base = fromProp.length ? fromProp : fromResults;
    return [...base]
      .map((y) => String(y).trim())
      .filter(Boolean)
      .sort((a, b) => Number(b) - Number(a));
  }, [years, results]);

  /** Tahun awal & state aman */
  const initialYear = localYears.length > 0 ? localYears[0] : "";
  const [selectedYear, setSelectedYear] = useState(initialYear);

  /** Data baris per tahun (fallback array kosong) */
  const rows = useMemo(() => {
    if (!selectedYear) return [];
    const arr = results?.[selectedYear] ?? [];
    return Array.isArray(arr) ? arr.filter(Boolean) : [];
  }, [results, selectedYear]);

  return (
    <div className='flex flex-col md:grid md:grid-cols-[360px_1fr] gap-8 md:gap-12 items-start'>
      {/* ===== KARTU KIRI (LEBAR) ===== */}
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className='relative mx-auto md:mx-0 w-[300px] md:w-[340px] rounded-2xl bg-gradient-to-b from-[#071638] via-[#061232] to-[#000354] ring-1 ring-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.35)] px-6 py-7 flex flex-col items-center gap-7'
      >
        {/* tab atas */}
        <div className='absolute -top-2 left-1/2 -translate-x-1/2 h-3 w-40 rounded-t-full bg-blue-500/75 blur-[1px]' />

        {/* title */}
        <h3 className='text-white text-lg md:text-xl font-semibold leading-snug text-center'>
          {title}
        </h3>

        {/* logo */}
        <div className='relative grid place-items-center'>
          <div className='relative h-34 w-30 rounded-full grid place-items-center bg-[#130b22] shadow-[inset_0_0_14px_rgba(0,0,0,.45)]'>
            <div className='absolute inset-0 rounded-full bg-white/5' />
            <Image
              src={imgSrc || "/placeholder.svg"}
              alt={title}
              width={140}
              height={140}
              className='object-contain w-20 h-20'
            />
          </div>
        </div>

        {/* year chips (render hanya kalau ada tahun) */}
        {localYears.length > 0 && (
          <div className='mt-1 flex flex-wrap justify-center gap-2.5'>
            {localYears.map((y) => {
              const active = y === selectedYear;
              return (
                <button
                  key={y}
                  onClick={() => setSelectedYear(y)}
                  className={[
                    "min-w-[64px] h-8 px-3 rounded-full text-xs font-bold transition ring-1",
                    active
                      ? "bg-blue-500 text-white ring-blue-400"
                      : "bg-black text-white/80 ring-white/10 hover:bg-white/10",
                  ].join(" ")}
                  aria-pressed={active}
                >
                  {y}
                </button>
              );
            })}
          </div>
        )}
      </motion.div>

      {/* ===== TIMELINE KANAN ===== */}
      <div className='relative w-full'>
        {/* garis vertikal */}
        <span className='pointer-events-none absolute left-[20px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-white/40 via-white/25 to-white/10' />

        <AnimatePresence mode='wait'>
          <motion.ul
            key={selectedYear || "empty"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className='flex flex-col gap-3 md:gap-4'
          >
            {rows.length === 0 && (
              <li className='pl-12 text-slate-300/80 text-sm'>
                No items available.
              </li>
            )}

            {rows.map((raw, i) => {
              const { badge, text } = splitBadgeAndText(raw);
              const badgeCls = badgeClassOf(badge);

              return (
                <motion.li
                  key={`${selectedYear}-${i}`}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.22, delay: i * 0.05 }}
                  className='relative pl-10 md:pl-12 py-0.5'
                >
                  {/* dot */}
                  <span className='absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-[#0f1226] ring-2 ring-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.35)]' />

                  {/* grid dua kolom → teks lurus rapi */}
                  <div
                    className='grid items-center gap-4 md:gap-4'
                    style={{ gridTemplateColumns: "120px 1fr" }}
                  >
                    <span
                      className={[
                        "w-fit rounded-full px-3.5 py-1 text-[13px] font-extrabold tracking-wide tabular-nums shadow ring-1 ring-white/15",
                        badgeCls,
                      ].join(" ")}
                    >
                      {badge}
                    </span>

                    {/* teks tanpa box/abu-abu */}
                    <p className='text-slate-200/95 text-[14px] leading-relaxed hover:underline/50 underline-offset-4'>
                      {text}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
