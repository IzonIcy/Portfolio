import type { CaseStudy } from "./caseStudies";

export type WorkCardType = {
  title: string;
  description: string;
  year: number;
  link?: string;
  slug?: CaseStudy["slug"];
  language?: string;
  stars?: number;
  forks?: number;
};

export const works: WorkCardType[] = [
  {
    title: "LumiComp",
    slug: "lumicomp",
    description: "multi-stage C compiler written in C",
    year: 2025,
    link: "https://github.com/IzonIcy/LumiComp",
    language: "C",
    stars: 0,
    forks: 0,
  },
  {
    title: "Mist",
    slug: "mist",
    description: "tiling window manager for macos",
    year: 2025,
    link: "https://github.com/IzonIcy/Mist",
    language: "Swift",
    stars: 0,
    forks: 0,
  },
  {
    title: "Lumi-Term",
    slug: "lumi-term",
    description: "GPU-rendered terminal emulator written in rust",
    year: 2026,
    link: "https://github.com/IzonIcy/LumiTerm",
    language: "Rust",
    stars: 0,
    forks: 0,
  },
  {
    title: "UnHeard-Voices",
    slug: "unheard-voices",
    description: "interactive timeline and constellation of overlooked history",
    year: 2026,
    link: "https://github.com/IzonIcy/UnHeard-Voices",
    language: "JavaScript",
    stars: 0,
    forks: 0,
  },
  {
    title: "infrastructure-cost-visualizer",
    slug: "cloud-spend-planning-desk",
    description: "cloud cost planning dashboard in one HTML file",
    year: 2026,
    link: "https://github.com/IzonIcy/infrastructure-cost-visualizer",
    language: "JavaScript",
    stars: 0,
    forks: 0,
  },
  {
    title: "Ai-Chef",
    slug: "ai-chef",
    description: "terminal cooking assistant that plans meals from ingredients",
    year: 2026,
    link: "https://github.com/IzonIcy/Ai-Chef",
    language: "Python",
    stars: 0,
    forks: 0,
  },
  {
    title: "FabOps Sentinel",
    slug: "fabops-sentinel",
    description: "ai vision monitoring for 3D printers",
    year: 2026,
    link: "https://github.com/IzonIcy/fabops-sentinel",
    language: "Python",
    stars: 0,
    forks: 0,
  },
];
