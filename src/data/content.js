export const profile = {
  name: "Aly Shariff",
  tagline:
    "CS + Physics at UWaterloo. ML researcher in post-training and diffusion models.",
  bio: [
    "I'm interested in how machine learning systems learn, reason, and improve themselves. My research centers on post-training methods, reinforcement learning, and generative modeling, particularly problems where small architectural or training choices can unlock surprising new capabilities. Right now, I'm focused on diffusion models for image generation, working on ways to give them the ability to self-correct as they generate.",
  ],
  email: "ashariff@uwaterloo.ca",
  github: "https://github.com/alys28",
  linkedin: "https://www.linkedin.com/in/aly-shariff",
  scholar:
    "https://scholar.google.ca/citations?hl=en&view_op=list_works&gmla=AEk_c1s1hQUHUDLxYODtAbfz0IGOJmkqS6zHHezicBy8TkO6oKQ3ChT0OVVcXdIW7Ygqt6BvRh3Rc-cssORzAdfCQCPAPY4qqPhxicaRZ5A&user=3DhkFAUAAAAJ",
  x: "https://x.com/aly_s28",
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
    role: "Research Scientist Intern",
    org: "Baseten",
    summary:
      "Incoming researcher on post-training: KV cache compression, continual learning, and long-horizon RL.",
    url: "https://www.baseten.co",
    period: "Sep 2026 – Dec 2026",
    note: "Incoming",
  },
  {
    role: "Research Intern",
    org: "Vector Institute",
    summary: "Latent self-correcting diffusion for image editing.",
    sub: "with Prof. Pascal Poupart",
    period: "Jan 2026 – Present",
  },
  {
    role: "Research Collaborator",
    org: "Mila",
    summary: "Published LLM benchmark paper for SVG generation.",
    period: "Jul 2025 – Sep 2025",
  },
  {
    role: "Software Engineer Intern",
    org: "8090",
    summary: "Shipped browser and code search engine agents.",
    url: "https://www.8090.ai/",
    period: "May 2025 – Aug 2025",
  },
  {
    role: "Machine Learning Researcher",
    org: "University of Waterloo",
    summary:
      "First-author paper on a novel hypothesis testing framework for evaluating continuously updated probabilistic forecasts.",
    sub: "with Prof. Greg Rice and Jeffrey Negrea",
    period: "Jan 2025 – May 2026",
  },
  {
    role: "Software Engineer Intern",
    org: "TD Bank",
    summary: "Fine-tuned an LLM for explainable phishing detection.",
    period: "May 2024 – Aug 2024",
  },
];

export const publications = [
  {
    title:
      "VectorGym: A Multi-Task Benchmark for SVG Code Generation and Manipulation",
    authors:
      "Juan A. Rodriguez, Haotian Zhang, Abhay Puri, et al. (incl. Aly Shariff)",
    venue: "EMNLP 2026",
    date: "Feb 2026",
    summary: "A benchmark for whether models can accurately generate SVG code.",
    url: "https://arxiv.org/abs/2603.29852",
  },
  {
    title: "Do We Need Transformers to Play FPS Video Games?",
    authors: "K. Batth, K. Sethi, A. Shariff, L. Shi, H. Patel",
    venue: "arXiv",
    date: "Apr 2025",
    summary:
      "Benchmarks Deep Transformer Q-Networks and Decision Transformers against traditional RL in VizDoom, where the transformer approaches lose in both the online and offline settings.",
    url: "https://arxiv.org/abs/2504.17891",
  },
];

export const awards = [
  {
    name: "Regeneron ISEF Finalist",
    meta: "2023",
    desc: "Represented Team Canada in Dallas with a sign-language translation model, taking home $15K+ in awards.",
    url: "https://isef.net/project/robo053t-artificial-sign-language",
  },
  {
    name: "Hack the North Finalist",
    meta: "2023",
    desc: "Three computer vision models tracking road infrastructure, signage, and the environment ahead to score driving quality.",
    url: "https://devpost.com/software/drive-sense",
  },
  {
    name: "UofTHacks — Cohere First Prize",
    meta: "2024",
    desc: "Re.live: animates old photos with a stable diffusion model, implanting dance moves into the image, then matches them to music with Cohere's classification and RAG.",
    url: "https://devpost.com/software/retro-act",
  },
];
