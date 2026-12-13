import { OGImageRoute } from 'astro-og-canvas';
import type { OGImageOptions } from 'astro-og-canvas';
import { caseStudies } from '@/data/caseStudies';

// Generates a 1200x630 PNG per page at /og/<route>.png so every link gets
// a real card image instead of the single static og.webp.

type PageMeta = { title: string; description?: string };

const STATIC_PAGES: Record<string, PageMeta> = {
  index: {
    title: 'Ryan Bahadori',
    description: 'Developer, wrestler, and photographer.',
  },
  work: { title: 'Work', description: 'Things I have built and shipped.' },
  resources: {
    title: 'Resources',
    description: 'Curated links worth keeping around.',
  },
  projects: {
    title: 'Projects',
    description: 'Open source, live from GitHub.',
  },
  search: { title: 'Search', description: 'Search resources and projects.' },
  404: { title: '404', description: 'Page not found.' },
};

function imageOptions(page: PageMeta): OGImageOptions {
  return {
    title: page.title,
    description: page.description,
    fonts: ['./public/static/fonts/inter-var.woff2'],
    bgGradient: [
      [13, 17, 23],
      [22, 27, 34],
    ],
    font: {
      title: { size: 64, color: [230, 241, 255], weight: 'Bold' },
      description: { size: 32, color: [139, 148, 158] },
    },
  };
}

const PAGES: Record<string, PageMeta> = {
  ...STATIC_PAGES,
  ...Object.fromEntries(
    caseStudies.map((study) => [
      `projects/${study.slug}`,
      { title: study.title, description: study.summary },
    ]),
  ),
};

export const { getStaticPaths, GET } = await OGImageRoute({
  pages: PAGES,
  // Flat slugs ("projects-mist.png") avoid file/dir collisions between
  // top-level pages and nested routes, and give images real extensions.
  getSlug: (path) => `${path.replaceAll('/', '-')}.png`,
  getImageOptions: (_path, page) => imageOptions(page),
});
