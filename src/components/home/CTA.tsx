"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function CTA() {
  return (
    <section className="section-py container-px">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-void px-8 py-16 text-center md:px-16 md:py-20">
            {/* Decorative blobs */}
            <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-teal/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-coral/25 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-dots [background-size:22px_22px] opacity-[0.07]" />

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="display relative text-balance text-4xl font-semibold tracking-tight text-cloud md:text-5xl"
            >
              Have an idea that needs{" "}
              <span className="text-teal-soft">intelligence</span>?
            </motion.h2>
            <p className="relative mx-auto mt-5 max-w-xl text-pretty text-cloud-soft/70">
              I&apos;m open to AI/LLM engineering and software roles. Let&apos;s build
              something people remember.
            </p>
            <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
              <a href="/contact" className="btn-primary">
                <Mail size={16} /> Get in touch <ArrowRight size={16} />
              </a>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Explore GitHub
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
