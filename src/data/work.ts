import type { CaseStudy } from './caseStudies';

export type WorkCardType = {
  title: string;
  description: string;
  link?: string;
  slug?: CaseStudy['slug'];
  language?: string;
};

export const works: WorkCardType[] = [
  {
    title: 'LumiComp',
    slug: 'lumicomp',
    description: 'multi-stage C compiler written in C',
    link: 'https://github.com/IzonIcy/LumiComp',
    language: 'C',
  },
  {
    title: 'Mist',
    slug: 'mist',
    description: 'tiling window manager for macos',
    link: 'https://github.com/IzonIcy/Mist',
    language: 'Swift',
  },
  {
    title: 'Lumi-Term',
    slug: 'lumi-term',
    description: 'GPU-rendered terminal emulator written in rust',
    link: 'https://github.com/IzonIcy/LumiTerm',
    language: 'Rust',
  },
  {
    title: 'UnHeard-Voices',
    slug: 'unheard-voices',
    description: 'interactive timeline and constellation of overlooked history',
    link: 'https://github.com/IzonIcy/UnHeard-Voices',
    language: 'JavaScript',
  },
  {
    title: 'infrastructure-cost-visualizer',
    slug: 'cloud-spend-planning-desk',
    description: 'cloud cost planning dashboard in one HTML file',
    link: 'https://github.com/IzonIcy/infrastructure-cost-visualizer',
    language: 'JavaScript',
  },
  {
    title: 'Ai-Chef',
    slug: 'ai-chef',
    description: 'terminal cooking assistant that plans meals from ingredients',
    link: 'https://github.com/IzonIcy/Ai-Chef',
    language: 'Python',
  },
  {
    title: 'FabOps Sentinel',
    slug: 'fabops-sentinel',
    description: 'ai vision monitoring for 3D printers',
    link: 'https://github.com/IzonIcy/fabops-sentinel',
    language: 'Python',
  },
];
