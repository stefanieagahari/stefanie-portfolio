"use client";

import { motion } from "motion/react";

import {
  RevealOnScroll,
  SPRING_TACTILE,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-primitives";
import {
  HandwrittenNote,
  PolaroidFrame,
  StickerBadge,
} from "@/components/scrapbook-ui";
import { education, profile } from "@/data/portfolio";

const highlightStickers = [
  { label: "Swift & SwiftUI", color: "sky" as const, rotate: -2 },
  { label: "Apple Foundation Models", color: "yellow" as const, rotate: 2 },
  { label: "Vision & CoreML", color: "mint" as const, rotate: -3 },
  { label: "PyTorch & OpenCV", color: "coral" as const, rotate: 3 },
  { label: "Full-Stack Web", color: "white" as const, rotate: -1 },
  { label: "UI/UX Systems", color: "amber" as const, rotate: 2 },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <RevealOnScroll>
            <div className="flex flex-wrap items-center gap-3">
              <HandwrittenNote arrow>about me!</HandwrittenNote>
              <StickerBadge color="royal" rotate={-2}>
                What&apos;s up
              </StickerBadge>
            </div>
            <h2 className="font-display mt-4 text-4xl uppercase sm:text-5xl md:text-6xl">
              About
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08} className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>{profile.valueProposition}</p>
            <p>
              Currently studying {education.degree} at {education.institution}{" "}
              in {education.location}, with hands-on iOS product work through
              Apple Developer Academy @ UC and operational IT experience as an
              intern at JW Marriott Hotel Surabaya.
            </p>
          </RevealOnScroll>

          <StaggerContainer className="mt-8 flex flex-wrap gap-2" stagger={0.05}>
            {highlightStickers.map((sticker) => (
              <StaggerItem key={sticker.label} rotate={sticker.rotate}>
                <StickerBadge color={sticker.color} rotate={sticker.rotate}>
                  {sticker.label}
                </StickerBadge>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 28, rotate: 6 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={SPRING_TACTILE}
            className="flex justify-center"
          >
            <PolaroidFrame
              className="mx-auto"
              rotate={2}
              caption="Surabaya • Cohort 2023–2026"
            >
              <div className="flex min-h-64 flex-col justify-between bg-gradient-to-br from-slate-100 to-sky-100 p-5 text-left text-slate-950">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
                      Academic ID
                    </p>
                    <p className="font-heading mt-2 text-lg leading-tight font-semibold">
                      {education.institution}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-display flex size-14 items-center justify-center rounded-full border-2 border-slate-950 text-xl"
                  >
                    SA
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-sm leading-relaxed font-medium">
                    {education.degree}
                  </p>
                  <p className="font-mono text-[11px] tracking-wider text-slate-600 uppercase">
                    Apple Developer Academy @ UC · Cohort 2026
                  </p>
                  <p className="font-mono text-[11px] tracking-wider text-slate-600 uppercase">
                    {education.location}
                  </p>
                </div>
              </div>
            </PolaroidFrame>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
