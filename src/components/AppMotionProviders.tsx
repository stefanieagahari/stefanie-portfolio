"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

export function AppMotionProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <ScrollProgressBar />
        <CustomCursor />
        {children}
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
