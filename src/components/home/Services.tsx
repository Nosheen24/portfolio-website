"use client";

import { motion } from "framer-motion";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="section-py container-px">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="What I do"
          title={
            <>
              Turning ideas into <span className="text-gradient">working AI</span>
            </>
          }
          description="A full-stack AI engineer's toolkit, from agents and retrieval to the products and hardware that carry them."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-edge bg-edge sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
              className="group relative bg-panel p-7 transition-colors duration-300 hover:bg-teal-wash"
            >
              <span className="display absolute right-5 top-4 text-3xl font-semibold text-edge transition-colors group-hover:text-teal/40">
                {s.number}
              </span>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-wash text-teal-deep transition-all duration-300 group-hover:bg-teal group-hover:text-void">
                <s.icon size={22} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-cloud">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cloud-soft">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
