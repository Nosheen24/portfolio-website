"use client";

import { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

interface SectionShellProps {
  id: string;
  kicker?: string;
  title: ReactNode;
  subtitle?: string;
  children: ReactNode;
  alt?: boolean;
}

/** Consistent dark section wrapper with a kicker + heading. */
export function SectionShell({
  id,
  kicker,
  title,
  subtitle,
  children,
  alt = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={`relative section-py ${alt ? "bg-mist/40" : ""}`}
    >
      <div className="mx-auto max-w-6xl container-px">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center md:mb-20">
          {kicker && <span className="kicker justify-center">{kicker}</span>}
          <h2 className={`display font-bold tracking-tight text-cloud ${kicker ? "mt-4 text-3xl sm:text-4xl md:text-5xl" : "text-3xl sm:text-4xl md:text-5xl"}`}>
            {title}
          </h2>
          {subtitle && (
            <p className="mt-5 text-lg leading-relaxed text-cloud-soft">{subtitle}</p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
