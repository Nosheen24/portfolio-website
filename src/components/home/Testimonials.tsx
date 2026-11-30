"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(0);
  const t = testimonials[i];

  const go = (d: number) => {
    setDir(d);
    setI((prev) => (prev + d + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-py container-px">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Kind Words"
          title={
            <>
              What people I&apos;ve worked with <span className="text-gradient">say</span>
            </>
          }
        />

        <div className="relative mt-12">
          <div className="card relative overflow-hidden px-8 py-10 md:px-14 md:py-14">
            <Quote size={56} className="absolute -left-2 -top-2 text-teal-wash" />
            <div className="relative min-h-[9rem]">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={i}
                  custom={dir}
                  initial={{ opacity: 0, x: dir >= 0 ? 40 : -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir >= 0 ? -40 : 40 }}
                  transition={{ duration: 0.4 }}
                >
                  <p className="display text-xl leading-relaxed text-cloud md:text-2xl">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-7 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal text-sm font-bold text-void">
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-cloud">{t.name}</p>
                      <p className="text-sm text-cloud-soft">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              aria-label="Previous"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-edge text-cloud-soft transition-colors hover:border-teal hover:text-teal-deep"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  onClick={() => {
                    setDir(idx > i ? 1 : -1);
                    setI(idx);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    idx === i ? "w-7 bg-teal" : "w-2 bg-edge hover:bg-teal-soft"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              aria-label="Next"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-edge text-cloud-soft transition-colors hover:border-teal hover:text-teal-deep"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
