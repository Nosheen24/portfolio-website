"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, GraduationCap, Github, Linkedin, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { site } from "@/data/site";
import { ParticleField } from "@/components/ui/ParticleField";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* 3D particle backdrop */}
      <ParticleField />
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-teal/20 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-coral/15 blur-[120px]" />
      </div>
      {/* Fade to page background at the bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-void" />

      <div className="relative z-10 mx-auto w-full max-w-6xl container-px py-20">
        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* LEFT: text content */}
          <div className="order-2 flex min-w-0 flex-col items-start lg:order-1">
            {/* 1. Availability badge */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-edge bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-cloud-soft backdrop-blur"
            >
              <span className="h-2 w-2 flex-none rounded-full bg-teal" aria-hidden />
              Open to software, full-stack and AI engineer roles
            </motion.p>

            {/* 2. Greeting + name heading */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-2 text-sm uppercase tracking-[0.25em] text-cloud-faint"
            >
              Hi, I&apos;m
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-2 display text-3xl font-bold leading-[1.05] tracking-tight text-cloud sm:text-4xl md:text-5xl"
            >
              Nosheen Fatima
            </motion.h1>

            {/* 3. Role line - largest and boldest text */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-4 text-[clamp(1.75rem,4.5vw,2.75rem)] font-extrabold leading-[1.1] tracking-tight text-teal"
            >
              Full-Stack Developer & AI Engineer
            </motion.h1>

            {/* 4. Short intro line */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26 }}
              className="mt-4 max-w-[520px] text-lg leading-8 text-cloud-soft text-pretty"
            >
              I build web apps, backend systems and AI features, from the first idea to the deployed product.
            </motion.p>

            {/* 5. Info row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-edge bg-white/[0.02] px-4 py-2 text-sm text-cloud-soft">
                <MapPin className="h-4 w-4 flex-none text-teal" aria-hidden />
                Islamabad, Pakistan
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-edge bg-white/[0.02] px-4 py-2 text-sm text-cloud-soft">
                <GraduationCap className="h-4 w-4 flex-none text-teal" aria-hidden />
                B.E. Computer Engineering, NUST
              </span>
            </motion.div>

            {/* 6. Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href={site.resumeUrl} download className="btn-primary">
                <Download size={16} /> Résumé
              </a>
              <a href="#contact" className="btn-outline">
                Contact me
              </a>
            </motion.div>
          </div>

          {/* RIGHT: profile photo + social icons */}
          <div className="order-1 flex flex-col items-center lg:order-2">
            <div className="h-[200px] w-[200px] md:h-[300px] md:w-[300px] lg:h-[380px] lg:w-[380px] overflow-hidden rounded-full border border-white/10">
              <Image
                src="/nosheen_profile.jpg"
                alt="Nosheen Fatima"
                width={380}
                height={380}
                priority
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Social icons below photo */}
            <div className="mt-6 flex items-center gap-3" role="list" aria-label="Social links">
              <a
                href="https://www.linkedin.com/in/nosheen-fatima-55a184250"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-edge bg-white/[0.02] text-cloud-soft transition-colors hover:border-teal hover:text-teal"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/Nosheen24"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-edge bg-white/[0.02] text-cloud-soft transition-colors hover:border-teal hover:text-teal"
              >
                <Github size={20} />
              </a>
              <a
                href="mailto:nosheen2425@gmail.com"
                title="Email"
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-edge bg-white/[0.02] text-cloud-soft transition-colors hover:border-teal hover:text-teal"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-cloud-faint transition-colors hover:text-teal"
      >
        <ArrowDown size={22} className="animate-bounce" />
      </a>
    </section>
  );
}
