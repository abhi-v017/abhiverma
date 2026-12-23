"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

interface ThemeSwitcherProps {
  variant?: "desktop" | "mobile";
}

export const ThemeSwitcher = ({ variant = "desktop" }: ThemeSwitcherProps) => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  const isMobile = variant === "mobile";
  const baseHeight = useMotionValue(isMobile ? 42 : 240);
  const pullOffset = useMotionValue(0);
  const ropeHeight = useTransform(
    [baseHeight, pullOffset],
    ([b, p]) => (b as number) + (p as number)
  );

  const draggingRef = useRef(false);
  const didDragRef = useRef(false);
  const startYRef = useRef(0);
  const isAnimatingRef = useRef(false);

  useEffect(() => {
    setMounted(true);
    if (isMobile) {
      baseHeight.set(42);
      return;
    }
    const updateHeight = () => {
      baseHeight.set(Math.max(140, Math.round(window.innerHeight * 0.36)));
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, [baseHeight, isMobile]);

  const isDark = mounted ? (resolvedTheme || theme) === "dark" : false;

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const runClickPull = () => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    const maxPull = isMobile
      ? 64
      : typeof window !== "undefined"
      ? Math.max(160, Math.round(window.innerHeight * 0.42))
      : 260;

    animate(pullOffset, maxPull, {
      duration: 0.26,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        toggleTheme();
        animate(pullOffset, 0, {
          type: "spring",
          stiffness: 360,
          damping: 15,
          onComplete: () => {
            isAnimatingRef.current = false;
          },
        });
      },
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isAnimatingRef.current) return;
    draggingRef.current = true;
    didDragRef.current = false;
    startYRef.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const rawDelta = e.clientY - startYRef.current;
    if (Math.abs(rawDelta) > 6) {
      didDragRef.current = true;
    }
    const maxDrag = isMobile
      ? 80
      : typeof window !== "undefined"
      ? Math.max(180, Math.round(window.innerHeight * 0.46))
      : 320;
    const clamped = Math.max(0, Math.min(maxDrag, rawDelta));
    pullOffset.set(clamped);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }

    const delta = e.clientY - startYRef.current;
    const dragThreshold = isMobile ? 24 : 40;
    if (didDragRef.current) {
      if (delta > dragThreshold) {
        toggleTheme();
      }
      animate(pullOffset, 0, {
        type: "spring",
        stiffness: 360,
        damping: 15,
      });
    } else {
      runClickPull();
    }
  };

  return (
    <div
      className={
        isMobile
          ? "no-print lg:hidden absolute right-4 top-2 z-30 pointer-events-none select-none flex flex-col items-center"
          : "no-print hidden lg:flex fixed right-5 top-2 h-[calc(100dvh-16px)] z-50 pointer-events-none select-none flex-col items-center"
      }
      aria-label="Theme Pull Rope"
    >
      {/* Top Washi-Taped Wall Mount & Paper Lamp Shade */}
      <button
        type="button"
        onClick={runClickPull}
        aria-label={isDark ? "Pull rope for light mode" : "Pull rope for dark mode"}
        title={isDark ? "Pull rope for light mode" : "Pull rope for dark mode"}
        className="pointer-events-auto group relative flex flex-col items-center cursor-pointer focus:outline-none"
      >
        <span
          className={`${
            isMobile ? "w-6 h-2" : "w-8 h-2.5"
          } -mb-1 rotate-[-3deg] shadow-xs pointer-events-none z-20`}
          style={{
            background:
              "repeating-linear-gradient(45deg, rgba(224,169,81,.65) 0 4px, rgba(224,169,81,.35) 4px 8px)",
          }}
        />

        {/* Ambient Glow */}
        <span
          className={`absolute top-2 ${
            isMobile ? "w-10 h-10" : "w-14 h-14"
          } rounded-full blur-lg transition-all duration-500 pointer-events-none ${
            isDark
              ? "bg-amber-200/20 scale-90 opacity-60"
              : "bg-amber-400/45 scale-110 opacity-95"
          }`}
        />

        {/* Paper Lamp Fixture */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-3 h-1.5 rounded-t-sm bg-ink/80 dark:bg-neutral-400 border-b border-black/20" />
          <div
            className={`${
              isMobile ? "w-8 h-4" : "w-10 h-5"
            } rounded-t-full border transition-colors duration-300 shadow-sm flex items-end justify-center overflow-hidden ${
              isDark
                ? "bg-[#2A2622] border-white/25"
                : "bg-[#EBDFC9] border-ink/25"
            }`}
          >
            <div
              className={`${
                isMobile ? "w-3 h-2" : "w-4 h-2.5"
              } rounded-t-full transition-all duration-300 ${
                isDark
                  ? "bg-amber-200/45 shadow-[0_0_8px_rgba(253,230,138,0.45)]"
                  : "bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.95)]"
              }`}
            />
          </div>
        </div>
      </button>

      {/* Hanging Elastic Rope */}
      <motion.div
        style={{ height: ropeHeight }}
        className="w-[2px] rounded-full bg-gradient-to-b from-terra/80 via-ink/45 to-terra dark:from-coral/80 dark:via-neutral-400/70 dark:to-coral shadow-xs pointer-events-none"
      />

      {/* Interactive Pull Bead / Paper Tassel */}
      <div
        role="button"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            runClickPull();
          }
        }}
        aria-label={isDark ? "Pull cord for light mode" : "Pull cord for dark mode"}
        title="Click or drag down to switch theme"
        className="pointer-events-auto group relative -mt-1 flex flex-col items-center cursor-grab active:cursor-grabbing focus:outline-none touch-none"
      >
        <span className="w-2 h-1.5 rounded-full bg-ink/70 dark:bg-neutral-300 border border-white/30" />

        <div
          className={`${
            isMobile ? "w-5 h-6" : "w-6 h-8"
          } rounded-full border-2 shadow-md flex flex-col items-center justify-center transition-transform duration-200 group-hover:scale-110 ${
            isDark
              ? "bg-[#2A2622] border-coral text-coral"
              : "bg-[#FAF7F2] border-terra text-terra"
          }`}
        >
          <span className={isMobile ? "text-[10px] leading-none" : "text-[11px] leading-none"}>
            {isDark ? "🌙" : "☀️"}
          </span>
        </div>

        {!isMobile && (
          <span className="mt-1 px-1.5 py-0.5 rounded-md bg-paper/90 dark:bg-[#201D1A]/90 border border-ink/10 dark:border-white/15 font-hand text-sm text-terra dark:text-coral shadow-xs whitespace-nowrap opacity-85 group-hover:opacity-100 transition-opacity">
            pull ↓
          </span>
        )}
      </div>
    </div>
  );
};
