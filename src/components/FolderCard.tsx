"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, type KeyboardEvent } from "react";

import { AppStoreBadge, isAppStoreLink } from "@/components/AppStoreBadge";
import { EASE_EDITORIAL, SPRING_TACTILE } from "@/components/motion-primitives";
import { DevicePreview } from "@/components/scrapbook-ui";
import { cn } from "@/lib/utils";
import { projectMonogram, type Project } from "@/data/portfolio";

const colorways = [
  {
    id: "obsidian",
    body: "bg-[#080D1C] border-[rgba(96,165,250,0.3)] text-[#F8FAFC]",
    tab: "bg-[#080D1C] border-[rgba(96,165,250,0.3)] text-[#F8FAFC]",
    title: "text-[#F8FAFC]",
    muted: "text-[#94A3B8]",
    accent: "text-[#38BDF8]",
    tag: "border-[rgba(96,165,250,0.35)] bg-blue-950/40 text-slate-200",
    link: "border-[#F8FAFC] text-[#F8FAFC]",
    sheen: "from-white/10",
  },
  {
    id: "amber",
    body: "bg-[#F5C430] border-amber-700/25 text-[#020617]",
    tab: "bg-[#F5C430] border-amber-700/25 text-[#020617]",
    title: "text-[#020617]",
    muted: "text-[#020617]/80",
    accent: "text-[#020617]",
    tag: "border-slate-950/20 bg-white/45 text-[#020617]",
    link: "border-[#020617] text-[#020617]",
    sheen: "from-white/25",
  },
  {
    id: "cobalt",
    body: "bg-[#1D4ED8] border-[rgba(147,197,253,0.35)] text-[#F8FAFC]",
    tab: "bg-[#1D4ED8] border-[rgba(147,197,253,0.35)] text-[#F8FAFC]",
    title: "text-[#F8FAFC]",
    muted: "text-[#DBEAFE]",
    accent: "text-[#FDE047]",
    tag: "border-white/25 bg-blue-950/30 text-[#DBEAFE]",
    link: "border-white text-white",
    sheen: "from-white/15",
  },
] as const;

function tabOffsetClass(index: number) {
  const offsets = [
    "ml-6 sm:ml-10",
    "ml-28 sm:ml-56",
    "mx-auto",
    "ml-12 sm:ml-24",
    "ml-auto mr-12 sm:mr-28",
    "ml-20 sm:ml-40",
  ];
  return offsets[index % offsets.length];
}

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function FolderCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const colorway = colorways[index % colorways.length];

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 95%", "start 55%"],
  });

  const drawerY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion || index === 0 ? [0, 0] : [18, 0],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen();
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, ease: EASE_EDITORIAL, delay: index * 0.04 }}
      className={cn("relative", index > 0 && "-mt-3 sm:-mt-5 md:-mt-7")}
      style={{ zIndex: index + 1 }}
    >
      <motion.div style={{ y: reduceMotion ? 0 : drawerY }}>
      <motion.div
        role="button"
        tabIndex={0}
        data-cursor="view"
        aria-label={`View case study for ${project.title}`}
        onClick={onOpen}
        onKeyDown={handleKeyDown}
        whileHover={reduceMotion ? undefined : { y: -8 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="group relative outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <div className="relative flex h-8 items-end sm:h-[40px]">
          <motion.div
            className={cn(
              "relative z-10 flex h-full min-w-[7.5rem] items-center justify-center border border-b-0 px-4 sm:min-w-[9.5rem]",
              tabOffsetClass(index),
              colorway.tab,
            )}
            style={{
              clipPath:
                "polygon(16px 0%, calc(100% - 16px) 0%, 100% 100%, 0% 100%)",
            }}
            whileHover={
              reduceMotion ? undefined : { filter: "brightness(1.12)" }
            }
            transition={SPRING_TACTILE}
          >
            <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase sm:text-[11px]">
              • Project {formatIndex(index)}
            </span>
          </motion.div>

        </div>

        <div
          className={cn(
            "relative overflow-hidden rounded-tr-[10px] rounded-b-[10px] border shadow-[0_-10px_30px_rgba(0,0,0,0.45)]",
            colorway.body,
          )}
        >
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b to-transparent",
              colorway.sheen,
            )}
          />

          <div className="relative grid grid-cols-1 items-center gap-8 p-6 sm:p-10 md:p-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p
                className={cn(
                  "font-mono text-[11px] tracking-[0.14em] uppercase",
                  colorway.accent,
                )}
              >
                • {project.categories[0].toUpperCase()}
                {project.featured ? (
                  <span className={cn("ml-2", colorway.muted)}>
                    • Shipped on App Store
                  </span>
                ) : null}
              </p>

              <h3
                className={cn(
                  "font-heading mt-3 text-3xl leading-[1.08] font-bold tracking-tight sm:text-4xl md:text-[42px]",
                  colorway.title,
                )}
              >
                {project.title}
              </h3>

              <p
                className={cn(
                  "mt-4 line-clamp-3 text-sm leading-relaxed opacity-85 sm:text-base",
                  colorway.muted,
                )}
              >
                {project.tagline}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.slice(0, 4).map((item) => (
                  <span
                    key={item}
                    className={cn(
                      "rounded-[4px] border px-2 py-1 font-mono text-[10px] tracking-wider uppercase",
                      colorway.tag,
                    )}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <span
                  className={cn(
                    "inline-flex w-max items-center gap-1.5 whitespace-nowrap border-b-2 pb-1 font-mono text-xs font-bold tracking-[0.14em] uppercase transition-transform duration-200 group-hover:translate-x-0.5",
                    colorway.link,
                  )}
                >
                  View project
                  <span className="inline-block shrink-0 transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]">
                    ↗
                  </span>
                </span>
                {project.links
                  ?.filter(isAppStoreLink)
                  .map((link) => (
                    <AppStoreBadge
                      key={link.href}
                      href={link.href}
                      onClick={(event) => event.stopPropagation()}
                    />
                  ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <motion.div
                className="relative aspect-[16/10] overflow-hidden rounded-[2px] border-2 border-white/95 bg-[#050A18] shadow-2xl"
                whileHover={reduceMotion ? undefined : { scale: 1.025 }}
                transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              >
                <div className="pointer-events-none absolute top-3 left-2 z-20 h-6 w-20 -rotate-[28deg] transition-transform duration-200 group-hover:-rotate-[29.5deg]">
                  <span
                    aria-hidden="true"
                    className="block h-full w-full border-x border-white/20 bg-amber-100/80 shadow-xs backdrop-blur-[2px] dark:bg-sky-100/30"
                    style={{
                      clipPath:
                        "polygon(2% 0%, 98% 0%, 100% 18%, 97% 35%, 100% 52%, 98% 70%, 100% 88%, 98% 100%, 2% 100%, 0% 85%, 3% 68%, 0% 50%, 2% 32%, 0% 15%)",
                    }}
                  />
                </div>
                <div className="pointer-events-none absolute top-3 right-2 z-20 h-6 w-20 rotate-[28deg] transition-transform duration-200 group-hover:rotate-[29.5deg]">
                  <span
                    aria-hidden="true"
                    className="block h-full w-full border-x border-white/20 bg-amber-100/80 shadow-xs backdrop-blur-[2px] dark:bg-sky-100/30"
                    style={{
                      clipPath:
                        "polygon(2% 0%, 98% 0%, 100% 18%, 97% 35%, 100% 52%, 98% 70%, 100% 88%, 98% 100%, 2% 100%, 0% 85%, 3% 68%, 0% 50%, 2% 32%, 0% 15%)",
                    }}
                  />
                </div>

                <div className="flex h-full w-full items-center justify-center p-3 sm:p-4">
                  <DevicePreview
                    title={project.title}
                    monogram={projectMonogram(project.title)}
                    category={project.categories.join(" · ")}
                    highlights={project.stack}
                    image={project.image}
                    variant={
                      project.categories.includes("Full-Stack & IoT")
                        ? "browser"
                        : "ipad"
                    }
                    className="h-full !max-h-none !w-full !max-w-none !aspect-auto border-0 bg-transparent p-0 shadow-none"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
      </motion.div>
    </motion.div>
  );
}
