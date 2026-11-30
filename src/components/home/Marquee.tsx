"use client";

import { marqueeSkills } from "@/data/skills";

/** Infinite horizontal marquee of tech keywords on the ink band. */
export function Marquee() {
  const row = [...marqueeSkills, ...marqueeSkills];
  return (
    <section className="overflow-hidden border-y border-edge bg-void py-4">
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#070a0f_8%,#070a0f_92%,transparent)]">
        <div className="flex w-max animate-[marquee_38s_linear_infinite] items-center gap-3 hover:[animation-play-state:paused]">
          {row.map((s, i) => (
            <span key={i} className="flex items-center gap-3 whitespace-nowrap text-sm font-medium text-cloud-soft/70">
              {s}
              <span className="text-teal">✦</span>
            </span>
          ))}
        </div>
      </div>
      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
