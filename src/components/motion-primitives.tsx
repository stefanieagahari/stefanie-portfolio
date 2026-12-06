"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 380,
  damping: 28,
  mass: 0.8,
};

export const SPRING_STICKER = {
  type: "spring" as const,
  stiffness: 320,
  damping: 20,
};

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  rotate?: number;
  className?: string;
  once?: boolean;
};

export function RevealOnScroll({
  children,
  delay = 0,
  y = 24,
  x = 0,
  rotate = 0,
  className,
  once = true,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, rotate }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
      viewport={{ once, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className,
  stagger = 0.075,
  delayChildren = 0.05,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 16,
  x = 0,
  rotate = 0,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  x?: number;
  rotate?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y, x, rotate },
        show: {
          opacity: 1,
          y: 0,
          x: 0,
          rotate: 0,
          transition: { duration: 0.5, ease: EASE_EDITORIAL },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

type TactileProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  hoverRotate?: number;
  lift?: number;
};

export function TactileInteractive({
  children,
  className,
  hoverRotate = 0,
  lift = 2.5,
  ...props
}: TactileProps) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -lift, rotate: hoverRotate, scale: hoverRotate ? 1.04 : 1 }}
      whileTap={{ scale: 0.97, y: 1 }}
      transition={SPRING_TACTILE}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export { motion };
