import type { LucideIcon } from "lucide-react";
import {
  Brain,
  Code2,
  Boxes,
  Cloud,
  Database,
  Cpu,
  Blocks,
  Wrench,
  Eye,
} from "lucide-react";

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  accent: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & LLM Engineering",
    icon: Brain,
    accent: "from-teal via-teal-soft to-coral",
    skills: [
      "LangGraph",
      "LangChain",
      "LlamaIndex",
      "DSPy",
      "RAG Pipelines",
      "Multi-Agent Systems",
      "Prompt Engineering",
      "Function Calling",
      "OpenAI",
      "Claude",
      "Gemini",
      "Groq · LLaMA",
      "Whisper",
      "Vector Databases",
    ],
  },
  {
    title: "Programming Languages",
    icon: Code2,
    accent: "from-teal-deep to-teal",
    skills: ["Python", "JavaScript", "TypeScript", "C++", "SQL", "Verilog", "Solidity"],
  },
  {
    title: "Frontend",
    icon: Blocks,
    accent: "from-coral to-teal",
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "HTML / CSS", "Shadcn UI"],
  },
  {
    title: "Backend & APIs",
    icon: Boxes,
    accent: "from-teal via-teal-soft to-teal-deep",
    skills: ["FastAPI", "Express.js", "Flask", "Node.js", "REST APIs"],
  },
  {
    title: "Databases",
    icon: Database,
    accent: "from-teal-deep to-coral",
    skills: ["MongoDB", "PostgreSQL", "SQL", "Vector Stores", "Redis"],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    accent: "from-teal via-teal-soft to-teal-deep",
    skills: ["Docker", "CI/CD", "GitHub Actions", "Azure", "AWS", "Linux", "Bash"],
  },
  {
    title: "ML & Data Science",
    icon: Wrench,
    accent: "from-coral to-teal-deep",
    skills: ["pandas", "NumPy", "scikit-learn", "TensorFlow", "LightGBM", "XGBoost", "OpenCV", "NLP"],
  },
  {
    title: "Embedded & Hardware",
    icon: Cpu,
    accent: "from-teal-deep to-teal",
    skills: ["Raspberry Pi", "ESP32", "Arduino", "FPGA", "RISC-V", "Computer Vision"],
  },
];

// Proficiency bars for the home "Skills" section (Clyde-style progress bars)
export interface Proficiency {
  name: string;
  level: number; // 0 to 100
}

export const proficiencies: Proficiency[] = [
  { name: "Python", level: 95 },
  { name: "LangChain / LangGraph", level: 90 },
  { name: "RAG & Vector Databases", level: 88 },
  { name: "Multi-Agent Systems", level: 86 },
  { name: "Prompt Engineering", level: 92 },
  { name: "React / Next.js / TypeScript", level: 85 },
  { name: "FastAPI / Node / Express", level: 84 },
  { name: "Machine Learning (scikit-learn, XGBoost)", level: 82 },
  { name: "Docker / CI-CD / Cloud", level: 78 },
  { name: "SQL & Databases", level: 86 },
];

// Marquee strip for the hero / home page
export const marqueeSkills: string[] = [
  "LangGraph",
  "LangChain",
  "RAG",
  "Multi-Agent Systems",
  "OpenAI",
  "Claude",
  "Gemini",
  "Python",
  "FastAPI",
  "Docker",
  "Vector DBs",
  "Prompt Engineering",
  "TypeScript",
  "Next.js",
  "Whisper",
  "CrewAI",
  "Function Calling",
];

// ─────────────────────────────────────────────────────────────────────────
// Engineering Ecosystem. Data driving the radial capability map
// (Skills section). Domains, not tool lists: each node represents a
// connected area of engineering practice, with a few verified signature
// technologies revealed on focus.
// ─────────────────────────────────────────────────────────────────────────

export type EcosystemAccent = "teal" | "coral" | "neutral";

export interface EcosystemDomain {
  id: string;
  /** Full title shown in the detail panel. */
  title: string;
  /** Compact label shown under the orbiting node. */
  short: string;
  /** Architectural layer, shown as the panel kicker. */
  layer: string;
  /** One-line capability statement. */
  blurb: string;
  icon: LucideIcon;
  accent: EcosystemAccent;
  /** Verified, representative technologies (all appear in shipped work). */
  signature: string[];
}

export const ecosystemDomains: EcosystemDomain[] = [
  {
    id: "foundations",
    title: "Programming & Computer Science",
    short: "Foundations",
    layer: "Foundation Layer",
    blurb:
      "Languages, data structures, and computer architecture, the fundamentals every other capability is built on.",
    icon: Code2,
    accent: "teal",
    signature: ["Python", "C++", "TypeScript", "JavaScript"],
  },
  {
    id: "ai",
    title: "AI & LLM Engineering",
    short: "AI & LLM",
    layer: "Intelligence Layer",
    blurb:
      "Turning language models into dependable products with autonomous agents, retrieval pipelines, and grounded reasoning over private data.",
    icon: Brain,
    accent: "coral",
    signature: ["LangChain", "RAG Pipelines", "Prompt Engineering", "OpenAI"],
  },
  {
    id: "fullstack",
    title: "Full-Stack & Interface",
    short: "Full-Stack",
    layer: "Interface Layer",
    blurb:
      "Shipping responsive, production web apps end to end with component systems, motion, and the polish that makes them feel effortless.",
    icon: Blocks,
    accent: "teal",
    signature: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "backend",
    title: "Backend & API Engineering",
    short: "Backend",
    layer: "Service Layer",
    blurb:
      "Fast, secure services and APIs that connect models, data, and interfaces into one reliable system.",
    icon: Boxes,
    accent: "teal",
    signature: ["FastAPI", "Node.js", "Express.js", "Flask"],
  },
  {
    id: "data",
    title: "Data & Databases",
    short: "Data",
    layer: "Data Layer",
    blurb:
      "Modeling, storing, and retrieving information, including relational, document, and vector stores that work together.",
    icon: Database,
    accent: "neutral",
    signature: ["PostgreSQL", "MongoDB", "Vector Databases", "SQL"],
  },
  {
    id: "ml",
    title: "ML & Computer Vision",
    short: "ML & Vision",
    layer: "Intelligence Layer",
    blurb:
      "Classical machine learning and vision with gradient-boosted models, feature engineering, and real-time computer vision on constrained edge hardware.",
    icon: Eye,
    accent: "coral",
    signature: ["scikit-learn", "OpenCV", "XGBoost", "NumPy"],
  },
  {
    id: "devops",
    title: "Cloud & DevOps",
    short: "DevOps",
    layer: "Infrastructure Layer",
    blurb:
      "Containerized delivery and automated CI/CD, shipping often, reliably, and without drama.",
    icon: Cloud,
    accent: "neutral",
    signature: ["Docker", "GitHub Actions", "CI/CD", "Linux"],
  },
  {
    id: "embedded",
    title: "Embedded & Computer Engineering",
    short: "Embedded",
    layer: "Systems Layer",
    blurb:
      "From RTL and FPGAs to microcontrollers, where software meets silicon and timing is everything.",
    icon: Cpu,
    accent: "teal",
    signature: ["Verilog", "FPGA", "RISC-V", "ESP32", "Raspberry Pi"],
  },
];
