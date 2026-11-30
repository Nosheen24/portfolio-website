import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Search,
  Network,
  Boxes,
  Eye,
  LineChart,
  Cpu,
  Blocks,
} from "lucide-react";

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  number: string;
}

/** "What I do" Clyde-style services grid, mapped to AI-engineering work. */
export const services: Service[] = [
  {
    number: "01",
    title: "LLM Agents",
    description:
      "Autonomous agents that plan, call tools, and reason, built with LangGraph, LangChain, and CrewAI.",
    icon: Bot,
  },
  {
    number: "02",
    title: "RAG Systems",
    description:
      "Retrieval-augmented pipelines that ground models in your data with embeddings, vector search, and re-ranking.",
    icon: Search,
  },
  {
    number: "03",
    title: "Multi-Agent Systems",
    description:
      "Teams of specialized agents that research, write, and review together, with clean hand-offs.",
    icon: Network,
  },
  {
    number: "04",
    title: "Full-Stack Web",
    description:
      "End-to-end products with React, Next.js, Express, and MongoDB, from API to polished interface.",
    icon: Blocks,
  },
  {
    number: "05",
    title: "Computer Vision",
    description:
      "Real-time vision on the edge: lane detection, face recognition, and image analysis with OpenCV.",
    icon: Eye,
  },
  {
    number: "06",
    title: "ML & Data Science",
    description:
      "Predictive models with LightGBM, XGBoost, and scikit-learn, from feature engineering to evaluation.",
    icon: LineChart,
  },
  {
    number: "07",
    title: "APIs & Backends",
    description:
      "Fast, well-structured services with FastAPI, Flask, and Node, plus Docker and CI/CD to ship them.",
    icon: Boxes,
  },
  {
    number: "08",
    title: "Embedded & Hardware",
    description:
      "Bringing intelligence to devices with Raspberry Pi, ESP32, FPGA, and Verilog processor design.",
    icon: Cpu,
  },
];
