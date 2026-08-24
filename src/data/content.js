export const profile = {
  name: "Aly Shariff",
  tagline:
    "CS + Physics at UWaterloo. ML researcher in post-training and diffusion models.",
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

export const projects = [
  {
    name: "Flash Attention Triton Kernel",
    desc:
      "Forward and backward passes in Triton with online softmax, memory tiling, and custom mask support.",
    url: "https://github.com/alys28/flash_attention_cuda",
  },
  {
    name: "Artificial Sign Language",
    meta: "ISEF 2023",
    desc:
      "LSTM and CNN models for real-time sign-language-to-English translation across 25 gestures. Represented Team Canada at ISEF.",
    url: "https://isef.net/project/robo053t-artificial-sign-language",
  },
];
