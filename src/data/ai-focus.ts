import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Search,
  Wrench,
  Brain,
  Network,
  Sparkles,
  ClipboardCheck,
  Activity,
  FunctionSquare,
  GitBranch,
  Radio,
} from "lucide-react";

export interface FocusArea {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
}

export const aiFocusAreas: FocusArea[] = [
  {
    title: "LLM Agents",
    description: "Autonomous agents that plan, act, and adapt using tools and memory.",
    icon: Bot,
    accent: "from-teal to-coral",
  },
  {
    title: "Retrieval-Augmented Generation",
    description: "Grounding LLMs in real data with embeddings, retrieval, and re-ranking.",
    icon: Search,
    accent: "from-teal-deep to-teal",
  },
  {
    title: "Tool Calling",
    description: "Giving models hands: structured, validated function execution.",
    icon: Wrench,
    accent: "from-coral to-teal",
  },
  {
    title: "Memory Systems",
    description: "Episodic, semantic, and working memory for long-lived agents.",
    icon: Brain,
    accent: "from-teal to-teal-deep",
  },
  {
    title: "Multi-Agent Systems",
    description: "Specialized agents that collaborate, delegate, and hand off work.",
    icon: Network,
    accent: "from-teal-deep to-coral",
  },
  {
    title: "Prompt Engineering",
    description: "Structured prompting for reliable, consistent, controllable output.",
    icon: Sparkles,
    accent: "from-coral to-teal-deep",
  },
  {
    title: "Evaluation",
    description: "LLM-as-judge, golden sets, and regression tracking for quality.",
    icon: ClipboardCheck,
    accent: "from-teal to-coral",
  },
  {
    title: "Observability",
    description: "Tracing, cost, and latency insight across every agent run.",
    icon: Activity,
    accent: "from-teal-deep to-teal",
  },
  {
    title: "Function Calling",
    description: "Schema-driven, parallel tool invocation with guardrails.",
    icon: FunctionSquare,
    accent: "from-coral to-teal",
  },
  {
    title: "Reasoning",
    description: "Planning, reflection, and chain-of-thought for harder problems.",
    icon: GitBranch,
    accent: "from-teal to-teal-deep",
  },
  {
    title: "Streaming",
    description: "Token-level streaming for responsive, real-time experiences.",
    icon: Radio,
    accent: "from-teal-deep to-coral",
  },
];
