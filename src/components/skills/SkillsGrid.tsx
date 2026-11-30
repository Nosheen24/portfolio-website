"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";
import { cn } from "@/lib/utils";

export function SkillsGrid() {
  const groups = skillGroups;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {groups.map((group, gi) => (
        <motion.div
          key={group.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: (gi % 2) * 0.08 }}
          className="card group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
        >
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-glow",
                group.accent
              )}
            >
              <group.icon size={20} />
            </div>
            <h3 className="text-lg font-semibold text-cloud">{group.title}</h3>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {group.skills.map((skill, si) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: si * 0.03 }}
                whileHover={{ y: -3 }}
                className="cursor-default rounded-lg border border-edge bg-mist/40 px-3 py-1.5 text-sm font-medium text-cloud-soft transition-colors hover:border-teal hover:bg-teal-wash hover:text-teal-deep"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
