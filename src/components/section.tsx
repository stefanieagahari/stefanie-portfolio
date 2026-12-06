import type { ReactNode } from "react";

import { HandwrittenNote } from "@/components/scrapbook-ui";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <HandwrittenNote arrow>{eyebrow}</HandwrittenNote>
        <h2 className="font-display mt-3 max-w-4xl text-4xl text-balance uppercase sm:text-5xl md:text-6xl">
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
