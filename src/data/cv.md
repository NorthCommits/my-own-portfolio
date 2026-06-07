# Swapnil Bhattacharya
AI/ML Engineer · GenAI & LLM Systems · Agentic AI

Hyderabad, IN · Open to AI/ML & GenAI roles in India and Dubai (UAE) · Immediately available
swapnil.bhatt17@outlook.com · linkedin.com/in/swapnilaiengineer · github.com/NorthCommits

## Professional Summary

Entrepreneurial AI/ML Engineer with 3+ years of experience architecting production-grade Generative AI and LLM solutions across healthcare, media, and education sectors. Known for strong learning agility and the ability to rapidly adopt emerging technologies and translate them into scalable production systems. Specialises in agentic frameworks, RAG systems, and fine-tuning (LoRA/QLoRA), with a proven track record of deploying AI pipelines on Azure. Combines deep technical execution with a problem-solving mindset and clear thought leadership, having co-founded and exited TaleTech (£1M) within 13 months. MSc Data Science from the University of Birmingham, dissertation awarded Outstanding.

## Technical Skills

- **Languages:** Python, SQL, Bash/Shell Scripting
- **GenAI & LLMs:** Azure OpenAI, Ollama, vLLM, RAG, LangChain, LlamaIndex, LangGraph, Fine-tuning (LoRA, QLoRA), GRPO, RLHF
- **Agentic AI:** AutoGen, CrewAI, LangGraph, Google ADK, OpenAI Agents SDK, A2A Protocol, Smolagents
- **ML Frameworks:** PyTorch, TensorFlow, Scikit-learn, Hugging Face Transformers, MLX (Apple Silicon)
- **Cloud & MLOps:** Microsoft Azure, AWS, Docker, Kubernetes, GitHub Actions, MLflow, W&B, Azure ML Studio
- **Vector & Graph DBs:** MongoDB Atlas, Neo4j, Pinecone, Weaviate, ChromaDB, FAISS
- **APIs & Backend:** FastAPI, Gradio, Streamlit, Postman, REST APIs, PageIndex
- **AI Dev Tools:** Cursor, Claude Code, GitHub Copilot, Stitch
- **Computer Vision:** Multimodal AI, Medical Image Classification, Stable Diffusion, ComfyUI, Custom LoRAs

## Professional Experience

### Indegene | Software Engineer, AI/GenAI
Hyderabad, IN · May 2025 – Present *(current role)*

- Engineered Agentic RAG system with Neo4j Knowledge Graphs (LangChain + LlamaIndex), achieving 92% answer accuracy and 60% hallucination reduction via multi-hop reasoning across 10,000+ clinical documents.
- Architected production-grade Vision-LMM APIs for medical image classification (95% accuracy), integrated with MongoDB Atlas Vector Search, improving retrieval speed 3× and cutting document review time by 40%.
- Built Agent-to-Agent (A2A) Protocol framework using LangGraph and Azure OpenAI, automating 88% of pharmaceutical content processing and reducing API failure rates by 60%.
- Developed PPTX translation pipeline (extract → DeepL → reassemble with Human-in-the-Loop), reducing manual translation effort from 5 days to 10 minutes per document.
- Built AutoGen GroupChat multi-agent system with Redis caching for long-running pharmaceutical metadata collection, solving context window limitations in production.
- Implemented image translation system for PNG files with alpha-channel (transparency) support using OpenAI Image models.
- Architected a ReAct agent-based RAG pipeline with query expansion (history-aware, preventing duplicate query regeneration), automated data validation with self-healing loop, and result reranking before final output delivery.
- Pioneered vectorless RAG implementation for PeakD deliverables using PageIndex: converted JSON data to PDF via fpdf, then ingested documents in a tree structure, eliminating the need for a traditional vector database entirely.

### Amaloko AI | AI Engineer (Contract)
Remote, IN · Mar 2025

- Engineered ComfyUI workflows with Stable Diffusion and custom LoRAs for Hollywood-style character consistency across 100+ frames, improving creative output quality by 70% and reducing iteration time by 50%.
- Developed multi-pose image-to-animation pipelines with Wav2Lip lip-sync, achieving 90% speech-audio alignment and increasing user engagement by 60%.
- Accelerated rendering by 60% via teacache and Wan2.1 visual effects optimisations.

### Spartx.ai | AI Research Analyst
Remote, IN · Jan 2025 – Mar 2025

- Built Multi-RAG-Agentic AI framework for automated book summarisation, cutting manual time from 8 hours to 45 minutes per book and improving content relevance by 30%.
- Developed end-to-end content generation pipeline with Edge TTS voice cloning, Stable Diffusion avatar generation, and lip-sync achieving 90% speech synchronisation accuracy.

### TaleTech | Co-Founder
Chennai, IN · May 2023 – Jul 2024

- Architected end-to-end animation pipeline (ComfyUI, Stable Diffusion, Blender rigging, custom lip-sync), generating 28 minutes of professional-grade animated content at zero marginal cost.
- Secured £350,000 seed investment and negotiated a £1,000,000 company exit within 13 months, delivering 2.86× ROI for stakeholders.

### MediTask | Software Engineer
Birmingham, UK · Feb 2024 – Jul 2024

- Built responsive booking system with React & GetX, reducing re-render cycles by 35% and improving page load by 40% for 5,000+ monthly active users.
- Led codebase refactoring that eliminated 2,000+ lines of redundant code and cut new-feature development time by 30%.

## LLM Fine-Tuning & Research

### GitaGPT: Domain Adaptation via LoRA
GitHub: https://github.com/NorthCommits/GitaGPT
Tech: Qwen2.5-3B, MLX, LoRA (rank-16), Hugging Face Transformers, 4-bit Quantisation, PyTorch

- Fine-tuned Qwen2.5-3B on 1,400 conversational pairs derived from 700 Bhagavad Gita verses using LoRA rank-16, achieving 76% training loss reduction (3.07 to 0.72) while training only 0.027% of parameters.
- Deployed on Apple Silicon via MLX with 4-bit quantisation: 4GB memory footprint and under 2 seconds inference time.
- Built multilingual data augmentation pipeline converting Sanskrit verses into conversational format, generating 2× training examples per verse.

### RLHF Reward Model
Tech: DistilBERT, Anthropic hh-rlhf Dataset, PyTorch, Hugging Face Transformers

- Built an RLHF reward model fine-tuning DistilBERT on the Anthropic hh-rlhf dataset, implementing pairwise ranking loss to score LLM responses by human preference and produce a scalar reward signal usable in PPO-based alignment pipelines.

### Context-Aware Multi-Agent Research System (Internal R&D, Indegene)
Tech: Python, GPT-4o-mini, OpenAI API, Tavily Search, tiktoken, Multi-Agent Architecture
*(Source code confidential — internal Indegene R&D)*

- Designed a multi-agent pipeline (Planner, Search, Synthesizer, Critique) with a five-level token monitoring system and proactive context compaction engine that compresses history at 88% capacity into a 250–350 token goal-preserving summary.
- Implemented a critique-revision loop scoring reports on five dimensions (completeness, clarity, evidence, structure, depth), iterating up to 10 rounds until a 7/10 threshold is met.

### Recursive Language Model POC: rlm-poc (Internal R&D, Indegene)
Tech: Python 3.11, OpenAI API (gpt-4o-mini), Rich, pypdf, uv
*(Source code confidential — internal Indegene R&D)*

- Benchmarked a Recursive Language Model (RLM) against a naive single-shot baseline for long-context QA. The RLM root model operates a REPL with four commands: PEEK (character slice), GREP (regex search), CHUNK_QUERY (spawns a child LM over a document slice), and FINAL (submit answer).
- Validated across three modes: needle (secret fact retrieval in inflated documents), counting (entity occurrence across long docs), and degradation (context rot benchmarked at 1×, 3×, 6×, 10× document size).

## Open Source & Projects

### routeforge
PyPI: https://pypi.org/project/routeforge/
Tech: Python, PyPI, OpenAI, Anthropic, OpenRouter, HuggingFace, Ollama

- Published intelligent LLM routing library on PyPI that automatically dispatches each prompt to the optimal model via a 4-layer pipeline: task classifier (code, reasoning, creative, translation, summarisation, factual), complexity gate (0.0–1.0 score), meta-router (cheap LLM picks best model via structured JSON), and default fallback.
- Full observability built in: every route() call logs model, provider, routing layer, routing reason, task type, complexity score, token counts, latency, and estimated USD cost; round-robin load balancing across multiple API keys per model.

### promptlock
PyPI: https://pypi.org/project/promptlock/
Tech: Python, PyPI, SQLite, YAML, PyYAML, openpyxl

- Published Python library on PyPI for prompt versioning, output validation, and run logging in LLM pipelines. Core modules: PromptRegistry (YAML-backed versioned store), OutputContract (structural/regex/length validation), RunLogger (SQLite history with CSV/JSON/Excel export).

### agentinit-cli
PyPI: https://pypi.org/project/agentinit-cli/
Tech: Python, Click, Jinja2, LangGraph, CrewAI, AutoGen, Google ADK, OpenAI Agents, Smolagents

- Published open-source CLI on PyPI scaffolding production-ready LLM agent projects across 6 frameworks and 6 LLM providers in a single command, with 12 automated pytest cases covering all combinations.

### GitaGPT
GitHub: https://github.com/NorthCommits/GitaGPT

- Fine-tuned Qwen2.5-3B with LoRA (rank-16, 4-bit) on Apple Silicon via MLX: 76% training-loss reduction while training only 0.027% of parameters; 4GB footprint, under 2s inference.

### Multi-Agent Research System
Demo: https://multi-agent-research-system-v1.streamlit.app/
Tech: AutoGen, GPT-4, Tavily API, Streamlit

- 4-agent collaborative system (Coordinator, Research, Execution, Quality) for automated web research with fact-checking, deployed on Streamlit Cloud with real-time visualisation and custom termination logic reducing API costs by 60%.

### gametheory-cli
GitHub: https://github.com/NorthCommits/gametheory-cli
Tech: Python, OpenAI API, Click, Rich, python-dotenv

- CLI tool pitting persona-driven LLM agents (cooperative, greedy, deceptive, tit-for-tat) against each other in Prisoner's Dilemma and Ultimatum Game scenarios, with round-robin tournament mode across 10 matchups and JSON export.

### DataForge
GitHub: https://github.com/NorthCommits/DataForge
Tech: Python, GPT-4, Tavily API, AsyncIO, HuggingFace Datasets

- Production-grade dataset curation pipeline with async API clients, $10/day cost enforcement, fuzzy deduplication, and GPT-4-powered quality scoring.

### Wikipedia NLP Research (Collaboration, Wikimedia)
Tech: NLP, Semantic Vectors, Python, Hugging Face Transformers

- Collaborated with Mohammad Hijjawi (AI Researcher, Wikimedia) to automate Wikipedia 'See Also' section generation using NLP-generated semantic vectors and article feature similarity.

## Education

### University of Birmingham — MSc Data Science
Birmingham, UK · Sep 2023 – Sep 2025 *(completed)*

- GPA: 3.0/4.0
- Dissertation: "Detecting Correlation between Autism and Hyperactivity using Neuroimaging Data" — awarded **Outstanding** by supervisor Prof. Eike Ritter
- Research collaboration with Centre for Human Brain Health (CHBH), supervised by Dr. Qamar Natsheh, School of Computer Science

### SRM Institute of Science & Technology — B.Tech Computer Science Engineering
Chennai, IN · May 2019 – May 2023

- CGPA: 8.0/10.0
- Led bi-annual Cyber Security awareness workshops

## Publications

- Bhattacharya, S. et al. (2023). Deploying third-party open-source tools on the cloud for record maintenance. *IJACSCC*, 11(1).
- Natsheh, Q., Mesquita, R. C., & Bhattacharya, S. (2025). Neurodivergence in Higher Education. *Education in Practice*. (First published Oct 2025)

## Certifications

- IBM RAG and Agentic AI Professional Certificate (Coursera)
- Long-Term Agentic Memory with LangGraph (DeepLearning.AI)

## References

- **Dr. Qamar Natsheh** — Lecturer, School of Computer Science, University of Birmingham · MSc Dissertation Supervisor
- **Martin Lippert** — CTO, Amaloko AI · Line Manager (Contract)
