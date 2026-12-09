import type { Project } from '@/types/project';
import ProjectCardPro from '@/components/ProjectCardPro';

export default function ProjectSection({
  title,
  projects,
  id,
}: {
  title: string;
  projects: Project[];
  id?: string;
}) {
  if (!projects.length) return null;
  return (
    <section id={id} className="project-section">
      <div className="wrap">
        <h2 className="section-title">{title}</h2>
        <div className="project-list">
          {projects.map((p) => (
            <ProjectCardPro key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
