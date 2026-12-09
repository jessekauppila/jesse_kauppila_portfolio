import type { Project } from '@/types/project';
import { LIVE_SITES } from '@/lib/site';

/** Tools and client, the fixed facts shown with every project. */
export default function ProjectFacts({ project }: { project: Project }) {
  const site = LIVE_SITES[project.slug];
  if (!project.scope && !project.client && !site) return null;
  return (
    <dl className="facts">
      {project.scope && (
        <div>
          <dt>Tools</dt>
          <dd>{project.scope}</dd>
        </div>
      )}
      {project.client && (
        <div>
          <dt>Client</dt>
          <dd>{project.client}</dd>
        </div>
      )}
      {site && (
        <div>
          <dt>Site</dt>
          <dd>
            <a href={site.href} target="_blank" rel="noopener noreferrer">
              {site.label}
            </a>
          </dd>
        </div>
      )}
    </dl>
  );
}
