import Image from "next/image";
import type { MouseEvent } from "react";

import { cn } from "@/lib/utils";

export function isAppStoreLink(link: { label: string; href: string }) {
  return (
    /app\s*store/i.test(link.label) || /apps\.apple\.com/i.test(link.href)
  );
}

export function AppStoreBadge({
  href,
  className,
  onClick,
}: {
  href: string;
  className?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
      className={cn(
        "inline-block shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
      aria-label="Download on the App Store"
    >
      <Image
        src="/badges/app-store-badge.png"
        alt="Download on the App Store"
        width={156}
        height={55}
        className="h-10 w-auto sm:h-[2.75rem]"
        priority={false}
      />
    </a>
  );
}
