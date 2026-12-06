"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import { AppStoreBadge, isAppStoreLink } from "@/components/AppStoreBadge";
import {
  SPRING_TACTILE,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-primitives";
import { StickerBadge } from "@/components/scrapbook-ui";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Project } from "@/data/portfolio";

export function ProjectModal({
  project,
  onOpenChange,
}: {
  project: Project | null;
  onOpenChange: (open: boolean) => void;
}) {
  const meta = project
    ? [
        {
          label: "Role",
          value: project.categories.includes("Full-Stack & IoT")
            ? "Full-Stack & IoT"
            : project.categories.includes("AI & Computer Vision") &&
                !project.categories.includes("iOS & Apple")
              ? "AI & Computer Vision"
              : "iOS Developer",
          color: "bg-sticky-sky text-slate-950",
        },
        {
          label: "Category",
          value: project.categories.join(" · "),
          color: "bg-sticky-yellow text-slate-950",
        },
        {
          label: "Stack",
          value: project.stack.slice(0, 2).join(" · "),
          color: "bg-sticky-mint text-slate-950",
        },
        {
          label: "Status",
          value: project.featured
            ? "Shipped on App Store"
            : (project.links?.[0]?.label ?? "Case study"),
          color: "bg-sticky-coral text-slate-950",
        },
      ]
    : [];

  return (
    <Dialog open={project !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[min(85vh,42rem)] overflow-y-auto border-blue-400/25 bg-[#F8FAFC] sm:max-w-2xl">
        {project ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={SPRING_TACTILE}
            className="space-y-6"
          >
            {project.links?.filter(isAppStoreLink).map((link) => (
              <motion.div
                key={link.href}
                className="absolute top-2.5 right-14 z-10"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_TACTILE}
              >
                <AppStoreBadge
                  href={link.href}
                  className="[&_img]:h-8 [&_img]:sm:h-9"
                />
              </motion.div>
            ))}

            <DialogHeader
              className={
                project.links?.some(isAppStoreLink) ? "pr-40 sm:pr-44" : "pr-10"
              }
            >
              <DialogTitle className="font-display text-3xl uppercase">
                {project.title}
              </DialogTitle>
              <DialogDescription className="font-mono text-xs tracking-wider uppercase">
                {project.categories.join(" · ")}
              </DialogDescription>
            </DialogHeader>

            <StaggerContainer
              className="grid grid-cols-2 gap-2 sm:grid-cols-4"
              stagger={0.05}
              delayChildren={0.05}
            >
              {meta.map((item) => (
                <StaggerItem key={item.label} y={10}>
                  <div
                    className={`rounded-[4px] border border-slate-950/15 p-3 ${item.color}`}
                  >
                    <p className="font-mono text-[10px] tracking-wider uppercase opacity-70">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs leading-snug font-semibold">
                      {item.value}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <div className="space-y-6 px-1 text-sm leading-relaxed sm:text-base">
              <div>
                <h3 className="font-heading font-semibold">Problem</h3>
                <p className="mt-2 text-muted-foreground">{project.tagline}</p>
              </div>
              <div>
                <h3 className="font-heading font-semibold">
                  Personal contributions
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
                  {project.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-heading font-semibold">
                  Architecture & tech stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((item, index) => (
                    <StickerBadge
                      key={item}
                      color={
                        (
                          [
                            "sky",
                            "yellow",
                            "mint",
                            "coral",
                            "white",
                            "amber",
                          ] as const
                        )[index % 6]
                      }
                      rotate={index % 2 === 0 ? -1 : 1}
                    >
                      {item}
                    </StickerBadge>
                  ))}
                </div>
              </div>
              {project.links?.filter((link) => !isAppStoreLink(link)).length ? (
                <div className="flex flex-wrap items-center gap-3">
                  {project.links
                    .filter((link) => !isAppStoreLink(link))
                    .map((link) => (
                      <motion.div
                        key={link.href}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        transition={SPRING_TACTILE}
                      >
                        <Button
                          asChild
                          variant="outline"
                          className="min-h-11 font-mono text-xs tracking-wider uppercase"
                        >
                          <a href={link.href} target="_blank" rel="noreferrer">
                            {link.label}
                            <ArrowUpRight strokeWidth={1.5} />
                          </a>
                        </Button>
                      </motion.div>
                    ))}
                </div>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
