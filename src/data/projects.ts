export interface Project {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  description: string;
  highlights?: string[];
  builtWith: string;
  tags: string[];
  image: string;
  width?: number;
  height?: number;
  liveUrl?: string;
  githubUrl?: string;
  published?: string;
  status?: "Live" | "Not Live";
}

// ── Featured projects (displayed in the Projects section) ───────────
export const projects: Project[] = [
  {
    id: "recruitment-ai-agent",
    title: "AI Recruitment Agent",
    subtitle: "Resume Screening and ATS Scoring",
    role: "AI Engineer and Full Stack Developer",
    description:
      "A live full-stack AI platform that turns unstructured resume PDFs into structured, scored output: an ATS score, improvement suggestions, and a bulk screening mode for HR teams. The hardest part was making the AI output reliable enough to depend on, which I solved with strict output validation so downstream features could trust the result.",
    builtWith: "FastAPI, React, Supabase, with OpenAI and Claude integration",
    tags: ["Prompt Engineering", "AI Chatbot", "React", "FastAPI", "Python"],
    image: "/recruitment_ai_agent.jpg",
    width: 1920,
    height: 876,
    liveUrl: "https://recruitment-ai-agent-2wo5.onrender.com",
    githubUrl: undefined,
    published: "Aug 20, 2026",
    status: "Live",
  },
  {
    id: "homeassist",
    title: "HomeAssist",
    subtitle: "Full Stack Services Marketplace",
    role: "Full Stack Developer",
    description:
      "A complete services marketplace with role-based access for customers, providers and admins, a full booking flow, and AI-powered request classification.",
    builtWith: "React, Node.js, Express, Prisma",
    tags: ["React", "Node.js", "API Integration", "PostgreSQL", "Web Development"],
    image: "/homeassist.jpg",
    width: 1600,
    height: 744,
    liveUrl: "https://homeassist-niew.onrender.com/",
    githubUrl: undefined,
    published: undefined,
    status: "Live",
  },
  {
    id: "lucid",
    title: "Lucid",
    subtitle: "AI-Powered Natural Language Business Intelligence Platform",
    role: "AI Engineer and Full-Stack Developer",
    description:
      "A BI platform that lets business teams query real databases in plain English.",
    highlights: [
      "Semantic layer for metrics, dimensions and approved join paths",
      "Schema-aware LLM-to-SQL generation with SQLGlot AST validation for SQL injection protection, and read-only database access",
      "Query cost previews, streamed results and interactive charts",
      "Saved dashboards and scheduled email digests",
    ],
    builtWith: "Next.js, TypeScript, FastAPI, PostgreSQL, ClickHouse, Redis, Docker",
    tags: ["Next.js", "React", "Redis", "SQL", "LLM API Integration"],
    image: "/lucid.jpg",
    width: 1280,
    height: 591,
    liveUrl: undefined,
    githubUrl: undefined,
    published: undefined,
    status: undefined,
  },
  {
    id: "tradehub",
    title: "TradeHub",
    subtitle: "Multi-Vendor Equipment Marketplace",
    role: "Full-Stack Developer",
    description:
      "A full-stack multi-vendor equipment marketplace where customers can browse products and categories, manage wishlists and carts, and place orders.",
    highlights: [
      "Separate dashboards for customers, vendors and admins",
      "Product management, authentication and vendor profiles",
      "Demo checkout flow supporting multiple payment options",
    ],
    builtWith: "React, TypeScript, Node.js, Express.js, Prisma, SQLite",
    tags: ["React", "TypeScript", "Node.js", "ExpressJS", "SQL"],
    image: "/tradehub.jpg",
    width: 1895,
    height: 877,
    liveUrl: undefined,
    githubUrl: undefined,
    published: "Nov 10, 2026",
    status: undefined,
  },
];

// ── Projects kept for later (not rendered) ──────────────────────────
export const moreProjects: Project[] = [
  {
    id: "ai-doctor-vision-voice",
    title: "AI Doctor App: Vision & Voice",
    subtitle: "Multimodal AI diagnostic assistant",
    role: "AI Engineer",
    description:
      "A multimodal medical assistant that understands patient voice, analyzes medical images, and delivers spoken diagnoses using Vision + LLM + Speech AI.",
    builtWith: "Python, Groq, LLaMA Vision, Whisper, TTS, Gradio, OpenCV",
    tags: ["Python", "Groq", "LLaMA Vision", "Whisper", "TTS", "OpenCV"],
    image: "/ai-doctor-vision-voice.jpg",
    liveUrl: undefined,
    githubUrl: undefined,
    published: undefined,
    status: undefined,
  },
  {
    id: "multi-agent-newsletter",
    title: "Multi-Agent Newsletter",
    subtitle: "Autonomous agents that research, write and proofread",
    role: "AI Engineer",
    description:
      "An intelligent multi-agent system that automatically researches, writes, and proofreads technology newsletters using CrewAI and Groq's LLaMA model.",
    builtWith: "Python, CrewAI, Groq, LLaMA, RAG, Multi-Agent Orchestration",
    tags: ["Python", "CrewAI", "Groq", "LLaMA", "RAG", "Multi-Agent Orchestration"],
    image: "/multi-agent-newsletter.jpg",
    liveUrl: undefined,
    githubUrl: undefined,
    published: undefined,
    status: undefined,
  },
  {
    id: "ai-chatbot-rag",
    title: "AI Chatbot using RAG",
    subtitle: "Grounded answers from your own data",
    role: "AI Engineer",
    description:
      "A Retrieval-Augmented Generation chatbot built with LangChain that loads custom data, like PDFs, to answer questions grounded in your documents.",
    builtWith: "Python, LangChain, RAG, Vector Database, Embeddings, LLM",
    tags: ["Python", "LangChain", "RAG", "Vector Database", "Embeddings", "LLM"],
    image: "/ai-chatbot-rag.jpg",
    liveUrl: undefined,
    githubUrl: undefined,
    published: undefined,
    status: undefined,
  },
  {
    id: "text-to-sql-llm",
    title: "Text-to-SQL LLM App",
    subtitle: "Natural language, straight to SQL",
    role: "AI Engineer",
    description:
      "A secure natural-language database interface that converts user queries into SQL using LangChain and LLMs, with validation and injection prevention.",
    builtWith: "Python, LangChain, SQL, RAG, LLM, Streamlit",
    tags: ["Python", "LangChain", "SQL", "RAG", "LLM", "Streamlit"],
    image: "/text-to-sql-llm.jpg",
    liveUrl: undefined,
    githubUrl: undefined,
    published: undefined,
    status: undefined,
  },
  {
    id: "riscv-processor",
    title: "Superscalar RISC-V Processor",
    subtitle: "Dual-issue pipeline in Verilog",
    role: "Systems Engineer",
    description:
      "A Verilog implementation of a superscalar pipelined RISC-V processor with dual-issue, hazard detection, forwarding, and branch prediction.",
    builtWith: "Verilog, FPGA, Computer Architecture, RISC-V, Digital Design",
    tags: ["Verilog", "FPGA", "Computer Architecture", "RISC-V", "Digital Design"],
    image: "/riscv-processor.jpg",
    liveUrl: undefined,
    githubUrl: undefined,
    published: undefined,
    status: undefined,
  },
];
