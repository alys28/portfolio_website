export const profile = {
  name: "Aly Shariff",
  tagline:
    "Computer Science student at the University of Waterloo working on machine learning research — post-training, reasoning, and evaluation.",
  email: "ashariff@uwaterloo.ca",
  github: "https://github.com/alys28",
  linkedin: "https://www.linkedin.com/in/aly-shariff",
};

export const education = {
  school: "University of Waterloo",
  degree: "Bachelor of Computer Science, Physics Minor",
  detail: "93.5 cumulative average (3.98 GPA)",
  period: "2023 – 2028",
  location: "Waterloo, ON",
};

export const experience = [
  {
    role: "Researcher Intern",
    org: "Baseten",
    url: "https://www.baseten.co",
    location: "San Francisco, CA",
    period: "Sep 2026 – Dec 2026",
    note: "Incoming",
    points: [
      "Incoming researcher on post-training: KV cache compression, continual learning, and long-horizon RL.",
    ],
  },
  {
    role: "Research Intern",
    org: "Vector Institute",
    url: "https://vectorinstitute.ai",
    sub: "with Prof. Pascal Poupart",
    location: "Toronto, ON",
    period: "Jan 2026 – Present",
    points: [
      "Co-developed a novel self-correcting latent diffusion model and implemented a GRPO-based post-training strategy, improving puzzle-solving accuracy with image generation by 25%.",
      "Built a 200K-sample dataset across 7 visual puzzle types with custom reward functions for DPO fine-tuning, plus a unified evaluation pipeline for frontier models that revealed fundamental reasoning failures and informed modeling decisions.",
    ],
  },
  {
    role: "Research Collaborator",
    org: "Mila – Quebec AI Institute",
    url: "https://mila.quebec",
    location: "Montreal, QC (Remote)",
    period: "Jul 2025 – Sep 2025",
    points: [
      "Fine-tuned VLMs on a 2M+ dataset for SVG generation, annotated via a distributed vLLM captioning pipeline, identifying failure modes that informed a subsequent GRPO-based approach for the VectorGym benchmark.",
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "8090",
    location: "Toronto, ON",
    period: "May 2025 – Aug 2025",
    points: [
      "Shipped a browser UI testing agent and an LLM code-search engine for retrieval, reaching 90% accuracy across large codebases.",
      "Designed end-to-end evaluation and observability tooling for agentic AI workflows, reducing inference latency and operational costs by 70% while improving model accuracy by 80%.",
    ],
  },
  {
    role: "Machine Learning Researcher",
    org: "University of Waterloo",
    sub: "with Prof. Greg Rice and Jeffrey Negrea",
    location: "Waterloo, ON",
    period: "Jan 2025 – May 2026",
    points: [
      "First-author paper on a hypothesis testing framework for evaluating continuously updated probabilistic forecasts.",
      "Led implementation and validation — trained and benchmarked 7 ML models against ESPN's NFL forecast, matching Brier score within 0.2% using only public play-by-play data.",
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "TD Bank",
    sub: "TD Invent, Enterprise Innovation",
    location: "Toronto, ON",
    period: "May 2024 – Aug 2024",
    points: [
      "Fine-tuned an LLM for explainable phishing detection (97% accuracy) and deployed it as an Outlook extension.",
      "Trained an RL agent on Monte Carlo simulations for financial decision-making, optimizing for personal budgeting.",
    ],
  },
];

export const publications = [
  {
    title:
      "VectorGym: A Multi-Task Benchmark for SVG Code Generation and Manipulation",
    authors:
      "Juan A. Rodriguez, Haotian Zhang, Abhay Puri, et al. (incl. Aly Shariff)",
    venue: "ACL, under review",
    date: "Feb 2026",
    url: null,
  },
  {
    title: "Do We Need Transformers to Play FPS Video Games?",
    authors: "K. Batth, K. Sethi, A. Shariff, L. Shi, H. Patel",
    venue: "arXiv",
    date: "Apr 2025",
    url: "https://arxiv.org/abs/2504.17891",
  },
];

export const projects = [
  {
    name: "Flash Attention Triton Kernel",
    stack: ["Python", "Triton", "CUDA"],
    desc: "Implemented forward and backward passes in Triton with online softmax, memory tiling, and custom mask support.",
    url: "https://github.com/alys28",
  },
  {
    name: "Artificial Sign Language",
    meta: "ISEF 2023 · $15K+ in awards",
    stack: ["Python", "TensorFlow", "OpenCV", "C++"],
    desc: "Trained LSTMs and CNNs on a custom augmented dataset for sign-language-to-English translation across 25 gestures. Represented Team Canada at ISEF 2023 in Dallas.",
    url: "https://github.com/alys28",
  },
];

export const skills = [
  {
    label: "Languages",
    items: ["Python", "C++", "JavaScript", "TypeScript", "R", "Bash", "C", "SQL", "CUDA"],
  },
  {
    label: "Machine Learning",
    items: ["PyTorch", "TensorFlow", "Triton", "vLLM", "HuggingFace Transformers", "SFT", "GRPO", "RLHF", "DDP/FSDP", "DeepSpeed"],
  },
  {
    label: "Libraries",
    items: ["NumPy", "Pandas", "SK-Learn", "OpenCV", "Docker", "GCP", "Azure", "AWS", "MongoDB", "PostgreSQL"],
  },
  {
    label: "Tooling",
    items: ["Git", "LangChain", "Pinecone", "Firebase", "Weights & Biases", "React", "Flask", "Node.js"],
  },
];
