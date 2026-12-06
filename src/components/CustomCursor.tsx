"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type CursorMode = "default" | "pointer" | "view" | "sticker";

const LERP = 0.38;
const IDLE_SPEED = 0.15;
const IDLE_DELAY_MS = 800;
const TRAIL_SPEED = 4;
const HOTSPOT = 4;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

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

function PaperAirplaneSvg() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block overflow-visible"
    >
      {/* Left outer wing */}
      <path
        d="M4 4 L22 58 L34 48 Z"
        fill="#9DF5FF"
        stroke="#182026"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right outer wing */}
      <path
        d="M4 4 L58 22 L48 34 Z"
        fill="#8CEEFF"
        stroke="#182026"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Center crease (left facet) */}
      <path
        d="M4 4 L34 48 L40 42 Z"
        fill="#6C8392"
        stroke="#182026"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Center crease (right facet) */}
      <path
        d="M4 4 L48 34 L40 42 Z"
        fill="#5F7685"
        stroke="#182026"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Specular highlights on upper wing edges */}
      <path
        d="M8 10 L20 48"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M10 8 L48 20"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribePointerPrefs,
    canUseCustomCursor,
    () => false,
  );
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const outerRef = useRef<HTMLDivElement>(null);
  const planeWrapRef = useRef<HTMLDivElement>(null);
  const floatWrapRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const sparkleRef = useRef<HTMLSpanElement>(null);

  const mouse = useRef({ x: -100, y: -100 });
  const pos = useRef({ x: -100, y: -100 });
  const badge = useRef({ x: -100, y: -100 });
  const bank = useRef(0);
  const modeRef = useRef<CursorMode>("default");
  const pressed = useRef(false);
  const swoopUntil = useRef(0);
  const idleSince = useRef<number | null>(null);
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

      const nextMode = resolveMode(event.target);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const onDown = () => {
      pressed.current = true;
      swoopUntil.current = 0;
    };
    const onUp = () => {
      pressed.current = false;
      swoopUntil.current = performance.now() + 160;
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const tick = (time: number) => {
      const prevX = pos.current.x;
      const prevY = pos.current.y;
      const nextX = prevX + (mouse.current.x - prevX) * LERP;
      const nextY = prevY + (mouse.current.y - prevY) * LERP;
      const vx = nextX - prevX;
      const vy = nextY - prevY;
      const speed = Math.hypot(vx, vy);

      pos.current.x = nextX;
      pos.current.y = nextY;

      // Banking from velocity; spring to 0 when slow
      const targetBank =
        speed < IDLE_SPEED
          ? 0
          : clamp(vx * 0.65 - vy * 0.25, -22, 22);
      bank.current += (targetBank - bank.current) * 0.22;

      if (speed < IDLE_SPEED) {
        if (idleSince.current === null) idleSince.current = time;
      } else {
        idleSince.current = null;
      }

      const idleActive =
        idleSince.current !== null && time - idleSince.current > IDLE_DELAY_MS;
      const idleY = idleActive ? Math.sin(time * 0.0032) * 3 : 0;
      const idleRotate = idleActive ? Math.sin(time * 0.0024) * 3.5 : 0;

      const currentMode = modeRef.current;
      let modeScale = 1;
      let modeTilt = 0;
      let filter =
        "drop-shadow(0 6px 10px rgba(0, 12, 36, 0.55))";

      if (currentMode === "pointer") {
        modeScale = 1.12;
        modeTilt = -6;
        filter =
          "drop-shadow(0 6px 10px rgba(0, 12, 36, 0.55)) drop-shadow(0 0 10px rgba(56, 189, 248, 0.7))";
      } else if (currentMode === "sticker") {
        modeTilt = 8;
      }

      // Click compress / release dart swoop
      let clickTx = 0;
      let clickTy = 0;
      let clickScale = 1;
      if (pressed.current) {
        clickTx = 2;
        clickTy = 2;
        clickScale = 0.86;
      } else if (time < swoopUntil.current) {
        const t = 1 - (swoopUntil.current - time) / 160;
        const ease = Math.sin(Math.min(1, t) * Math.PI);
        clickTx = -4 * ease;
        clickTy = -4 * ease;
        clickScale = 1 + 0.06 * ease;
      }

      const outer = outerRef.current;
      const planeWrap = planeWrapRef.current;
      const floatWrap = floatWrapRef.current;
      const badgeEl = badgeRef.current;

      if (outer) {
        outer.style.transform = `translate3d(${nextX - HOTSPOT}px, ${nextY - HOTSPOT}px, 0)`;
      }

      if (planeWrap) {
        const rotate = bank.current + modeTilt;
        planeWrap.style.transform = `translate3d(${clickTx}px, ${clickTy}px, 0) rotate(${rotate}deg) scale(${modeScale * clickScale})`;
        planeWrap.style.filter = filter;
      }

      if (floatWrap) {
        floatWrap.style.transform = `translate3d(0, ${idleY}px, 0) rotate(${idleRotate}deg)`;
      }

      // Wind trail behind tail (bottom-right of plane)
      const trailOpacity = speed > TRAIL_SPEED ? clamp((speed - TRAIL_SPEED) / 10, 0, 0.9) : 0;
      trailRefs.current.forEach((node, i) => {
        if (!node) return;
        const offset = (i + 1) * 7;
        node.style.opacity = String(trailOpacity * (1 - i * 0.28));
        node.style.transform = `translate3d(${14 + offset * 0.55}px, ${14 + offset * 0.55}px, 0) rotate(45deg) scaleX(${1 + i * 0.15})`;
      });

      // VIEW badge lagged beside tail
      if (badgeEl) {
        const badgeTargetX = nextX + 28;
        const badgeTargetY = nextY + 22;
        badge.current.x += (badgeTargetX - badge.current.x) * 0.18;
        badge.current.y += (badgeTargetY - badge.current.y) * 0.18;
        badgeEl.style.transform = `translate3d(${badge.current.x}px, ${badge.current.y}px, 0) rotate(6deg)`;
      }

      // Sticker sparkle pulse
      const sparkle = sparkleRef.current;
      if (sparkle) {
        if (currentMode === "sticker") {
          const pulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * 0.012));
          sparkle.style.opacity = String(pulse);
          sparkle.style.transform = `scale(${0.85 + pulse * 0.35})`;
        } else {
          sparkle.style.opacity = "0";
        }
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

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 150ms ease" }}
    >
      <div ref={outerRef} className="absolute top-0 left-0 will-change-transform">
        <div
          ref={planeWrapRef}
          className="relative origin-[4px_4px] will-change-transform"
          style={{
            filter: "drop-shadow(0 6px 10px rgba(0, 12, 36, 0.55))",
          }}
        >
          <div ref={floatWrapRef} className="relative will-change-transform">
            {/* Wind contrail streaks */}
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                ref={(el) => {
                  trailRefs.current[i] = el;
                }}
                className="absolute top-0 left-0 h-[2px] w-3 rounded-full opacity-0"
                style={{
                  background: i % 2 === 0 ? "#7DD3FC" : "#BAE6FD",
                  boxShadow: "0 0 4px rgba(125, 211, 252, 0.5)",
                }}
              />
            ))}

            <PaperAirplaneSvg />

            {/* Sticker sparkle accent */}
            <span
              ref={sparkleRef}
              className="absolute -top-1 -right-0.5 size-1.5 rounded-full bg-white opacity-0 shadow-[0_0_6px_2px_rgba(255,255,255,0.85)]"
            />
          </div>
        </div>
      </div>

      <div
        ref={badgeRef}
        className={[
          "absolute top-0 left-0 font-mono text-[10px] font-bold tracking-wider text-[#020617] uppercase shadow-md will-change-transform",
          "rounded-[4px] border border-slate-950/30 bg-[#FDE047] px-2 py-0.5 whitespace-nowrap",
          "transition-opacity duration-200",
          isView ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      >
        VIEW ↗
      </div>
    </div>
  );
}
