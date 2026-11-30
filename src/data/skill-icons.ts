import type { ComponentType } from "react";
import {
  Network,
  Workflow,
  Database,
  MessageSquareText,
  Braces,
  AudioLines,
  Webhook,
  Infinity as InfinityIcon,
  LineChart,
  BarChart3,
  Languages,
  CircuitBoard,
  Eye,
  Layers,
  FunctionSquare,
} from "lucide-react";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiSolidity,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
  SiShadcnui,
  SiHtml5,
  SiFastapi,
  SiExpress,
  SiFlask,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiGithubactions,
  SiLinux,
  SiGnubash,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiTensorflow,
  SiOpencv,
  SiClaude,
  SiGooglegemini,
  SiMeta,
  SiRaspberrypi,
  SiEspressif,
  SiArduino,
  SiRiscv,
  SiLangchain,
} from "react-icons/si";
import { TbBrandOpenai } from "react-icons/tb";
import { FaAws } from "react-icons/fa6";
import { VscAzure } from "react-icons/vsc";

type SkillIcon = ComponentType<{ className?: string }>;

/**
 * Every skill maps to an icon. Real technologies use their brand logo (Simple
 * Icons / react-icons); concept skills with no brand logo (e.g. "RAG Pipelines",
 * "Multi-Agent Systems") get a relevant generic Lucide glyph so no tile is ever
 * left as plain text.
 */
export const skillIcons: Record<string, SkillIcon> = {
  // Languages
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "C++": SiCplusplus,
  Solidity: SiSolidity,
  // Frontend
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  "Framer Motion": SiFramer,
  "Shadcn UI": SiShadcnui,
  "HTML / CSS": SiHtml5,
  // Backend
  FastAPI: SiFastapi,
  "Express.js": SiExpress,
  Flask: SiFlask,
  "Node.js": SiNodedotjs,
  // Databases
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  Redis: SiRedis,
  // DevOps & Cloud
  Docker: SiDocker,
  "GitHub Actions": SiGithubactions,
  Azure: VscAzure,
  AWS: FaAws,
  Linux: SiLinux,
  Bash: SiGnubash,
  // ML & Data
  pandas: SiPandas,
  NumPy: SiNumpy,
  "scikit-learn": SiScikitlearn,
  TensorFlow: SiTensorflow,
  OpenCV: SiOpencv,
  // AI / LLM
  LangGraph: SiLangchain,
  LangChain: SiLangchain,
  OpenAI: TbBrandOpenai,
  Claude: SiClaude,
  Gemini: SiGooglegemini,
  "Groq · LLaMA": SiMeta,
  // Embedded & Hardware
  "Raspberry Pi": SiRaspberrypi,
  ESP32: SiEspressif,
  Arduino: SiArduino,
  "RISC-V": SiRiscv,

  // ── Concept skills (no brand logo) → relevant generic Lucide glyphs ──
  LlamaIndex: Layers,
  DSPy: Braces,
  "RAG Pipelines": Workflow,
  "Multi-Agent Systems": Network,
  "Prompt Engineering": MessageSquareText,
  "Function Calling": FunctionSquare,
  Whisper: AudioLines,
  "Vector Databases": Database,
  "Vector Stores": Database,
  SQL: Database,
  Verilog: CircuitBoard,
  "REST APIs": Webhook,
  "CI/CD": InfinityIcon,
  LightGBM: LineChart,
  XGBoost: BarChart3,
  NLP: Languages,
  FPGA: CircuitBoard,
  "Computer Vision": Eye,
};
