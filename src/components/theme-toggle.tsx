"use client";

import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { SPRING_TACTILE } from "@/components/motion-primitives";
import { Button } from "@/components/ui/button";

function subscribe() {
  return () => {};
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const isDark = mounted ? resolvedTheme === "dark" : true;

  return (
    <motion.div whileTap={{ scale: 0.9 }} transition={SPRING_TACTILE}>
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="Toggle color theme"
        data-cursor="pointer"
        onClick={() => setTheme(isDark ? "light" : "dark")}
      >
        {/* CSS-class swap avoids theme hydration mismatch before mount */}
        <Sun
          strokeWidth={1.5}
          className={mounted ? (isDark ? "block" : "hidden") : "hidden dark:block"}
        />
        <Moon
          strokeWidth={1.5}
          className={mounted ? (isDark ? "hidden" : "block") : "block dark:hidden"}
        />
      </Button>
    </motion.div>
  );
}
