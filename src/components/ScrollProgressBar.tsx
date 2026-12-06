"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export function ScrollProgressBar() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 35,
    restDelta: 0.001,
  });

  if (reduceMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[3px] bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] opacity-40 dark:from-[#2563EB] dark:via-[#38BDF8] dark:to-[#FDE047]"
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] shadow-[0_0_10px_rgba(56,189,248,0.65)] dark:from-[#2563EB] dark:via-[#38BDF8] dark:to-[#FDE047]"
      style={{ scaleX }}
    />
  );
}
