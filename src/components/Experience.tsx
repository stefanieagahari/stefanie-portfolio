"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

import {
  RevealOnScroll,
  SPRING_TACTILE,
} from "@/components/motion-primitives";
import { HandwrittenNote, MaskingTape } from "@/components/scrapbook-ui";
import { experience } from "@/data/portfolio";

export function Experience() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
          <HandwrittenNote arrow>where i&apos;ve built & led</HandwrittenNote>
          <h2 className="font-display mt-3 max-w-4xl text-4xl uppercase sm:text-5xl md:text-6xl">
            Experience
          </h2>
        </RevealOnScroll>

        <div className="relative mt-10">
          <div className="absolute top-0 bottom-0 left-[11px] w-0.5 bg-blue-500/20 md:left-[11px]" />
          <motion.div
            className="absolute top-0 left-[11px] w-0.5 origin-top bg-blue-500"
            style={{ scaleY, height: "100%" }}
          />

          <ol ref={timelineRef} className="space-y-6 pl-10">
            {experience.map((item, index) => (
              <li
                key={`${item.role}-${item.organization}`}
                className="relative"
              >
                <motion.span
                  aria-hidden="true"
                  className="absolute top-6 -left-[2.15rem] size-3 rotate-45 bg-blue-500 ring-4 ring-[#F7F6F2] dark:ring-[#02040A]"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={SPRING_TACTILE}
                />
                <motion.article
                  className="surface-glass relative rounded-[8px] p-6"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  whileHover={{ y: -2, borderColor: "rgba(96,165,250,0.45)" }}
                  transition={SPRING_TACTILE}
                >
                  {index === 0 ? (
                    <MaskingTape placement="top-right" rotate={3} />
                  ) : null}
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-heading text-lg font-semibold">
                      {item.role}
                      <span className="mt-1 block text-base font-normal text-muted-foreground sm:mt-0 sm:inline">
                        {" "}
                        — {item.organization}
                      </span>
                    </h3>
                    {item.period ? (
                      <p className="shrink-0 font-mono text-[11px] tracking-wider text-sky-300 uppercase">
                        • {item.period}
                      </p>
                    ) : null}
                  </div>
                  <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </motion.article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
