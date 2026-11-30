"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, GraduationCap, Users, type LucideIcon } from "lucide-react";
import { SectionShell } from "./SectionShell";
import { experience, education, leadership, type ExperienceItem } from "@/data/experience";

const groups: { key: string; icon: LucideIcon; items: ExperienceItem[] }[] = [
  { key: "Work", icon: Briefcase, items: experience },
  { key: "Education", icon: GraduationCap, items: education },
  { key: "Leadership", icon: Users, items: leadership },
];

function TimelineItem({
  item,
  index,
  icon: Icon,
  isLast,
}: {
  item: ExperienceItem;
  index: number;
  icon: LucideIcon;
  isLast: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="relative pl-10"
    >
      {/* Node + connecting line */}
      <span className="absolute left-0 top-6 h-3.5 w-3.5 -translate-x-[1px] rounded-full border-2 border-teal bg-void shadow-glow" />
      {!isLast && (
        <span className="absolute left-[6px] top-10 h-[calc(100%+1.75rem)] w-px bg-edge" />
      )}

      <div className="card p-7 transition-colors hover:border-teal/40 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-teal-wash text-teal">
            <Icon size={22} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xl font-semibold text-cloud">{item.role}</h4>
              <span className="rounded-full border border-edge bg-white/[0.02] px-3 py-1 text-xs text-cloud-faint">
                {item.period}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <span className="text-[15px] font-medium text-teal">{item.company}</span>
              {item.employmentType && (
                <span
                  className="rounded-full border border-edge bg-white/[0.02] px-2 py-0.5 text-[11px] font-medium text-cloud-faint"
                >
                  {item.employmentType}
                </span>
              )}
            </div>
            <div className="text-sm text-cloud-faint">{item.location}</div>
          </div>
        </div>

        <ul className="mt-5 space-y-3">
          {item.points.map((p, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-7 text-cloud-soft">
              <span className="mt-3 h-1.5 w-1.5 flex-none rounded-full bg-teal" />
              {p}
            </li>
          ))}
        </ul>

        {item.tags && (
          <div className="mt-5 flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <span
                key={t}
                className="rounded-md bg-teal-wash px-2.5 py-1 text-xs text-teal"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function Experience() {
  const [active, setActive] = useState(groups[0].key);
  const current = groups.find((g) => g.key === active) ?? groups[0];

  return (
    <SectionShell
      id="experience"
      kicker="Work Experience"
      title={
        <>
          The road so <span className="text-gradient">far</span>
        </>
      }
      subtitle="Internships, education, and leadership: the path that shaped how I work."
      alt
    >
      {/* Tab / filter control */}
      <div className="mb-12 flex justify-center">
        <div className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-edge bg-white/[0.02] p-1.5">
          {groups.map((g) => {
            const isActive = g.key === active;
            return (
              <button
                key={g.key}
                onClick={() => setActive(g.key)}
                className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? "text-void" : "text-cloud-soft hover:text-cloud"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="exp-tab-pill"
                    className="absolute inset-0 rounded-full bg-teal"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <g.icon size={16} />
                  {g.key}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active timeline: single column, full width */}
      <div className="mx-auto max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="space-y-7"
          >
            {current.items.map((item, i) => (
              <TimelineItem
                key={item.role + item.company}
                item={item}
                index={i}
                icon={current.icon}
                isLast={i === current.items.length - 1}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionShell>
  );
}
