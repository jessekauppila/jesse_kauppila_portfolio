import Link from 'next/link';
import type { Project } from '@/types/project';
import ProjectFacts from '@/components/ProjectFacts';
import RichTextRenderer from '@/components/RichText';
import { FIGURES } from '@/components/figures';
import Credit from '@/components/Credit';

/**
 * One project on the home page: a still image beside the title, facts and
 * the opening lines of the description. The full text and every image are
 * on the project page.
 */
export default function ProjectRow({
  project,
  eager = false,
}: {
  project: Project;
  eager?: boolean;
}) {
  const href = `/project/${project.slug}` as const;
  const cover = project.images[0];
  const Figure = FIGURES[project.slug];
  const extraImages = project.images.length - 1;

  return (
    <article className={cover || Figure ? 'row' : 'row row--text'}>
      <div className="row_head">
        <h3 className="row_title">
          <Link href={href}>{project.title}</Link>
        </h3>
        <ProjectFacts project={project} />
      </div>

      {cover ? (
        <div className="row_media">
        <Link href={href} className="row_image" tabIndex={-1} aria-hidden="true">
          <img
            src={cover.src}
            srcSet={cover.srcSet}
            sizes="(max-width: 820px) 100vw, 660px"
            width={1600}
            height={900}
            alt=""
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : 'auto'}
          />
        </Link>
        {cover.credit && <Credit image={cover} />}
        </div>
      ) : (
        Figure && (
          <div className="row_media">
            <Figure />
          </div>
        )
      )}

      <div className="row_body">
        <div className="row_summary rich">
          {project.description ? (
            <RichTextRenderer content={project.description} />
          ) : (
            <p>{project.descriptionText}</p>
          )}
        </div>
        <Link href={href} className="row_more">
          {extraImages > 0
            ? `Full project, ${project.images.length} images`
            : 'Full project'}
          <span className="visually-hidden">: {project.title}</span>
        </Link>
      </div>
    </article>
  );
}
