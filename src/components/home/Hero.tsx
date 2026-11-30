"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Sparkles } from "lucide-react";
import { site, heroStats } from "@/data/site";
import { TypingText } from "./TypingText";
import { Counter } from "@/components/ui/Counter";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] } },
};

const floatingChips = [
  { label: "LangGraph", x: "6%", y: "14%", d: 0 },
  { label: "RAG", x: "72%", y: "8%", d: 0.4 },
  { label: "Agents", x: "80%", y: "62%", d: 0.8 },
  { label: "LLMs", x: "2%", y: "68%", d: 1.2 },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 container-px pb-16 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: intro */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="kicker">
            Hello, I&apos;m Nosheen Fatima
          </motion.p>

          <motion.h1
            variants={item}
            className="display mt-5 text-5xl font-semibold leading-[1.02] tracking-tight text-cloud sm:text-6xl md:text-7xl"
          >
            I build{" "}
            <span className="text-teal">intelligent</span>
            <br />
            systems with{" "}
            <span className="text-teal-deep">AI</span>.
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-6 flex items-center gap-2 font-mono text-lg text-cloud-soft md:text-xl"
          >
            <span className="text-teal">&gt;</span>
            <TypingText phrases={site.titles} className="font-medium text-cloud" />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-pretty leading-relaxed text-cloud-soft"
          >
            {site.tagline} A Computer Engineering graduate from{" "}
            <span className="font-medium text-cloud">NUST</span> who turns research-grade AI
            (LLM agents, RAG pipelines, multi-agent systems) into real, shippable
            products.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="/contact" className="btn-primary">
              <Sparkles size={16} /> Hire me
            </a>
            <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <Download size={16} /> Download CV
            </a>
            <div className="ml-1 flex items-center gap-2">
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-edge text-cloud-soft transition-colors hover:border-teal hover:text-teal-deep"
              >
                <Github size={18} />
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-edge text-cloud-soft transition-colors hover:border-teal hover:text-teal-deep"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: decorative animated panel (no photo) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative mx-auto hidden aspect-square w-full max-w-md lg:block"
        >
          {/* Morphing blob */}
          <div className="absolute inset-6 animate-blob bg-gradient-to-br from-teal via-teal-soft to-coral/70 opacity-90 shadow-glow" />
          <div className="absolute inset-6 animate-blob bg-dots [background-size:16px_16px] opacity-20" style={{ animationDelay: "-3s" }} />

          {/* Center glass label */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="rounded-2xl border border-white/40 bg-white/25 px-6 py-5 text-center backdrop-blur-md">
              <p className="display text-5xl font-semibold text-white drop-shadow">AI</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                Engineer
              </p>
            </div>
          </div>

          {/* Floating chips */}
          {floatingChips.map((c) => (
            <motion.span
              key={c.label}
              className="absolute rounded-full border border-edge bg-panel px-3.5 py-1.5 text-xs font-semibold text-cloud shadow-glow"
              style={{ left: c.x, top: c.y }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4 + c.d, repeat: Infinity, ease: "easeInOut", delay: c.d }}
            >
              {c.label}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Counters strip */}
      <div className="border-y border-edge bg-mist/40">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-edge container-px sm:grid-cols-4">
          {heroStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="px-4 py-8 text-center first:pl-0"
            >
              <div className="display text-4xl font-semibold text-teal-deep md:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs font-medium uppercase tracking-wider text-cloud-faint">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
