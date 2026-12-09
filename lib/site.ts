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

/** Visible projects in the order the home page shows them. */
export function orderProjects(projects: Project[]): Project[] {
  const shown = projects.filter((p) => !HIDDEN_SLUGS.has(p.slug));
  return GROUPS.flatMap((g) => shown.filter((p) => p.category === g.category));
}

/** Resized-image hint for an image that fills the content column. */
export const FULL_WIDTH_SIZES = '(max-width: 1180px) 100vw, 1120px';
