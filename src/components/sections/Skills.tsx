"use client";

import type { IconType } from "react-icons/lib";
import { SectionShell } from "./SectionShell";
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiVite,
  SiPython,
  SiFastapi,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiSupabase,
  SiSqlite,
  SiLangchain,
  SiClaude,
  SiCrewai,
  SiTensorflow,
  SiScikitlearn,
  SiOpencv,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiDocker,
  SiLinux,
  SiPostman,
  SiCplusplus,
  SiRiscv,
  SiRaspberrypi,
  SiSolidity,
} from "react-icons/si";
import { TbBrandOpenai } from "react-icons/tb";

interface Tool {
  name: string;
  Icon?: IconType;
  /** Official brand color. Omit for black or near-black logos to inherit currentColor. */
  color?: string;
  /** Short monogram used when no official brand icon exists. */
  fallback?: string;
}

interface Category {
  title: string;
  tools: Tool[];
}

const categories: Category[] = [
  {
    title: "Frontend",
    tools: [
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "HTML", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", Icon: SiCss, color: "#1572B6" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Vite", Icon: SiVite, color: "#646CFF" },
    ],
  },
  {
    title: "Backend",
    tools: [
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "FastAPI", Icon: SiFastapi, color: "#009688" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
      { name: "Express", Icon: SiExpress },
    ],
  },
  {
    title: "Databases",
    tools: [
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "Supabase", Icon: SiSupabase, color: "#3FCF8E" },
      { name: "SQLite", Icon: SiSqlite },
    ],
  },
  {
    title: "AI & LLM",
    tools: [
      { name: "LangChain", Icon: SiLangchain },
      { name: "Chroma", fallback: "CH" },
      { name: "Groq", fallback: "GQ" },
      { name: "LLaMA", fallback: "LL" },
      { name: "Claude", Icon: SiClaude, color: "#D97757" },
      { name: "OpenAI", Icon: TbBrandOpenai },
      { name: "CrewAI", Icon: SiCrewai, color: "#FF5A50" },
    ],
  },
  {
    title: "ML & Vision",
    tools: [
      { name: "TensorFlow", Icon: SiTensorflow, color: "#FF6F00" },
      { name: "scikit-learn", Icon: SiScikitlearn, color: "#F7931E" },
      { name: "OpenCV", Icon: SiOpencv, color: "#5C3EE8" },
    ],
  },
  {
    title: "DevOps & Tools",
    tools: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub },
      { name: "GitHub Actions", Icon: SiGithubactions, color: "#2088FF" },
      { name: "Docker", Icon: SiDocker, color: "#2496ED" },
      { name: "Linux", Icon: SiLinux, color: "#FCC624" },
      { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
    ],
  },
  {
    title: "Embedded & Low-level",
    tools: [
      { name: "C++", Icon: SiCplusplus, color: "#00599C" },
      { name: "Verilog", fallback: "VE" },
      { name: "RISC-V", Icon: SiRiscv },
      { name: "FPGA", fallback: "FP" },
      { name: "Raspberry Pi", Icon: SiRaspberrypi, color: "#A22846" },
    ],
  },
  {
    title: "Blockchain",
    tools: [{ name: "Solidity", Icon: SiSolidity }],
  },
];

export function Skills() {
  return (
    <SectionShell
      id="skills"
      kicker="SKILLS"
      title="Tools I build with"
      subtitle="The languages, frameworks and tools I use to build and ship software."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {categories.map((category) => (
          <div key={category.title} className="card p-8">
            <h3 className="text-sm font-medium uppercase tracking-wide text-cloud-soft">
              {category.title}
            </h3>
            <ul className="mt-5 flex flex-wrap gap-3">
              {category.tools.map((tool) => (
                <li key={tool.name}>
                  <div
                    role="img"
                    tabIndex={0}
                    aria-label={tool.name}
                    title={tool.name}
                    className="flex h-16 w-16 flex-col items-center justify-center gap-1.5 rounded-xl border border-edge bg-white/[0.02] hover:border-teal"
                  >
                    {tool.Icon ? (
                      <tool.Icon
                        size={26}
                        aria-hidden
                        style={tool.color ? { color: tool.color } : undefined}
                      />
                    ) : (
                      <span
                        className="text-sm font-bold text-teal"
                        aria-hidden
                      >
                        {tool.fallback}
                      </span>
                    )}
                    <span className="max-w-[56px] truncate text-center text-[12px] font-medium leading-none text-cloud">
                      {tool.name}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
