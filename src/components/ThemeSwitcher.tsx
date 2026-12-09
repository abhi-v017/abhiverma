"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const ThemeSwitcher = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [isFlapping, setIsFlapping] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? (resolvedTheme || theme) === "dark" : false;

  const handleToggle = () => {
    setIsFlapping(true);
    setTheme(isDark ? "light" : "dark");
    setTimeout(() => setIsFlapping(false), 550);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="group relative inline-flex items-center w-[76px] h-[38px] p-[3px] rounded-full cursor-pointer shrink-0 select-none focus:outline-none transition-all duration-500 shadow-[0_3px_10px_rgba(51,46,41,0.16),inset_0_1px_1px_rgba(255,255,255,0.6)] dark:shadow-[0_3px_12px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]"
      style={{
        background: isDark
          ? "linear-gradient(145deg, #3A332D, #24201C)"
          : "linear-gradient(145deg, #EFE2CE, #D5C0A2)",
      }}
    >
      {/* Recessed Inner Pill Track */}
      <div
        className="relative w-full h-full rounded-full overflow-hidden transition-colors duration-500 shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)]"
        style={{
          background: isDark
            ? "linear-gradient(90deg, #25201C 0%, #1C1917 50%, #141210 100%)"
            : "linear-gradient(90deg, #B59268 0%, #9E7C54 55%, #846542 100%)",
        }}
      >
        {/* Left Terracotta / Coral Folded Paper Strip (Day) */}
        <motion.div
          animate={{
            width: isDark ? "12%" : "22%",
            opacity: isDark ? 0.35 : 0.9,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[#D97757] to-[#C96F4C]"
        />

        {/* Right Night Sky Accent Strip (Dark) */}
        <motion.div
          animate={{
            width: isDark ? "22%" : "10%",
            opacity: isDark ? 0.75 : 0.15,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="absolute right-0 top-0 bottom-0 bg-gradient-to-l from-[#3E3546] to-transparent"
        />

        {/* Crosshair Origami Crease Lines (Horizontal + Vertical) */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Horizontal crease */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-black/15 via-white/25 to-black/20" />
          {/* Vertical center crease */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-white/20 via-black/25 to-white/15" />
          {/* Subtle lower-quadrant shading */}
          <div className="absolute left-0 right-0 bottom-0 h-1/2 bg-black/10" />
        </div>

        {/* Subtle Tiny Night Stars when in Dark Mode */}
        <motion.svg
          viewBox="0 0 70 32"
          animate={{ opacity: isDark ? 0.85 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <circle cx="15" cy="10" r="1" fill="#FDE68A" />
          <circle cx="24" cy="22" r="0.8" fill="#FAF7F2" opacity="0.7" />
          <circle cx="11" cy="21" r="0.7" fill="#E49176" opacity="0.8" />
        </motion.svg>

        {/* Flying 3D Faceted Origami Crane */}
        <motion.div
          animate={{
            x: isDark ? 35 : 3,
            y: isFlapping ? -3 : 0,
            rotate: isFlapping ? (isDark ? 12 : -12) : isDark ? 6 : -4,
            scale: isFlapping ? 1.08 : 1,
          }}
          transition={{
            x: { type: "spring", stiffness: 280, damping: 22 },
            y: { duration: 0.28, ease: "easeOut" },
            rotate: { type: "spring", stiffness: 300, damping: 18 },
            scale: { duration: 0.25 },
          }}
          className="relative z-10 w-[30px] h-[30px] flex items-center justify-center drop-shadow-[0_3px_4px_rgba(0,0,0,0.45)]"
        >
          <svg viewBox="0 0 40 36" className="w-full h-full overflow-visible">
            {/* Left Wing (flaps on click!) */}
            <motion.g
              animate={{
                scaleY: isFlapping ? [1, 0.55, 1.12, 1] : 1,
                rotate: isFlapping ? [0, 14, -8, 0] : 0,
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              style={{ originX: "18px", originY: "20px" }}
            >
              {/* Left wing upper bright paper */}
              <polygon
                points="18,19 3,8 14,18"
                fill={isDark ? "#F5EFE6" : "#FFFDF9"}
                stroke="rgba(51,46,41,0.22)"
                strokeWidth="0.4"
                strokeLinejoin="round"
              />
              {/* Left wing lower shaded fold */}
              <polygon
                points="18,19 3,8 12,21"
                fill={isDark ? "#D6CBB8" : "#E8DCC8"}
                stroke="rgba(51,46,41,0.18)"
                strokeWidth="0.4"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Right Wing / Tail (flaps in sync!) */}
            <motion.g
              animate={{
                scaleY: isFlapping ? [1, 0.6, 1.1, 1] : 1,
                rotate: isFlapping ? [0, -14, 8, 0] : 0,
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              style={{ originX: "22px", originY: "20px" }}
            >
              {/* Right wing bright facet */}
              <polygon
                points="22,19 34,5 28,20"
                fill={isDark ? "#FAF7F2" : "#FFFFFF"}
                stroke="rgba(51,46,41,0.22)"
                strokeWidth="0.4"
                strokeLinejoin="round"
              />
              {/* Right wing inner crease shadow */}
              <polygon
                points="22,19 34,5 25,18"
                fill={isDark ? "#CFC2AE" : "#DFD1BC"}
                stroke="rgba(51,46,41,0.16)"
                strokeWidth="0.35"
                strokeLinejoin="round"
              />
              {/* Crane beak/head tip */}
              <polygon
                points="34,5 38,8 33,8"
                fill={isDark ? "#E49176" : "#C96F4C"}
              />
            </motion.g>

            {/* Center Folded Body & Chest */}
            {/* Upper diamond back */}
            <polygon
              points="15,18 20,14 25,18 20,21"
              fill={isDark ? "#F3ECE1" : "#FAF7F2"}
              stroke="rgba(51,46,41,0.2)"
              strokeWidth="0.4"
              strokeLinejoin="round"
            />
            {/* Lower pointed chest left facet (lit) */}
            <polygon
              points="15,18 20,21 19,30"
              fill={isDark ? "#FFFDF9" : "#FFFFFF"}
              stroke="rgba(51,46,41,0.2)"
              strokeWidth="0.4"
              strokeLinejoin="round"
            />
            {/* Lower pointed chest right facet (shaded) */}
            <polygon
              points="25,18 20,21 19,30"
              fill={isDark ? "#C4B59E" : "#D6C5AD"}
              stroke="rgba(51,46,41,0.22)"
              strokeWidth="0.4"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>
    </button>
  );
};
