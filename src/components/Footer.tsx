"use client";

import { Mail } from "lucide-react";
import { motion } from "motion/react";

import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import {
  RevealOnScroll,
  SPRING_TACTILE,
} from "@/components/motion-primitives";
import {
  HandwrittenNote,
  MaskingTape,
  PolaroidFrame,
} from "@/components/scrapbook-ui";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

const socials = [
  { href: profile.github, label: "GitHub", icon: GithubIcon },
  { href: profile.linkedin, label: "LinkedIn", icon: LinkedinIcon },
  { href: `mailto:${profile.email}`, label: "Email", icon: Mail },
] as const;

export function Footer() {
  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-border pt-20 pb-8"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="relative grid items-center gap-8 md:grid-cols-[1fr_minmax(0,28rem)_1fr]">
          <motion.div
            className="hidden justify-end md:flex"
            initial={{ opacity: 0, x: -24, rotate: -8 }}
            whileInView={{ opacity: 1, x: 0, rotate: -4 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={SPRING_TACTILE}
          >
            <PolaroidFrame rotate={-3} caption="SwiftUI sketch" className="w-44">
              <div className="flex min-h-36 flex-col gap-2 bg-[#0B1224] p-3 font-mono text-[10px] leading-relaxed text-sky-200">
                <span className="text-slate-500">{"// home view"}</span>
                <span>struct HomeView: View {"{"}</span>
                <span className="pl-2">var body: some View {"{"}</span>
                <span className="pl-4">NavigationStack {"{"}</span>
                <span className="pl-6">Content()</span>
                <span className="pl-4">{"}"}</span>
                <span className="pl-2">{"}"}</span>
                <span>{"}"}</span>
              </div>
            </PolaroidFrame>
          </motion.div>

          <div className="text-center">
            <RevealOnScroll>
              <HandwrittenNote className="justify-center" arrow={false}>
                say hi
              </HandwrittenNote>
            </RevealOnScroll>
            <motion.div
              className="relative mx-auto mt-3 inline-block"
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={SPRING_TACTILE}
            >
              <MaskingTape placement="top-center" rotate={-2} />
              <h2 className="font-display relative rounded-[4px] border-2 border-slate-950 bg-[#F8FAFC] px-6 py-3 text-4xl text-[#020617] uppercase shadow-tactile sm:text-5xl">
                Let&apos;s Talk
              </h2>
            </motion.div>

            <motion.div
              className="relative mx-auto mt-8 max-w-md rounded-[4px] border border-slate-950/15 bg-[#FDE047] p-6 text-left text-[#020617] shadow-md"
              initial={{ opacity: 0, y: 24, rotate: -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1 }}
              whileHover={{ rotate: 0, y: -3 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={SPRING_TACTILE}
            >
              <p className="font-mono text-[11px] tracking-wider uppercase opacity-70">
                Sticky note
              </p>
              <p className="mt-3 text-sm leading-relaxed sm:text-base">
                {profile.availability}. Happy to talk about iOS product work,
                on-device AI / computer vision, and collaborative software roles.
              </p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <motion.div
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_TACTILE}
                >
                  <Button
                    asChild
                    className="min-h-11 rounded-[6px] bg-slate-950 font-mono text-xs tracking-wider text-white uppercase hover:bg-slate-800"
                  >
                    <a href={`mailto:${profile.email}`}>Email me</a>
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_TACTILE}
                >
                  <Button
                    asChild
                    variant="outline"
                    className="min-h-11 rounded-[6px] border-slate-950/30 bg-white/50 font-mono text-xs tracking-wider text-slate-950 uppercase hover:bg-white"
                  >
                    <a
                      href={profile.resume}
                      target="_blank"
                      rel="noreferrer"
                      download={profile.resumeFileName}
                    >
                      Download CV
                    </a>
                  </Button>
                </motion.div>
              </div>
              <ul className="mt-4 flex flex-wrap gap-1">
                {socials.map((social) => (
                  <li key={social.label}>
                    <motion.div
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      transition={SPRING_TACTILE}
                    >
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="min-h-11 rounded-[6px] border-slate-950/20 bg-white/55 text-slate-950 hover:bg-white hover:text-slate-950"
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
                    </motion.div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div
            className="hidden md:flex"
            initial={{ opacity: 0, x: 24, rotate: 8 }}
            whileInView={{ opacity: 1, x: 0, rotate: 4 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={SPRING_TACTILE}
          >
            <PolaroidFrame rotate={3} caption="device wireframe" className="w-44">
              <div className="flex min-h-36 items-center justify-center bg-slate-200 p-3">
                <div className="h-full w-24 rounded-[1rem] border-2 border-slate-950 bg-white p-2">
                  <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-slate-950/20" />
                  <div className="space-y-1.5">
                    <div className="h-6 rounded bg-blue-200" />
                    <div className="h-10 rounded bg-slate-100" />
                    <div className="h-4 rounded bg-amber-200" />
                    <div className="h-4 rounded bg-slate-100" />
                  </div>
                </div>
              </div>
            </PolaroidFrame>
          </motion.div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            © 2026 Stefanie Aurelia Mercy Agahari
          </p>
          <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
