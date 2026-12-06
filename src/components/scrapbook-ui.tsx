"use client";

import type { ReactNode } from "react";

import { motion, SPRING_STICKER, SPRING_TACTILE } from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

type TapePlacement =
  | "top-left"
  | "top-right"
  | "top-center"
  | "bottom-right"
  | "bottom-left";

const tapePlacementClass: Record<TapePlacement, string> = {
  "top-left": "-top-2 left-3",
  "top-right": "-top-2 right-3",
  "top-center": "-top-2 left-1/2 -translate-x-1/2",
  "bottom-right": "-bottom-2 right-4",
  "bottom-left": "-bottom-2 left-4",
};

export function MaskingTape({
  placement = "top-center",
  rotate = -3,
  className,
}: {
  placement?: TapePlacement;
  rotate?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute z-20 h-5 w-16 motion-safe-rotate sm:h-6 sm:w-20",
        "border-x border-white/20 bg-amber-100/75 shadow-xs backdrop-blur-[2px]",
        "dark:bg-sky-100/25",
        tapePlacementClass[placement],
        className,
      )}
      style={{
        transform: `rotate(${rotate}deg)`,
        clipPath:
          "polygon(2% 0%, 98% 0%, 100% 18%, 97% 35%, 100% 52%, 98% 70%, 100% 88%, 98% 100%, 2% 100%, 0% 85%, 3% 68%, 0% 50%, 2% 32%, 0% 15%)",
      }}
    />
  );
}

const stickerColors = {
  yellow: "bg-sticky-yellow text-slate-950 border-slate-950/20",
  sky: "bg-sticky-sky text-slate-950 border-slate-950/20",
  mint: "bg-sticky-mint text-slate-950 border-slate-950/20",
  coral: "bg-sticky-coral text-slate-950 border-slate-950/20",
  royal: "bg-blue-600 text-white border-blue-800/30",
  white: "bg-surface-paper text-slate-950 border-slate-950/20",
  amber: "bg-sticky-amber text-slate-950 border-slate-950/20",
} as const;

export type StickerColor = keyof typeof stickerColors;

export function StickerBadge({
  children,
  color = "yellow",
  rotate = 0,
  className,
  interactive = true,
}: {
  children: ReactNode;
  color?: StickerColor;
  rotate?: number;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <motion.span
      data-cursor="sticker"
      className={cn(
        "inline-flex items-center rounded-[4px] border px-3 py-1 font-mono text-xs font-semibold tracking-wider uppercase shadow-xs",
        stickerColors[color],
        className,
      )}
      initial={false}
      animate={{ rotate }}
      whileHover={
        interactive
          ? { y: -3, scale: 1.04, rotate: rotate + (rotate >= 0 ? 3 : -3) }
          : undefined
      }
      whileTap={interactive ? { scale: 0.96 } : undefined}
      transition={SPRING_STICKER}
    >
      {children}
    </motion.span>
  );
}

function HandArrow({
  className,
  direction = "down-right",
}: {
  className?: string;
  direction?: "down-right" | "down-left" | "up-right";
}) {
  const paths = {
    "down-right": "M4 4 C 28 8, 42 28, 52 48 M44 42 L52 48 L44 50",
    "down-left": "M56 4 C 32 8, 18 28, 8 48 M16 42 L8 48 L16 50",
    "up-right": "M4 52 C 28 44, 42 24, 52 8 M44 14 L52 8 L44 6",
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 56"
      className={cn("h-8 w-10 text-sky-300 dark:text-sky-300", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[direction]} />
    </svg>
  );
}

export function HandwrittenNote({
  children,
  arrow,
  arrowDirection = "down-right",
  className,
}: {
  children: ReactNode;
  arrow?: boolean;
  arrowDirection?: "down-right" | "down-left" | "up-right";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "font-script inline-flex items-center gap-2 text-lg text-blue-700 sm:text-xl dark:text-sky-300",
        className,
      )}
    >
      <span>{children}</span>
      {arrow ? <HandArrow direction={arrowDirection} /> : null}
    </div>
  );
}

export function PolaroidFrame({
  children,
  caption,
  rotate = 2,
  className,
  tape = true,
}: {
  children: ReactNode;
  caption?: string;
  rotate?: number;
  className?: string;
  tape?: boolean;
}) {
  return (
    <motion.figure
      data-cursor="sticker"
      className={cn(
        "relative max-w-sm rounded-[4px] border border-slate-300/80 bg-[#F8FAFC] p-3 pb-7 text-slate-950 shadow-md",
        className,
      )}
      initial={false}
      animate={{ rotate }}
      whileHover={{ rotate: 0, y: -4 }}
      transition={SPRING_TACTILE}
    >
      {tape ? (
        <>
          <MaskingTape placement="top-left" rotate={-4} />
          <MaskingTape placement="top-right" rotate={3} />
        </>
      ) : null}
      <div className="overflow-hidden rounded-[2px] border border-slate-200 bg-slate-100">
        {children}
      </div>
      {caption ? (
        <figcaption className="font-script mt-3 text-center text-base text-slate-700">
          {caption}
        </figcaption>
      ) : null}
    </motion.figure>
  );
}

export function DevicePreview({
  monogram,
  category,
  highlights,
  variant = "ipad",
  image,
  title,
  className,
}: {
  monogram: string;
  category: string;
  highlights?: readonly string[];
  variant?: "ipad" | "iphone" | "browser";
  image?: string;
  title: string;
  className?: string;
}) {
  const frame =
    variant === "iphone"
      ? "aspect-[9/16] max-h-64 w-36 rounded-[1.25rem]"
      : variant === "browser"
        ? "aspect-[16/10] w-full max-w-sm rounded-md"
        : "aspect-[4/3] w-full max-w-sm rounded-lg";

  return (
    <div
      className={cn(
        "relative border border-blue-300/30 bg-[#060E24] p-2 shadow-md",
        frame,
        className,
      )}
    >
      {variant === "browser" ? (
        <div className="mb-2 flex items-center gap-1.5 px-1">
          <span className="size-2 rounded-full bg-[#FB7185]" />
          <span className="size-2 rounded-full bg-[#FACC15]" />
          <span className="size-2 rounded-full bg-[#38BDF8]" />
          <span className="ml-2 truncate font-mono text-[10px] tracking-wider text-slate-400 uppercase">
            {title}
          </span>
        </div>
      ) : null}
      <div
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-[inherit] border border-blue-400/20",
          variant === "browser" ? "min-h-0 flex-1" : "h-full",
        )}
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(148,197,255,0.08) 1px, transparent 1px), linear-gradient(to right, rgba(148,197,255,0.06) 1px, transparent 1px)",
          backgroundSize: "100% 16px, 16px 100%",
        }}
      >
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="relative z-10 flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
            <span className="font-display text-3xl text-white">{monogram}</span>
            <span className="font-mono text-[10px] tracking-wider text-sky-200 uppercase">
              {category}
            </span>
            {highlights && highlights.length > 0 ? (
              <div className="flex flex-wrap justify-center gap-1">
                {highlights.slice(0, 3).map((item) => (
                  <span
                    key={item}
                    className="rounded-[2px] border border-blue-300/30 bg-blue-950/50 px-1.5 py-0.5 font-mono text-[9px] tracking-wide text-slate-200 uppercase"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
