export const profile = {
  name: "Aly Shariff",
  tagline:
    "CS + Physics at UWaterloo. ML researcher in post-training and diffusion models.",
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
    summary:
      "Making large models cheaper to serve and better at staying coherent over long tasks.",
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
    summary:
      "Teaching image models to notice their own mistakes and fix them mid-generation.",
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
    summary:
      "Getting vision models to write SVG code, and figuring out where they fall apart.",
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
    summary:
      "Built the tooling that tells you whether an AI agent is actually working.",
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
    summary:
      "Answering a statistics question: when a forecast keeps updating, how do you score it?",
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
    summary:
      "Catching phishing emails with a model that explains why it flagged them.",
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
    summary:
      "A benchmark for whether models can actually draw with code, not just describe pictures.",
    url: null,
  },
  {
    title: "Do We Need Transformers to Play FPS Video Games?",
    authors: "K. Batth, K. Sethi, A. Shariff, L. Shi, H. Patel",
    venue: "arXiv",
    date: "Apr 2025",
    summary:
      "Turns out smaller architectures hold their own against transformers in Doom.",
    url: "https://arxiv.org/abs/2504.17891",
  },
];

export const projects = [
  {
    name: "Flash Attention Triton Kernel",
    stack: ["Python", "Triton", "CUDA"],
    desc: "Wrote attention from scratch at the GPU level to understand what makes it fast.",
    url: "https://github.com/alys28",
  },
  {
    name: "Artificial Sign Language",
    meta: "ISEF 2023 · $15K+ in awards",
    stack: ["Python", "TensorFlow", "OpenCV", "C++"],
    desc: "A camera that reads sign language and types out what it sees. Took it to ISEF with Team Canada.",
    url: "https://github.com/alys28",
  },
];

