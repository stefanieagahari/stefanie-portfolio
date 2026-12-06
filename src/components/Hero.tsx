"use client";

import { Mail, Smartphone, Sparkles } from "lucide-react";
import { motion } from "motion/react";

import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import {
  EASE_EDITORIAL,
  SPRING_STICKER,
  SPRING_TACTILE,
} from "@/components/motion-primitives";
import {
  HandwrittenNote,
  MaskingTape,
  StickerBadge,
} from "@/components/scrapbook-ui";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

const socials = [
  { href: profile.github, label: "GitHub", icon: GithubIcon },
  { href: profile.linkedin, label: "LinkedIn", icon: LinkedinIcon },
  { href: `mailto:${profile.email}`, label: "Email", icon: Mail },
] as const;

const stickers = [
  { label: "iOS Developer", color: "mint" as const, rotate: -3, pos: "desktop-tl" },
  {
    label: "AI & Computer Vision",
    color: "yellow" as const,
    rotate: 3,
    pos: "desktop-tr",
  },
  { label: "Surabaya, ID", color: "coral" as const, rotate: 2, pos: "desktop-bl" },
  {
    label: "Open to SWE Roles",
    color: "sky" as const,
    rotate: -2,
    pos: "desktop-br",
  },
] as const;

export function Hero() {
  return (
    <section id="top" className="pt-14 pb-20 md:pt-20 md:pb-28">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: EASE_EDITORIAL }}
        >
          <HandwrittenNote arrow arrowDirection="down-right">
            hi, i&apos;m
          </HandwrittenNote>
        </motion.div>

        <div className="relative w-full max-w-xl">
          <div className="pointer-events-none absolute -top-3 -left-2 z-10 hidden md:block">
            <motion.div
              className="pointer-events-auto"
              initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              transition={{ ...SPRING_STICKER, delay: 0.24 }}
            >
              <StickerBadge color="mint" rotate={-3}>
                iOS Developer
              </StickerBadge>
            </motion.div>
          </div>
          <div className="pointer-events-none absolute -top-3 -right-2 z-10 hidden md:block">
            <motion.div
              className="pointer-events-auto"
              initial={{ opacity: 0, scale: 0.8, rotate: 8 }}
              animate={{ opacity: 1, scale: 1, rotate: 3 }}
              transition={{ ...SPRING_STICKER, delay: 0.3 }}
            >
              <StickerBadge color="yellow" rotate={3}>
                AI & Computer Vision
              </StickerBadge>
            </motion.div>
          </div>
          <div className="pointer-events-none absolute -bottom-3 -left-1 z-10 hidden md:block">
            <motion.div
              className="pointer-events-auto"
              initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 2 }}
              transition={{ ...SPRING_STICKER, delay: 0.36 }}
            >
              <StickerBadge color="coral" rotate={2}>
                Surabaya, ID
              </StickerBadge>
            </motion.div>
          </div>
          <div className="pointer-events-none absolute -right-1 -bottom-3 z-10 hidden md:block">
            <motion.div
              className="pointer-events-auto"
              initial={{ opacity: 0, scale: 0.8, rotate: 6 }}
              animate={{ opacity: 1, scale: 1, rotate: -2 }}
              transition={{ ...SPRING_STICKER, delay: 0.42 }}
            >
              <StickerBadge color="sky" rotate={-2}>
                Open to SWE Roles
              </StickerBadge>
            </motion.div>
          </div>

          <motion.div
            className="relative rounded-[4px] border-2 border-slate-950 bg-[#F8FAFC] px-8 py-4 text-[#020617] shadow-tactile sm:px-12 sm:py-6"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...SPRING_TACTILE, delay: 0.12 }}
          >
            <MaskingTape placement="top-center" rotate={-2} />
            <h1 className="font-display text-5xl uppercase sm:text-6xl md:text-7xl">
              Stefanie
            </h1>
            <p className="mt-3 font-mono text-[11px] tracking-[0.22em] text-slate-600 uppercase sm:text-xs">
              Aurelia Mercy Agahari
            </p>
          </motion.div>

          <ul className="mt-5 flex flex-wrap items-center justify-center gap-2 md:hidden">
            {stickers.map((sticker, index) => (
              <motion.li
                key={sticker.label}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ ...SPRING_STICKER, delay: 0.24 + index * 0.06 }}
              >
                <StickerBadge color={sticker.color} rotate={sticker.rotate}>
                  {sticker.label}
                </StickerBadge>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div
          className="mx-auto max-w-3xl space-y-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease: EASE_EDITORIAL }}
        >
          <p className="text-2xl leading-snug font-semibold tracking-tight text-balance sm:text-4xl">
            <span className="font-heading">
              Building thoughtful iOS apps and on-device{" "}
            </span>
            <span className="inline-flex items-center gap-1.5 align-middle">
              <span className="inline-flex items-center gap-1 rounded-[4px] border border-blue-300/40 bg-blue-950/40 px-2 py-0.5 font-mono text-xs tracking-wider text-sky-200 uppercase">
                <Smartphone className="size-3.5" strokeWidth={1.5} aria-hidden />
                SwiftUI
              </span>
            </span>{" "}
            <span className="font-heading">systems with </span>
            <span className="inline-flex items-center gap-1.5 align-middle">
              <span className="inline-flex items-center gap-1 rounded-[4px] border border-amber-300/40 bg-amber-950/30 px-2 py-0.5 font-mono text-xs tracking-wider text-amber-100 uppercase">
                <Sparkles className="size-3.5" strokeWidth={1.5} aria-hidden />
                Vision & AI
              </span>
            </span>
            <span className="font-heading">.</span>
          </p>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.valueProposition}
          </p>
        </motion.div>

        <motion.ul
          className="flex flex-wrap items-center justify-center gap-2"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.06, delayChildren: 0.45 } },
          }}
        >
          {socials.map((social) => (
            <motion.li
              key={social.label}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
            >
              <Button
                asChild
                variant="outline"
                className="min-h-11 rounded-[6px] border-border bg-muted/45 hover:bg-muted/70"
              >
                <a
                  href={social.href}
                  {...(social.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  <social.icon className="size-4" strokeWidth={1.5} />
                  {social.label}
                </a>
              </Button>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
