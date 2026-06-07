export const identity = {
  name: "Swapnil Bhattacharya",
  initials: "SB",
  role: "AI/ML Engineer — GenAI & LLM Systems, Agentic AI",
  location: "Hyderabad, India",
  availability:
    "Open to AI/ML & GenAI roles in India and Dubai (UAE) — immediately available",
  email: "swapnil.bhatt17@outlook.com",
  linkedin: "https://linkedin.com/in/swapnilaiengineer",
  github: "https://github.com/NorthCommits",
  phone: "+91 89670 91707",
  showPhone: false,
};

export const positioning = {
  hero: "Entrepreneurial AI/ML engineer with 3+ years architecting production-grade Generative AI and LLM systems across healthcare, media, and education.",
  heroSub:
    "Specialising in agentic frameworks, RAG systems, and fine-tuning — with a £1M exit under my belt.",
  about: `I build production-grade AI systems that ship — not prototypes that sit in notebooks. Over the past three years I've architected agentic RAG pipelines, fine-tuned language models, and led AI infrastructure projects across healthcare, media, and education.

Before that, I co-founded TaleTech, an AI animation startup, and grew it to a £1M exit in 13 months. That founder experience shapes how I think about AI engineering: outcomes over elegance, reliability over novelty.

I hold an MSc in Data Science from the University of Birmingham, where my dissertation on detecting autism–ADHD correlation using neuroimaging data was awarded Outstanding. Today I'm an AI/GenAI engineer at Indegene, building agentic systems in production. When I'm not building, I'm researching.`,
};

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  current: boolean;
  bullets: string[];
}

export const experience: Experience[] = [
  {
    company: "Indegene",
    role: "Software Engineer, AI/GenAI",
    location: "Hyderabad, IN",
    period: "May 2025 – Present",
    current: true,
    bullets: [
      "Built an Agentic RAG system with Neo4j knowledge graphs (LangChain + LlamaIndex): 92% answer accuracy and 60% hallucination reduction via multi-hop reasoning across 10,000+ clinical documents.",
      "Architected production Vision-LMM APIs for medical image classification (95% accuracy) with MongoDB Atlas Vector Search: 3× faster retrieval, 40% less document review time.",
      "Built an Agent-to-Agent (A2A) Protocol framework with LangGraph + Azure OpenAI: automated 88% of pharmaceutical content processing, 60% fewer API failures.",
      "Developed a PPTX translation pipeline (extract → DeepL → reassemble with human-in-the-loop): cut manual translation from 5 days to 10 minutes/doc.",
      "Built an AutoGen GroupChat multi-agent system with Redis caching for long-running pharmaceutical metadata collection, solving context-window limits in production.",
      "Architected a ReAct agent RAG pipeline with history-aware query expansion, a self-healing validation loop, and result reranking.",
      "Pioneered a vectorless RAG implementation using PageIndex (JSON → PDF → tree-structured ingestion), removing the need for a vector DB.",
    ],
  },
  {
    company: "Amaloko AI",
    role: "AI Engineer (Contract)",
    location: "Remote, IN",
    period: "Mar 2025",
    current: false,
    bullets: [
      "Engineered ComfyUI + Stable Diffusion + custom LoRA workflows for Hollywood-style character consistency across 100+ frames: +70% output quality, −50% iteration time.",
      "Built multi-pose image-to-animation pipelines with Wav2Lip lip-sync: 90% speech-audio alignment, +60% engagement.",
      "Accelerated rendering 60% via teacache and Wan2.1 optimisations.",
    ],
  },
  {
    company: "Spartx.ai",
    role: "AI Research Analyst",
    location: "Remote, IN",
    period: "Jan 2025 – Mar 2025",
    current: false,
    bullets: [
      "Built a Multi-RAG agentic framework for automated book summarisation: 8 hours → 45 minutes per book, +30% content relevance.",
      "Built an end-to-end content pipeline with Edge TTS voice cloning, Stable Diffusion avatars, and lip-sync at 90% synchronisation accuracy.",
    ],
  },
  {
    company: "TaleTech",
    role: "Co-Founder",
    location: "Chennai, IN",
    period: "May 2023 – Jul 2024",
    current: false,
    bullets: [
      "Architected an end-to-end animation pipeline (ComfyUI, Stable Diffusion, Blender rigging, custom lip-sync): 28 minutes of professional animated content at zero marginal cost.",
      "Secured £350,000 seed and negotiated a £1,000,000 exit within 13 months (2.86× ROI for stakeholders).",
    ],
  },
  {
    company: "MediTask",
    role: "Software Engineer",
    location: "Birmingham, UK",
    period: "Feb 2024 – Jul 2024",
    current: false,
    bullets: [
      "Built a responsive booking system (React + GetX): −35% re-render cycles, +40% page load, 5,000+ monthly active users.",
      "Led a refactor removing 2,000+ lines of redundant code; −30% feature delivery time.",
    ],
  },
];

export interface Project {
  title: string;
  description: string;
  tags: string[];
  links: { label: string; href: string }[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    title: "routeforge",
    description:
      "Intelligent LLM routing library that dispatches each prompt to the optimal model via a 4-layer pipeline (task classifier, complexity gate, meta-router, fallback) with full per-call observability and round-robin key load balancing.",
    tags: ["Python", "LLM Routing", "PyPI", "Observability"],
    links: [
      { label: "PyPI", href: "https://pypi.org/project/routeforge/" },
    ],
    featured: true,
  },
  {
    title: "promptlock",
    description:
      "Prompt versioning, output validation, and run logging for LLM pipelines — PromptRegistry, OutputContract, and RunLogger in a clean package.",
    tags: ["Python", "Prompt Engineering", "PyPI", "LLMOps"],
    links: [
      { label: "PyPI", href: "https://pypi.org/project/promptlock/" },
    ],
    featured: true,
  },
  {
    title: "agentinit-cli",
    description:
      "CLI that scaffolds production-ready LLM agent projects across 6 frameworks and 6 providers in one command, with 12 pytest cases.",
    tags: ["Python", "CLI", "PyPI", "Scaffolding"],
    links: [
      { label: "PyPI", href: "https://pypi.org/project/agentinit-cli/" },
    ],
    featured: true,
  },
  {
    title: "GitaGPT",
    description:
      "Fine-tuned Qwen2.5-3B with LoRA (rank-16, 4-bit) on Apple Silicon via MLX: 76% training-loss reduction training only 0.027% of parameters; 4GB footprint, <2s inference.",
    tags: ["LoRA", "MLX", "Fine-tuning", "Apple Silicon"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/NorthCommits/GitaGPT",
      },
    ],
    featured: true,
  },
  {
    title: "Multi-Agent Research System",
    description:
      "4-agent collaborative web-research system (AutoGen, GPT-4, Tavily) with fact-checking and custom termination logic (−60% API cost), deployed on Streamlit.",
    tags: ["AutoGen", "Multi-Agent", "Streamlit", "GPT-4"],
    links: [
      {
        label: "Demo",
        href: "https://multi-agent-research-system-v1.streamlit.app/",
      },
    ],
    featured: false,
  },
  {
    title: "gametheory-cli",
    description:
      "Persona-driven LLM agents (cooperative, greedy, deceptive, tit-for-tat) competing in Prisoner's Dilemma and Ultimatum games with a round-robin tournament.",
    tags: ["Python", "Game Theory", "LLM Agents", "CLI"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/NorthCommits/gametheory-cli",
      },
    ],
    featured: false,
  },
  {
    title: "DataForge",
    description:
      "Production dataset-curation pipeline with async clients, a $10/day cost cap, fuzzy deduplication, and GPT-4 quality scoring.",
    tags: ["Python", "Data Curation", "GPT-4", "Async"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/NorthCommits/DataForge",
      },
    ],
    featured: false,
  },
];

export interface Research {
  title: string;
  description: string;
  confidential: boolean;
  link?: string;
}

export const research: Research[] = [
  {
    title: "RLHF Reward Model",
    description:
      "Fine-tuned DistilBERT on Anthropic's hh-rlhf dataset with pairwise ranking loss to produce a scalar reward signal for PPO alignment.",
    confidential: false,
  },
  {
    title: "Context-Aware Multi-Agent Research System",
    description:
      "Planner/Search/Synthesizer/Critique pipeline with five-level token monitoring and a context compaction engine (compresses history at 88% capacity into a 250–350 token goal-preserving summary); critique-revision loop scoring on five dimensions up to 10 rounds.",
    confidential: true,
  },
  {
    title: "Recursive Language Model POC (rlm-poc)",
    description:
      "RLM vs single-shot baseline for long-context QA; root model runs a REPL (PEEK, GREP, CHUNK_QUERY, FINAL) for human-style selective reading; validated on needle, counting, and degradation modes.",
    confidential: true,
  },
  {
    title: "Wikipedia NLP Research",
    description:
      "Automated 'See Also' generation using NLP semantic vectors and article similarity (with Mohammad Hijjawi, Wikimedia).",
    confidential: false,
  },
];

export const skills = {
  Languages: ["Python", "SQL", "Bash/Shell"],
  "GenAI & LLMs": [
    "Azure OpenAI",
    "Ollama",
    "vLLM",
    "RAG",
    "LangChain",
    "LlamaIndex",
    "LangGraph",
    "Fine-tuning (LoRA, QLoRA)",
    "GRPO",
    "RLHF",
  ],
  "Agentic AI": [
    "AutoGen",
    "CrewAI",
    "LangGraph",
    "Google ADK",
    "OpenAI Agents SDK",
    "A2A Protocol",
    "Smolagents",
  ],
  "ML Frameworks": [
    "PyTorch",
    "TensorFlow",
    "Scikit-learn",
    "Hugging Face Transformers",
    "MLX (Apple Silicon)",
  ],
  "Cloud & MLOps": [
    "Microsoft Azure",
    "AWS",
    "Docker",
    "Kubernetes",
    "GitHub Actions",
    "MLflow",
    "W&B",
    "Azure ML Studio",
  ],
  "Vector & Graph DBs": [
    "MongoDB Atlas",
    "Neo4j",
    "Pinecone",
    "Weaviate",
    "ChromaDB",
    "FAISS",
  ],
  "APIs & Backend": [
    "FastAPI",
    "Gradio",
    "Streamlit",
    "Postman",
    "REST APIs",
    "PageIndex",
  ],
  "AI Dev Tools": ["Cursor", "Claude Code", "GitHub Copilot", "Stitch"],
  "Computer Vision": [
    "Multimodal AI",
    "Medical Image Classification",
    "Stable Diffusion",
    "ComfyUI",
    "Custom LoRAs",
  ],
};

export const education = [
  {
    institution: "University of Birmingham",
    degree: "MSc Data Science",
    period: "Sep 2023 – Sep 2024",
    detail:
      'Dissertation: "Detecting Correlation between Autism and Hyperactivity using Neuroimaging Data" — awarded Outstanding. Supervised by Prof. Eike Ritter; research collaboration with the Centre for Human Brain Health, supervised by Dr. Qamar Natsheh.',
  },
  {
    institution: "SRM Institute of Science & Technology",
    degree: "B.Tech Computer Science Engineering",
    period: "May 2019 – May 2023",
    detail: "CGPA 8.0/10. Led bi-annual Cyber Security workshops.",
  },
];

export const publications = [
  {
    authors: "Bhattacharya, S. et al.",
    year: "2023",
    title:
      "Deploying third-party open-source tools on the cloud for record maintenance.",
    venue: "IJACSCC, 11(1)",
    link: undefined,
  },
  {
    authors: "Natsheh, Q., Mesquita, R. C., & Bhattacharya, S.",
    year: "2025",
    title: "Neurodivergence in Higher Education.",
    venue: "Education in Practice",
    link: undefined,
    note: "First published Oct 2025",
  },
];

export const certifications = [
  {
    title: "IBM RAG and Agentic AI Professional Certificate",
    issuer: "Coursera",
    link: undefined,
  },
  {
    title: "Long-Term Agentic Memory with LangGraph",
    issuer: "DeepLearning.AI",
    link: undefined,
  },
];

// ---------------------------------------------------------------------------
// PRISM — Flagship case study
// ---------------------------------------------------------------------------
export const prism = {
  name: "Prism",
  tagline: "The right model. Every time.",
  oneLiner:
    "An intelligent AI copilot that routes every message to the best specialist model automatically — and gets smarter the more you use it.",
  role: "Designed, built, and deployed solo.",

  problem:
    "Not all AI tasks are equal — a coding question needs a different model than a creative or research prompt. Switching between tools loses context and adds friction.",

  approach:
    "An intent-aware router analyses each message in milliseconds and dispatches it to the right model automatically with zero configuration, productizing the routing ideas from the open-source routeforge library. The result is wrapped in a full copilot with persistent cross-session memory, live tools, and a project workspace.",

  capabilities: [
    {
      group: "Routing & Intelligence",
      items: [
        "Smart model routing — automatic, per-message, zero config",
        "Multi-step agent mode — plans, executes, and delivers",
        "Feedback-based preference learning — adapts to your style",
      ],
    },
    {
      group: "Tools",
      items: [
        "Live web search with source citations (Tavily)",
        "Code-execution sandbox — Python, JS/TS, Bash; real output + charts",
        "Image vision — upload & analyse (GPT-4 Vision)",
        "Voice input / output (Whisper)",
      ],
    },
    {
      group: "Memory & Projects",
      items: [
        "Persistent cross-session memory (pgvector) — learns preferences & expertise",
        "Projects / workspaces — upload PDFs, DOCX, CSV, code; per-project instructions",
        "Slash-command templates — /code-review, /explain, /write-tests, /summarize…",
        "Conversation search across all chats",
        "PWA — installable on phone/desktop, offline-capable",
      ],
    },
  ],

  techStack: [
    "Next.js",
    "FastAPI",
    "Supabase",
    "pgvector",
    "Docker",
    "Vercel",
    "OpenAI",
    "OpenRouter",
    "Whisper",
    "HuggingFace",
    "Tailwind",
    "Plotly",
  ],

  links: {
    landing: "https://prism-frontend-three.vercel.app/landing",
    demo: "https://prism-frontend-three.vercel.app/demo",
    github: null as string | null, // Add repo URL when available
  },

  notable: "Open source · free to use",
  demoNote: "Real product · no signup · 3 free messages",
  coldStartNote:
    "The demo backend may take 30–60 s to wake from idle on first load.",
};

export const chatStarterChips = [
  "What's the most impressive thing he's shipped?",
  "Does he have production RAG experience?",
  "Tell me about the TaleTech exit.",
  "What's his open-source work?",
  "What roles is he looking for?",
  "Walk me through his LLM fine-tuning work.",
];

export interface Recommendation {
  quote: string;
  name: string;
  title: string;
  relation: string;
  source: "linkedin" | "letter";
  link?: string;
  featured?: boolean;
}

export const recommendations: Recommendation[] = [
  {
    quote:
      "A very bright AI/ML engineer with an entrepreneurial, problem-solving mindset. His learning agility makes him stand out in the crowd — a quick learner who executes with excellence and articulates his thought leadership well.",
    name: "Dr Sangramsinh Pawar",
    title: "Founder & CEO, Mindwrks Global Technologies",
    relation: "Mentor · Feb 2025",
    source: "linkedin",
    link: "https://linkedin.com/in/swapnilaiengineer",
    featured: true,
  },
  {
    quote:
      "Very proficient in coding — he completes even complicated tasks in a short period. His calm personality is perfectly suited to teamwork. Strongly recommend.",
    name: "Mohammad Hijjawi",
    title: "AI Engineer & Researcher · Wikimedian",
    relation: "Collaborator · Jun 2024",
    source: "linkedin",
    link: "https://linkedin.com/in/swapnilaiengineer",
  },
  {
    quote:
      "He completed his degree within the stipulated time and with flying colors. Wishing him every success in his future endeavors.",
    name: "Annapurani K",
    title: "Professor, SRM Institute of Science & Technology",
    relation: "Professor · Apr 2024",
    source: "linkedin",
    link: "https://linkedin.com/in/swapnilaiengineer",
  },
  {
    quote:
      "Strong proficiency in developing and optimizing ComfyUI workflows — streamlining processes and enhancing efficiency. His ability to interpret user requirements and implement practical solutions made him a valuable contributor to our team.",
    name: "Martin Lippert",
    title: "CTO, Amaloko AI",
    relation: "Reference letter · Mar 2025",
    source: "letter",
  },
  {
    quote:
      "Hardworking and innovative, he attained high grades in both his MSc thesis and the group-project module. One of the bright data scientists in this field — sharp, fast, and full of ideas. His qualifications and research experience make him an excellent candidate.",
    name: "Dr. Qamar Natsheh",
    title: "School of Computer Science, University of Birmingham",
    relation: "MSc Supervisor · Sep 2024",
    source: "letter",
  },
];

export const chatFallbackAnswers: Record<string, string> = {
  "What's the most impressive thing he's shipped?":
    "The Agentic RAG system at Indegene stands out — it achieved 92% answer accuracy and a 60% reduction in hallucinations by combining Neo4j knowledge graphs with LangChain + LlamaIndex for multi-hop reasoning across 10,000+ clinical documents. The vectorless RAG implementation (PageIndex) is also technically interesting: it removes the need for a vector database entirely by ingesting JSON into a tree-structured PDF index.",
  "Does he have production RAG experience?":
    "Yes — multiple production RAG systems. At Indegene he built an Agentic RAG pipeline with Neo4j knowledge graphs (92% accuracy, 60% hallucination reduction), a Vision-LMM API with MongoDB Atlas Vector Search (3× faster retrieval), and a ReAct agent pipeline with history-aware query expansion and self-healing validation. He also pioneered a 'vectorless' RAG approach using PageIndex.",
  "Tell me about the TaleTech exit.":
    "Swapnil co-founded TaleTech, an AI animation startup, in May 2023 in Chennai. He architected an end-to-end animation pipeline using ComfyUI, Stable Diffusion, Blender rigging, and custom lip-sync that could produce 28 minutes of professional animated content at near-zero marginal cost. The company secured £350,000 in seed funding and was sold within 13 months for £1,000,000 — a 2.86× return for stakeholders.",
  "What's his open-source work?":
    "He's published three Python packages on PyPI: **routeforge** (intelligent LLM routing with a 4-layer pipeline), **promptlock** (prompt versioning and output validation for LLM pipelines), and **agentinit-cli** (a CLI that scaffolds production agent projects across 6 frameworks in one command). On GitHub, notable projects include GitaGPT (LoRA fine-tuning on Apple Silicon via MLX) and a Game Theory CLI with LLM agent personas.",
  "What roles is he looking for?":
    "Swapnil is actively looking for AI/ML and GenAI engineering roles in India and Dubai (UAE), and is immediately available. He specialises in agentic AI systems, RAG pipelines, LLM fine-tuning, and production AI infrastructure — ideally at a company doing serious applied AI work. Reach him at swapnil.bhatt17@outlook.com.",
  "Walk me through his LLM fine-tuning work.":
    "He fine-tuned Qwen2.5-3B with LoRA (rank-16, 4-bit quantisation) on Apple Silicon via MLX for the GitaGPT project — achieving a 76% training-loss reduction while training only 0.027% of the model's parameters. The result: a 4GB model with sub-2s inference. He also fine-tuned DistilBERT on Anthropic's hh-rlhf dataset with pairwise ranking loss to build an RLHF reward model, and has hands-on experience with QLoRA and GRPO.",
};
