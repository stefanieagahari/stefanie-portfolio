"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

import { FolderCard } from "@/components/FolderCard";
import { ProjectModal } from "@/components/ProjectModal";
import {
  EASE_EDITORIAL,
  RevealOnScroll,
  SPRING_TACTILE,
} from "@/components/motion-primitives";
import { HandwrittenNote } from "@/components/scrapbook-ui";
import {
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from "@/data/portfolio";

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(() => {
    const listed = projects.filter((project) => project.listed !== false);
    return filter === "All"
      ? listed
      : listed.filter((project) => project.categories.includes(filter));
  }, [filter]);

  return (
    <section id="projects" className="scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
          <HandwrittenNote arrow>selected builds!</HandwrittenNote>
          <h2 className="font-display mt-3 max-w-4xl text-4xl uppercase sm:text-5xl md:text-6xl">
            Featured Works
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.08}>
          <div
            role="toolbar"
            aria-label="Filter projects"
            className="mt-8 flex flex-wrap gap-2"
          >
            {projectFilters.map((item) => {
              const isActive = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(item)}
                  className="relative min-h-11 rounded-[6px] px-4 font-mono text-xs tracking-wider uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {isActive ? (
                    <motion.span
                      layoutId="active-project-filter"
                      className="absolute inset-0 rounded-[6px] bg-primary"
                      transition={SPRING_TACTILE}
                    />
                  ) : (
                    <span className="absolute inset-0 rounded-[6px] border border-border" />
                  )}
                  <span
                    className={`relative z-10 ${isActive ? "text-primary-foreground" : "text-foreground"}`}
                  >
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        <div className="relative mt-10 pb-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              className="relative"
            >
              {visible.map((project, index) => (
                <FolderCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpen={() => setSelected(project)}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <ProjectModal
          project={selected}
          onOpenChange={(open) => {
            if (!open) {
              setSelected(null);
            }
          }}
        />
      </div>
    </section>
  );
}
