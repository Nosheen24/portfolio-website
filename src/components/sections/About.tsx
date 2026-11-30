"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Sparkles, Cpu, Blocks, Boxes, Bot, GitBranch, Eye } from "lucide-react";
import { SectionShell } from "./SectionShell";
import { site } from "@/data/site";

const highlights = [
  { icon: MapPin, label: "Based in", value: site.location },
  { icon: GraduationCap, label: "Education", value: "B.E. Computer Engineering, NUST" },
  { icon: Sparkles, label: "Focus", value: "Full-stack · AI engineering · Software" },
  { icon: Cpu, label: "Also", value: "LLMs · RAG · Multi-agent systems" },
];

const whatIDo = [
  {
    title: "Full-Stack Web",
    description: "React and Next.js frontends with Node.js, Express or FastAPI backends, and PostgreSQL or MongoDB underneath.",
    icon: Blocks,
  },
  {
    title: "Backend & APIs",
    description: "REST APIs, authentication, databases and role-based access.",
    icon: Boxes,
  },
  {
    title: "AI & LLM Apps",
    description: "RAG, agents and multi-agent workflows built into real applications.",
    icon: Bot,
  },
  {
    title: "DevOps & Delivery",
    description: "Docker, Git, CI/CD and cloud deployment.",
    icon: GitBranch,
  },
  {
    title: "Vision, Voice & Embedded",
    description: "Computer vision and voice features, plus low-level work like a RISC-V processor in Verilog.",
    icon: Eye,
  },
];

export function About() {
  return (
    <SectionShell
      id="about"
      kicker=""
      title="About me"
    >
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="card lg:col-span-3 p-8"
        >
          <p className="text-[17px] leading-8 text-cloud-soft">
            I&apos;m Nosheen, a software developer and Computer Engineering graduate from NUST. I build software end to end, from React and Next.js frontends to Python and Node.js backends, databases and deployment. I also work a lot with AI, turning LLMs, RAG and agentic workflows into applications people can actually use.
          </p>
          <p className="mt-5 text-[17px] leading-8 text-cloud-soft">
            My daily stack is React, Next.js, Python, FastAPI, Node.js, Express, PostgreSQL and MongoDB, with Docker, Git and CI/CD for deployment. On the AI side I&apos;ve worked with LangChain, Chroma, Groq, LLaMA, Claude and the OpenAI APIs. I also worked at a US startup as a full-stack developer, on Chrome extensions, testing and database optimization, in a distributed team.
          </p>
          <p className="mt-5 text-[17px] leading-8 text-cloud-soft">
            I like owning the whole system, from the first idea to the interface and the deployed product. That&apos;s the kind of work I want to keep doing.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((h) => (
              <div key={h.label} className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-teal-wash text-teal">
                  <h.icon size={16} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-cloud-faint">
                    {h.label}
                  </div>
                  <div className="text-sm font-medium text-cloud">{h.value}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* What I do */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card lg:col-span-2 p-8"
        >
          <h3 className="display text-xl font-semibold text-cloud">What I do</h3>
          <div className="mt-5 space-y-5">
            {whatIDo.map((s) => (
              <div key={s.title} className="group flex items-start gap-3">
                <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl border border-edge bg-white/[0.02] text-teal transition-colors group-hover:border-teal">
                  <s.icon size={18} />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-cloud">{s.title}</div>
                  <p className="mt-1 text-sm leading-relaxed text-cloud-soft">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionShell>
  );
}
