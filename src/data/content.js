export const profile = {
  name: "Aly Shariff",
  tagline:
    "CS + Physics at UWaterloo. ML researcher in post-training and diffusion models.",
  bio: [
    "I work on making models better after they are trained — post-training methods like GRPO and DPO, reward design, and the evaluation pipelines that tell you whether any of it actually helped. Lately that has meant self-correcting latent diffusion for image editing at the Vector Institute, and KV cache compression and long-horizon RL as an incoming researcher at Baseten.",
    "I care about the parts people skip. Most of my work starts with building the dataset and the eval harness first, because that is usually where the real failure modes turn up. I also like going a level down when it matters — writing Flash Attention in Triton, or a small transformer library in C++ — to understand what the abstractions are hiding.",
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
    url: "https://vectorinstitute.ai",
    sub: "with Prof. Pascal Poupart",
    period: "Jan 2026 – Present",
  },
  {
    role: "Research Collaborator",
    org: "Mila",
    summary: "Published LLM benchmark paper for SVG generation.",
    url: "https://mila.quebec",
    period: "Jul 2025 – Sep 2025",
  },
  {
    role: "Software Engineer Intern",
    org: "8090",
    summary: "Shipped browser and code search engine agents.",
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
      "Turns out smaller architectures hold their own against transformers in Doom.",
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
