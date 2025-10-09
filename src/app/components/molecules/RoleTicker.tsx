/** @format */

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

type Props = {
  items?: string[];
  intervalMs?: number;
  className?: string; // ukuran font / layout utk WRAPPER
  spanClassName?: string; // gaya teks (gradient/outline) utk SPAN
};

const DEFAULT_ITEMS = ["Hardware Engineer", "IoT Enthusiast"];

export default function RoleTicker({
  items = DEFAULT_ITEMS,
  intervalMs = 3200,
  className = "",
  spanClassName = "",
}: Props) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setI((v) => (v + 1) % items.length),
      intervalMs
    );
    return () => clearInterval(id);
  }, [items.length, intervalMs]);

  return (
    // wrapper: fixed height berdasarkan font-size, no reflow
    <div
      className={`relative overflow-hidden leading-none ${className}`}
      style={{ height: "1.1em" }} // sedikit lebih tinggi utk descender
    >
      <AnimatePresence initial={false} mode='wait'>
        <motion.span
          key={items[i]}
          style={{
            position: "absolute",
            inset: 0,
            willChange: "transform, opacity",
          }}
          initial={{ y: "-100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 28,
            mass: 0.8,
          }}
          className={`block ${spanClassName}`}
        >
          {items[i]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
