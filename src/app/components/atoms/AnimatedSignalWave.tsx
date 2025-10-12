/** @format */

"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

interface AnimatedSignalWaveProps {
  className?: string;
  color?: string;
  strokeWidth?: number;
  amplitude?: number;
  duration?: number;
}

export default function AnimatedSignalWave({
  className,
  color = "#3b82f6",
  strokeWidth = 1.5,
  amplitude = 20,
  duration = 4, // Durasi satu siklus animasi (termasuk jeda lurus)
}: AnimatedSignalWaveProps) {
  const y = useMotionValue(0);

  useEffect(() => {
    // 1. Definisikan keyframes untuk "denyut" EKG
    const keyframes = [
      0, // Mulai lurus
      0, // Tetap lurus
      -amplitude / 2, // Sedikit turun
      amplitude, // Lonjakan utama ke atas
      -amplitude, // Lonjakan tajam ke bawah
      amplitude / 3, // Koreksi kecil ke atas
      0, // Kembali lurus
      0, // Tetap lurus
    ];

    // 2. Definisikan timing untuk setiap keyframe
    // Sebagian besar waktu dihabiskan dalam keadaan lurus (y=0)
    const times = [0, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 1];

    const animation = animate(y, keyframes, {
      duration,
      repeat: Infinity,
      times, // Terapkan timing kustom
    });

    return animation.stop;
  }, [y, amplitude, duration]);

  // Transformasi nilai y menjadi path SVG (tetap sama)
  const path = useTransform(y, (latestY) => {
    const midPointY = 50;
    return `M 0 ${midPointY} Q 50 ${midPointY + latestY} 100 ${midPointY}`;
  });

  return (
    <div className={className}>
      <svg
        width='100%'
        height='100%'
        viewBox='0 0 100 100'
        preserveAspectRatio='none'
        aria-hidden='true'
      >
        <motion.path
          d={path}
          fill='none'
          stroke={color}
          strokeWidth={strokeWidth}
        />
      </svg>
    </div>
  );
}
