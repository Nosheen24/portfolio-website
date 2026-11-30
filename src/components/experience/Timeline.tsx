"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import type { ExperienceItem } from "@/data/experience";

export function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <div className="relative">
      {/* Spine */}
      <div className="absolute left-4 top-2 h-full w-0.5 bg-edge md:left-1/2 md:-translate-x-1/2" />

      <div className="space-y-10">
        {items.map((item, i) => {
          const left = i % 2 === 0;
          return (
            <motion.div
              key={`${item.role}-${item.period}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              className={`relative pl-12 md:w-1/2 md:pl-0 ${
                left ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
              }`}
            >
              {/* Node */}
              <span
                className={`absolute left-[9px] top-3 h-4 w-4 rounded-full border-4 border-edge bg-teal shadow-glow md:left-auto ${
                  left ? "md:-right-[8px]" : "md:-left-[8px]"
                }`}
              />

              <div className="card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className="inline-block rounded-full bg-teal-wash px-3 py-1 text-xs font-semibold text-teal-deep">
                  {item.period}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-cloud">{item.role}</h3>
                <p className="text-sm font-semibold text-teal-deep">{item.company}</p>
                <p
                  className={`mt-1 flex items-center gap-1 text-xs text-cloud-faint ${
                    left ? "md:justify-end" : ""
                  }`}
                >
                  <MapPin size={12} /> {item.location}
                </p>
                <ul className={`mt-4 space-y-2 text-sm text-cloud-soft ${left ? "md:text-right" : ""}`}>
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {item.tags && (
                  <div className={`mt-4 flex flex-wrap gap-1.5 ${left ? "md:justify-end" : ""}`}>
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-mist/40 px-2 py-0.5 text-[11px] font-medium text-cloud-soft"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
