"use client";

import { motion } from "motion/react";

import {
  RevealOnScroll,
  SPRING_TACTILE,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-primitives";
import { HandwrittenNote } from "@/components/scrapbook-ui";
import { SkillIcon } from "@/components/skill-icons";
import { skillGroups } from "@/data/portfolio";

const barColors = [
  "bg-sticky-sky",
  "bg-sticky-yellow",
  "bg-sticky-mint",
  "bg-sticky-coral",
] as const;

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
          <HandwrittenNote arrow>tools i reach for daily</HandwrittenNote>
          <h2 className="font-display mt-3 max-w-4xl text-4xl uppercase sm:text-5xl md:text-6xl">
            Skills & Toolbox
          </h2>
        </RevealOnScroll>

        <StaggerContainer
          className="mt-10 grid gap-6 md:grid-cols-2"
          stagger={0.1}
        >
          {skillGroups.map((group, index) => (
            <StaggerItem key={group.title}>
              <div className="surface-glass overflow-hidden rounded-[8px]">
                <div
                  className={`h-2 w-full ${barColors[index % barColors.length]}`}
                />
                <div className="p-5">
                  <h3 className="font-heading text-base font-semibold">
                    {group.title}
                  </h3>
                  <StaggerContainer
                    className="mt-4 flex flex-wrap gap-2"
                    stagger={0.03}
                    delayChildren={0.08}
                  >
                    {group.skills.map((skill) => (
                      <StaggerItem key={skill} y={8}>
                        <motion.span
                          data-cursor="pointer"
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-[4px] border border-border px-2.5 py-1 font-mono text-xs tracking-wide text-foreground uppercase"
                          whileHover={{
                            y: -2,
                            scale: 1.03,
                            borderColor: "rgba(96,165,250,0.8)",
                          }}
                          whileTap={{ scale: 0.95 }}
                          transition={SPRING_TACTILE}
                        >
                          <SkillIcon name={skill} className="size-3.5 shrink-0" />
                          {skill}
                        </motion.span>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
