import type { Project } from '@/types/project';

/** Published projects left off the site. Hidden here, not in Hygraph, so
 *  the CMS entries stay untouched; delete a slug to bring it back. */
export const HIDDEN_SLUGS = new Set(['plan-for-public-land', 'bench-design']);

/** Home page groups, in display order. */
export const GROUPS = [
  { id: 'ai', category: 'ai', title: 'AI and Automation' },
  { id: 'robotics', category: 'fabrication', title: 'Robotics and Fabrication' },
  { id: 'software', category: 'software', title: 'Software' },
] as const;

export const CONTACT = {
  email: 'jessekauppila@gmail.com',
  phone: '510-866-9737',
  phoneHref: 'tel:+15108669737',
  github: 'https://github.com/jessekauppila',
  linkedin: 'https://linkedin.com/in/jessekauppila',
  location: 'Bellingham, WA',
};

/**
 * Image order overrides, by Hygraph file name. `first` becomes the cover on
 * the home page; `last` moves to the end of the project page. Done here so
 * the CMS entries stay untouched.
 */
const IMAGE_ORDER: Record<string, { first?: string; last?: string }> = {
  'sunrise-sunset': {
    first: 'sunrise-sunset_pairing_1_16x9.png',
    last: 'sunrise-sunset_1_16x9.png', // installation photo
  },
};

function arrangeImages(project: Project): Project {
  const order = IMAGE_ORDER[project.slug];
  if (!order) return project;
  const rank = (name?: string) =>
    name === order.first ? -1 : name === order.last ? 1 : 0;
  // Array.prototype.sort is stable, so the other images keep their order
  const images = [...project.images].sort((a, b) => rank(a.alt) - rank(b.alt));
  return { ...project, images };
}

/** Projects shown on the site, with image overrides applied. */
export function visibleProjects(projects: Project[]): Project[] {
  return projects.filter((p) => !HIDDEN_SLUGS.has(p.slug)).map(arrangeImages);
}

/** Visible projects in the order the home page shows them. */
export function orderProjects(projects: Project[]): Project[] {
  const shown = visibleProjects(projects);
  return GROUPS.flatMap((g) => shown.filter((p) => p.category === g.category));
}

/** Resized-image hint for an image that fills the content column. */
export const FULL_WIDTH_SIZES = '(max-width: 1180px) 100vw, 1120px';
