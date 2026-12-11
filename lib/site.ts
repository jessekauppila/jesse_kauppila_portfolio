import type { Project } from '@/types/project';

/** Published projects left off the site. Hidden here, not in Hygraph, so
 *  the CMS entries stay untouched; delete a slug to bring it back. */
export const HIDDEN_SLUGS = new Set(['plan-for-public-land', 'bench-design']);

/** Employer work shown first, ahead of the category groups. */
const LEAD_SLUGS = ['data-center-controls', 'joby'];

/** Home page groups, in display order. */
const CATEGORY_GROUPS = [
  { id: 'ai', category: 'ai', title: 'AI Projects' },
  { id: 'software', category: 'software', title: 'Web Development' },
  { id: 'robotics', category: 'fabrication', title: 'Robotic Fabrication' },
] as const;

/** Projects shown under a different group than their Hygraph category. */
const CATEGORY_OVERRIDE: Record<string, Project['category']> = {};

export type Group = { id: string; title: string; projects: Project[] };

/** Visible projects sorted into the home page groups; empty groups dropped. */
export function groupProjects(projects: Project[]): Group[] {
  const shown = visibleProjects(projects);
  const lead = LEAD_SLUGS.flatMap((slug) => shown.filter((p) => p.slug === slug));
  const rest = shown.filter((p) => !LEAD_SLUGS.includes(p.slug));
  return [
    { id: 'controls', title: 'Industrial Controls and Robotics', projects: lead },
    ...CATEGORY_GROUPS.map((g) => ({
      id: g.id,
      title: g.title,
      projects: rest.filter(
        (p) => (CATEGORY_OVERRIDE[p.slug] ?? p.category) === g.category
      ),
    })),
  ].filter((g) => g.projects.length > 0);
}

export const CONTACT = {
  email: 'jessekauppila@gmail.com',
  phone: '510-866-9737',
  phoneHref: 'tel:+15108669737',
  github: 'https://github.com/jessekauppila',
  linkedin: 'https://linkedin.com/in/jessekauppila',
  art: 'https://jessekauppila.art/',
  location: 'Bellingham, WA',
};

/**
 * Image order overrides, by Hygraph file name. `first` becomes the cover on
 * the home page; `last` moves to the end of the project page. Done here so
 * the CMS entries stay untouched.
 */
const IMAGE_ORDER: Record<string, { first?: string; last?: string }> = {
  // Charles Ray's horse relief, now in the Met's permanent collection
  quarra: { first: 'Quarra5_Ray_16x9.png' },
  // The fiber placement robot is the work; the aircraft is what it was for
  joby: { first: 'Joby_Robot3_16x9.png' },
};

/** Images kept in this repo and shown ahead of a project's Hygraph images. */
const LOCAL_COVERS: Record<string, Project['images'][number]> = {
  // Stock photograph: no project site may be shown for this work
  'data-center-controls': {
    src: '/projects/data-center.webp',
    alt: 'data-center.webp',
    width: 1600,
    height: 900,
    caption: 'A hyperscale data center, for scale. Not a photograph of my work.',
    credit: {
      text: 'Photo: Chad Davis, CC BY 2.0, cropped',
      href: 'https://commons.wikimedia.org/wiki/File:Google_Data_Center,_Council_Bluffs_Iowa_(49062863796).jpg',
    },
  },
  vetta: {
    src: '/projects/vetta-home.webp',
    alt: 'vetta-home.webp',
    width: 1600,
    height: 900,
  },
  'nwac-weather-app': {
    src: '/projects/nwac-map.webp',
    alt: 'nwac-map.webp',
    width: 1600,
    height: 900,
  },
};

function arrangeImages(project: Project): Project {
  const cover = LOCAL_COVERS[project.slug];
  if (cover) return { ...project, images: [cover, ...project.images] };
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
  return groupProjects(projects).flatMap((g) => g.projects);
}

/** Live sites for projects that have one, shown with the project's facts. */
export const LIVE_SITES: Partial<Record<string, { label: string; href: string }>> = {
  thicket: {
    label: 'thicket-iota.vercel.app',
    href: 'https://thicket-iota.vercel.app',
  },
  'sunrise-sunset': {
    label: 'sunrisesunset.studio',
    href: 'https://www.sunrisesunset.studio',
  },
  vetta: { label: 'getvetta.ai', href: 'https://getvetta.ai/' },
};

export type Recording = {
  title: string;
  caption: string;
  /** Path under public/ */
  file: string;
  size: string;
};

/**
 * Rerun recordings shown on a project's page, after its images. The files
 * were written by SDK 0.44.0; keep @rerun-io/web-viewer-react on the same
 * version or the viewer may not read them.
 */
export const RECORDINGS: Partial<Record<string, Recording[]>> = {
  figment: [
    {
      title: 'One cube, layer by layer',
      caption:
        'Simulated, not built. One of the cubes I picked, replayed one shake at a time: 3,893 bricks in 40 layers. Drag to turn it.',
      file: '/recordings/figment-cube-layer-by-layer.rrd',
      size: '0.3 MB',
    },
    {
      title: 'Eight cubes I picked',
      caption:
        'Simulated, not built. The eight cubes I marked on the rating page on the first night, seen from the front.',
      file: '/recordings/figment-eight-picks.rrd',
      size: '0.3 MB',
    },
  ],
  ribbon: [
    {
      title: 'The ribbon model on a 60 cm figure-eight',
      caption:
        'Simulation. The stick tip traces a 60 cm figure-eight at 1.5 m/s for ten seconds and the model predicts where a one metre ribbon goes.',
      file: '/recordings/ribbon-model-figure-eight-60cm.rrd',
      size: '2.4 MB',
    },
    {
      title: 'The video reader on a synthetic clip',
      caption:
        'A test on a computer-made clip, not a real ribbon. The OpenCV reader finds the ribbon\u2019s line and tip in each frame, and the model\u2019s prediction is drawn against it.',
      file: '/recordings/ribbon-reader-synthetic-clip.rrd',
      size: '2.5 MB',
    },
  ],
};

/** Resized-image hint for an image that fills the content column. */
export const FULL_WIDTH_SIZES = '(max-width: 1180px) 100vw, 1120px';
