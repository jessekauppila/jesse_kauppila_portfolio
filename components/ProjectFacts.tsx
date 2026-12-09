import type { Project } from '@/types/project';

/** Tools and client, the fixed facts shown with every project. */
export default function ProjectFacts({ project }: { project: Project }) {
  if (!project.scope && !project.client) return null;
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
    </dl>
  );
}
