"use client";

import { Download, Menu } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

import {
  SPRING_TACTILE,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-primitives";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks, profile } from "@/data/portfolio";

const linkClass =
  "relative inline-flex min-h-11 items-center rounded-md px-3 font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

export function Navbar() {
  const [active, setActive] = useState<string>("");
  const [chromeHover, setChromeHover] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id);
          }
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-blue-400/20 bg-[#F7F6F2]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-1.5"
            onMouseEnter={() => setChromeHover(true)}
            onMouseLeave={() => setChromeHover(false)}
          >
            {["#FB7185", "#FACC15", "#38BDF8"].map((color, index) => (
              <motion.span
                key={color}
                className="size-2.5 rounded-full"
                style={{ backgroundColor: color }}
                animate={
                  chromeHover
                    ? { scale: 1.35, y: -2 }
                    : { scale: 1, y: 0 }
                }
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 22,
                  delay: chromeHover ? index * 0.06 : 0,
                }}
              />
            ))}
          </div>
          <a
            href="#top"
            className="font-heading truncate text-sm font-semibold tracking-tight text-foreground sm:text-base"
          >
            {profile.shortName}
          </a>
          <nav
            aria-label="Primary"
            className="ml-2 hidden items-center gap-0.5 lg:flex"
          >
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = active === id;
              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className={linkClass}
                  whileHover={{ y: -1.5 }}
                  transition={SPRING_TACTILE}
                >
                  <span className={isActive ? "text-foreground" : undefined}>
                    • {link.label}
                  </span>
                  {isActive ? (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-blue-500"
                      transition={SPRING_TACTILE}
                    />
                  ) : null}
                </motion.a>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ y: -1.5 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_TACTILE}
            className="hidden sm:block"
          >
            <Button
              asChild
              className="min-h-11 rounded-[6px] font-mono text-xs tracking-wider uppercase"
            >
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                download={profile.resumeFileName}
              >
                <Download className="size-3.5" strokeWidth={1.5} aria-hidden />
                Resume
              </a>
            </Button>
          </motion.div>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="lg:hidden"
                aria-label="Open menu"
              >
                <Menu strokeWidth={1.5} />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full border-blue-400/20 bg-[#F8FAFC] sm:max-w-sm"
            >
              <SheetHeader>
                <SheetTitle className="font-display text-2xl uppercase">
                  {profile.shortName}
                </SheetTitle>
              </SheetHeader>
              <StaggerContainer
                className="flex flex-col gap-1 px-4"
                stagger={0.06}
              >
                <nav aria-label="Mobile" className="contents">
                  {navLinks.map((link) => (
                    <StaggerItem key={link.href}>
                      <SheetClose asChild>
                        <a href={link.href} className={linkClass}>
                          • {link.label}
                        </a>
                      </SheetClose>
                    </StaggerItem>
                  ))}
                </nav>
              </StaggerContainer>
              <div className="mt-auto p-4">
                <Button
                  asChild
                  className="min-h-11 w-full font-mono tracking-wider uppercase"
                >
                  <a
                    href={profile.resume}
                    target="_blank"
                    rel="noreferrer"
                    download={profile.resumeFileName}
                  >
                    <Download className="size-3.5" strokeWidth={1.5} aria-hidden />
                    Resume / CV
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
