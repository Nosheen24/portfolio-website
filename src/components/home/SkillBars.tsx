"use client";

import { motion } from "framer-motion";
import { proficiencies } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function SkillBars() {
  const mid = Math.ceil(proficiencies.length / 2);
  const columns = [proficiencies.slice(0, mid), proficiencies.slice(mid)];

  return (
    <section className="section-py bg-mist/40">
      <div className="mx-auto max-w-6xl container-px">
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            align="left"
            eyebrow="My Skills"
            title={
              <>
                Comfortable across the <span className="text-gradient">whole stack</span>
              </>
            }
            description="Deepest in AI/LLM engineering, but equally at home building the products, backends, and models around it."
            className="mx-0"
          />

          <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {columns.map((col, ci) => (
              <div key={ci} className="space-y-6">
                {col.map((p, i) => (
                  <div key={p.name}>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-cloud">{p.name}</span>
                      <span className="font-mono text-xs text-teal-deep">{p.level}%</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-edge">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${p.level}%` }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 1, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                        className="h-full rounded-full bg-gradient-to-r from-teal to-teal-soft"
                      />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center lg:justify-start">
          <Button href="/skills" variant="outline">
            See all skills <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
