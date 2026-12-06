"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type CursorMode = "default" | "pointer" | "view" | "sticker";

function subscribePointerPrefs(onChange: () => void) {
  const fine = window.matchMedia("(pointer: fine)");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  fine.addEventListener("change", onChange);
  reduce.addEventListener("change", onChange);
  return () => {
    fine.removeEventListener("change", onChange);
    reduce.removeEventListener("change", onChange);
  };
}

function canUseCustomCursor() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function resolveMode(target: EventTarget | null): CursorMode {
  const el = target as HTMLElement | null;
  if (!el?.closest) return "default";

  if (el.closest('[data-cursor="view"]')) return "view";
  if (el.closest('[data-cursor="sticker"]')) return "sticker";
  if (
    el.closest(
      'a, button, [role="button"], [data-cursor="pointer"], input, textarea, select, summary, label',
    )
  ) {
    return "pointer";
  }

  return "default";
}

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribePointerPrefs,
    canUseCustomCursor,
    () => false,
  );
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const dotRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const badge = useRef({ x: 0, y: 0 });
  const pressed = useRef(false);
  const rafRef = useRef(0);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (event: MouseEvent) => {
      mouse.current.x = event.clientX;
      mouse.current.y = event.clientY;
      setVisible(true);
      setMode(resolveMode(event.target));
    };

    const onDown = () => {
      pressed.current = true;
    };
    const onUp = () => {
      pressed.current = false;
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const tick = () => {
      const scale = pressed.current ? 0.78 : 1;
      const dot = dotRef.current;
      const badgeEl = badgeRef.current;

      if (dot) {
        const currentX = Number(dot.dataset.x ?? mouse.current.x);
        const currentY = Number(dot.dataset.y ?? mouse.current.y);
        const nextX = currentX + (mouse.current.x - currentX) * 0.45;
        const nextY = currentY + (mouse.current.y - currentY) * 0.45;
        dot.dataset.x = String(nextX);
        dot.dataset.y = String(nextY);
        dot.style.transform = `translate3d(${nextX}px, ${nextY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      if (badgeEl) {
        badge.current.x += (mouse.current.x - badge.current.x) * 0.16;
        badge.current.y += (mouse.current.y - badge.current.y) * 0.16;
        badgeEl.style.transform = `translate3d(${badge.current.x}px, ${badge.current.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isView = mode === "view";
  const isPointer = mode === "pointer";
  const isSticker = mode === "sticker";
  const showBadge = isView || isSticker;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 150ms ease" }}
    >
      {/* Solid circular bullet only — no blue halo */}
      <div
        ref={dotRef}
        className={[
          "absolute top-0 left-0 rounded-full transition-[width,height,background-color,opacity] duration-150",
          isView ? "opacity-0" : "opacity-100",
          isPointer ? "size-2.5 bg-[#020617] dark:bg-[#F8FAFC]" : "size-2 bg-[#020617] dark:bg-[#F8FAFC]",
        ].join(" ")}
      />

      {/* Contextual badge/sticker ring only (no blue default ring) */}
      <div
        ref={badgeRef}
        className={[
          "absolute top-0 left-0 flex items-center justify-center transition-[width,height,opacity,padding,background-color,border-color] duration-200",
          showBadge ? "opacity-100" : "pointer-events-none opacity-0",
          isView
            ? "h-auto w-auto whitespace-nowrap rounded-full border-0 bg-[#FDE047] px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-[#020617] uppercase shadow-md"
            : "size-[38px] rounded-full border border-dashed border-[#FDE047]/80 bg-transparent",
        ].join(" ")}
      >
        {isView ? "VIEW ↗" : null}
      </div>
    </div>
  );
}
