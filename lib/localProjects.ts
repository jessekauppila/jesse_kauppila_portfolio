import type { Project } from '@/types/project';
import { fetchProjects } from '@/lib/fetchProjects';

/**
 * Projects defined in code instead of Hygraph.
 *
 * These fill the "AI and Automation" section. To move one into Hygraph
 * later, add an `ai` value to the category enum there, create the entry,
 * and delete it from this list.
 */
export const localProjects: Project[] = [
  {
    slug: 'commissioning-automation',
    title: 'Commissioning Automation',
    client: 'Hyperscale data center projects at Thermo Systems',
    scope: 'Ignition SCADA, Python, Claude Code, Git',
    year: 2026,
    category: 'ai',
    descriptionText:
      'I build AI-agent procedures and Python tools that set up and verify the monitoring servers in large data centers. Each procedure runs from a site’s own documents, checks its work at every phase and records what changed. Setup steps that took days by hand now take hours, and an offline alarm checker compares every alarm on the operator screens against the design list.',
    images: [],
  },
  {
    slug: 'sunrise-sunset',
    title: 'Sunrise / Sunset',
    scope:
      'PyTorch, ONNX, Raspberry Pi, Python, TypeScript, Next.js, Mapbox, PostgreSQL',
    year: 2026,
    category: 'ai',
    descriptionText:
      'A network of custom Raspberry Pi cameras and public webcams that streams sunrises and sunsets live from the line where day meets night. A machine-learning model I trained scores each frame so the best view is always the one on screen. The camera firmware handles provisioning, heartbeat and recovery on its own, and the project is being developed into a physical installation.\n\nthe-sunset-webcam-map.vercel.app',
    images: [
      {
        src: '/projects/sunrise-sunset-diptych.jpg',
        alt: 'Two live webcam frames side by side: a sunrise in Lapland and a sunset in Texas',
      },
    ],
  },
  {
    slug: 'figment',
    title: 'Figment',
    scope: 'Python, Rerun, MAP-Elites, NumPy, CLIP',
    year: 2026,
    category: 'ai',
    descriptionText:
      'Generative LEGO sculpture. Simple "species" place bricks under local rules, every structure is checked for stability, and a search keeps the most varied and interesting results. Each build is recorded so it can be replayed brick by brick, and the sculptures are scored for pareidolia: how strongly they suggest a face that is not there.',
    images: [],
  },
  {
    slug: 'thicket',
    title: 'Thicket',
    scope: 'Python, graph search, MuJoCo',
    year: 2026,
    category: 'ai',
    descriptionText:
      'A computer search for "captive burr" fidget toys: interlocking sticks that slide between positions and never come apart. The search maps every position a design can reach and ranks designs by how interesting the route is, and results are checked against an independent solver.',
    images: [
      {
        src: '/projects/thicket-burr-search.jpg',
        alt: 'Two searched burr designs, each with its assembled view, map of positions and six sticks',
      },
    ],
  },
];

/**
 * Titles of Hygraph entries that a local project replaces, lower case.
 * The older Sunrise Sunset entry in Hygraph describes the project before
 * the camera network and the model existed.
 */
const replacedTitles = new Set(['sunrise sunset']);

/**
 * All projects: the local ones first, then everything from Hygraph that a
 * local project does not replace.
 */
export async function getAllProjects(): Promise<Project[]> {
  const remote = await fetchProjects();
  const kept = remote.filter(
    (p) => !replacedTitles.has(p.title.trim().toLowerCase())
  );
  return [...localProjects, ...kept];
}
