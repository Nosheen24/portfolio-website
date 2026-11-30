"use client";

import { motion } from "framer-motion";
import { aiFocusAreas } from "@/data/ai-focus";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function AIFocus() {
  return (
    <section className="section-py container-px">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="AI Engineering Focus"
          title={
            <>
              The building blocks of <span className="text-gradient">modern AI</span>
            </>
          }
          description="The primitives I work with every day, from agents and retrieval to evaluation and observability."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {aiFocusAreas.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              whileHover={{ y: -6 }}
              className="card group p-5 transition-shadow duration-300 hover:shadow-lift"
            >
              <div
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-glow transition-transform duration-300 group-hover:scale-110",
                  area.accent
                )}
              >
                <area.icon size={20} />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-cloud">{area.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-cloud-soft">
                {area.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
