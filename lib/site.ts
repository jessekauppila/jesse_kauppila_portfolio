import type { Project } from '@/types/project';

/** Published projects left off the site. Hidden here, not in Hygraph, so
 *  the CMS entries stay untouched; delete a slug to bring it back. */
export const HIDDEN_SLUGS = new Set(['plan-for-public-land', 'bench-design']);

type GroupSpec = {
  id: string;
  title: string;
  /** Projects pinned to this group, in display order. */
  slugs?: string[];
  /** Every other project with this Hygraph category follows the pinned ones. */
  category?: Project['category'];
};

/** Home page groups, in display order. */
const GROUPS: GroupSpec[] = [
  {
    id: 'closed-loop',
    title: 'Closed-loop machines',
    slugs: ['sunrise-sunset', 'figment', 'thicket', 'ribbon'],
    category: 'ai',
  },
  {
    id: 'controls',
    title: 'Data center controls and automation',
    slugs: ['data-center-controls'],
  },
  {
    id: 'fabrication',
    title: 'One-off robotic fabrication',
    category: 'fabrication',
  },
  { id: 'software', title: 'Web development', category: 'software' },
];

export type Group = { id: string; title: string; projects: Project[] };

/** Visible projects sorted into the home page groups; empty groups dropped. */
export function groupProjects(projects: Project[]): Group[] {
  const shown = visibleProjects(projects);
  const pinned = new Set(GROUPS.flatMap((g) => g.slugs ?? []));
  return GROUPS.map((g) => ({
    id: g.id,
    title: g.title,
    projects: [
      ...(g.slugs ?? []).flatMap((slug) => shown.filter((p) => p.slug === slug)),
      ...shown.filter((p) => !pinned.has(p.slug) && p.category === g.category),
    ],
  })).filter((g) => g.projects.length > 0);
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

/**
 * What each image shows, by Hygraph file name. Hygraph assets carry no
 * description field, so the words are kept here. An image without an entry
 * falls back to the project title and its place in the set.
 */
const IMAGE_ALT: Record<string, string> = {
  'sunrise-sunset_postable_1_16x9.png':
    'Sunrise at Joshua Tree National Park, California beside sunset over Hamburg, Germany, each with a small globe marking where the camera is. 24 November 2026.',
  'sunrise-sunset_postable_2_16x9.png':
    'Sunrise over Hamburg, Germany beside sunset at Halema‘uma‘u Crater in Hawaii Volcanoes National Park. 30 November and 1 December 2026.',
  'sunrise-sunset_postable_3_16x9.png':
    'Sunrise at Joshua Tree National Park, California beside sunset from the Wasserkuppe, Germany. 30 November 2026.',
  'sunrise-sunset_postable_5_16x9.png':
    'Sunrise from Yovimpa Point in Bryce Canyon National Park, Utah beside sunset from the Wasserkuppe, Germany. 30 November 2026.',
  'sunrise-sunset_postable_10_16x9.png':
    'Sunrise on the Teton Range in Grand Teton National Park, Wyoming beside sunset over Hamburg, Germany. 24 November 2026.',
  'sunrise-sunset_postable_12_16x9.png':
    'Sunrise on Raoul Island in the Kermadec Islands, New Zealand beside sunset from the Schmücke, Germany. 30 September and 1 October 2026.',
  'sunrise-sunset_install_wide.jpg':
    'The two-screen installation on a plywood workshop wall, a sunrise on the left monitor and a sunset on the right, run by a Raspberry Pi. Photographed 23 September 2026.',

  'figment_1_16x9.png':
    'Blender render, not a photograph: three cubes from the shake machine that I marked as having faces, each about 3,800 black and white 2x4 and 2x2 bricks, seen from the front.',
  'figment_2_16x9.png':
    'Blender render, not a photograph: one of those cubes turned three ways (front, three-quarter, side), 3,858 bricks.',
  'figment_3_16x9.png':
    'Rerun replay of a cube being built a layer at a time, at layer 27 of 40, with that layer’s brick plan seen from above and the brick count per layer.',
  'figment_4_16x9.png':
    'The rating page: one cube in nine views, graded view by view as faint, clear or striking, with half the cubes drawn at random so my answers can test the vision models.',

  'thicket_1_16x9.png':
    'A shortlisted nine-stick design at home, next to its map of every position it can reach: 161 by sliding, and more once the key turns. Computer image; nothing has been printed.',
  'thicket_2_16x9.png':
    'Four frames from the animated route of the same design: home, a slide, the key turning at the door, and inside the second world, each with the toy’s place on its map.',
  'thicket_3_16x9.png':
    'The same design’s nine sticks laid out, with the key part-round, beside the program’s joint-by-joint strength estimate for each stick. Estimates only; nothing has been printed.',
  'thicket_4_16x9.png':
    'One of nine toys the search found that can all be built from the same set of 14 sticks, with its map; turning the key on this one lets a stick out.',

  'ribbon_1_16x9.png':
    'Rendering of the planned rig: an SO-101 arm swings a glowing ribbon on a 60 cm stick through a figure-eight, with the tip’s path in violet. No arm is built yet.',
  'ribbon_2_16x9.png':
    'Rendering of the scoring camera’s view, with the real output of my OpenCV reader drawn over it: the stick tip, the ribbon’s centre line, and a simple model’s prediction in pink. The frame is synthetic, not footage.',
  'ribbon_3_16x9.png':
    'Rendering of the loop as a diagram: observe, score, decide, act, with what is built and what is planned on 8 December 2026.',
  'ribbon_4_16x9.png':
    'Rendering of what my two ribbon models predict for one figure-eight at three tip speeds. Neither model is fitted to a real ribbon yet.',
};

/** Images kept in this repo and shown ahead of a project's Hygraph images. */
const LOCAL_COVERS: Record<string, Project['images'][number]> = {
  vetta: {
    src: '/projects/vetta-home.webp',
    fileName: 'vetta-home.webp',
    alt: 'The home page of the Vetta web app.',
    width: 1600,
    height: 900,
  },
  'nwac-weather-app': {
    src: '/projects/nwac-map.webp',
    fileName: 'nwac-map.webp',
    alt: 'The weather app\u2019s map of Washington and northern Oregon, with a marker at each weather station showing its temperatures, forecast zone outlines, and a panel of layer switches.',
    width: 1600,
    height: 900,
  },
};

/** Adds the written description to each image that has one. */
function describeImages(project: Project): Project {
  const images = project.images.map((img) => {
    const alt = img.fileName ? IMAGE_ALT[img.fileName] : undefined;
    return alt ? { ...img, alt } : img;
  });
  return { ...project, images };
}

function arrangeImages(project: Project): Project {
  const cover = LOCAL_COVERS[project.slug];
  if (cover) return { ...project, images: [cover, ...project.images] };
  const order = IMAGE_ORDER[project.slug];
  if (!order) return project;
  const rank = (name?: string) =>
    name === order.first ? -1 : name === order.last ? 1 : 0;
  // Array.prototype.sort is stable, so the other images keep their order
  const images = [...project.images].sort(
    (a, b) => rank(a.fileName) - rank(b.fileName)
  );
  return { ...project, images };
}

/** Projects shown on the site, with image overrides applied. */
export function visibleProjects(projects: Project[]): Project[] {
  return projects
    .filter((p) => !HIDDEN_SLUGS.has(p.slug))
    .map(describeImages)
    .map(arrangeImages);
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

/** Short accounts of client work, shown under About. */
export const CLIENT_STORIES: { setting: string; text: string }[] = [
  {
    setting: 'AI data centers',
    text: 'Hyperscale data center clients need their monitoring systems commissioned and verified before a site goes live. I work on site with their teams, and I wrote procedures and Python scripts that set up and check the servers. Setup steps went from days to hours.',
  },
  {
    setting: 'Art and architecture fabrication',
    text: 'Artists and studios came with a design that had never been made. I turned each one into robot toolpaths and a finished object. At Quarra Stone I was also the project manager, and I brought in Charles Ray as a client. His work added about $1 million to a shop whose annual budget was about $3 million, and his horse relief is now in the Metropolitan Museum of Art.',
  },
  {
    setting: 'Public art',
    text: 'Each of Catherine Wagner\u2019s public art projects needed fabricators, architects, engineers, programmers and a city council to agree. As her studio manager I carried her vision to all of them, in person and in writing, and managed the design, budget and fabrication. I managed six projects up and down the west coast.',
  },
  {
    setting: 'Joby Aviation',
    text: 'Robotic fiber placement had to move from R&D into production. I worked between the design, manufacturing, business and controls teams to get it there, then built the manufacturing data platform. My analysis on it supported cutting a new factory\u2019s equipment budget by $12 million.',
  },
  {
    setting: 'Northwest Avalanche Center',
    text: 'Forecasters kept many browser windows open across several monitors to watch different sites. I built a 3D map view that shows many sites at once. They use it to forecast.',
  },
];

/** Resized-image hint for an image that fills the content column. */
export const FULL_WIDTH_SIZES = '(max-width: 1180px) 100vw, 1120px';
