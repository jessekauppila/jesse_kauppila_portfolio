import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchProjects } from '@/lib/fetchProjects';
import { FULL_WIDTH_SIZES, orderProjects } from '@/lib/site';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ProjectFacts from '@/components/ProjectFacts';
import RichTextRenderer from '@/components/RichText';
import { FIGURES } from '@/components/figures';
import Credit from '@/components/Credit';

// Revalidate this page every 60 seconds
export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

async function load(slug: string) {
  const projects = orderProjects(await fetchProjects());
  const index = projects.findIndex((p) => p.slug === slug);
  return { projects, index };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { projects, index } = await load(slug);
  return index < 0 ? {} : { title: projects[index].title };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const { projects, index } = await load(slug);
  if (index < 0) notFound();

  const project = projects[index];
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const Figure = FIGURES[project.slug];

  return (
    <>
      <SiteHeader />
      <main id="main">
        <article className="project wrap">
          <p className="project_back">
            <Link href="/#work">All work</Link>
          </p>
          <header className="project_head">
            <h1 className="project_title">{project.title}</h1>
            <ProjectFacts project={project} />
          </header>

          <div className="project_text rich">
            {project.description ? (
              <RichTextRenderer content={project.description} />
            ) : (
              <p>{project.descriptionText}</p>
            )}
          </div>

          {project.images.length > 0 && (
            <div className="project_images">
              {project.images.map((img, i) => (
                <figure key={img.src}>
                  <img
                    src={img.src}
                    srcSet={img.srcSet}
                    sizes={FULL_WIDTH_SIZES}
                    width={img.width}
                    height={img.height}
                    alt={`${project.title}, image ${i + 1} of ${project.images.length}`}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                  />
                  {(img.caption || img.credit) && (
                    <figcaption>
                      <Credit image={img} />
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          {Figure && (
            <div className="project_images">
              <Figure />
            </div>
          )}
        </article>

        <nav className="pager wrap" aria-label="More projects">
          {previous ? (
            <Link href={`/project/${previous.slug}`} className="pager_link">
              <span className="pager_label">Previous</span>
              {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={`/project/${next.slug}`}
              className="pager_link pager_link--next"
            >
              <span className="pager_label">Next</span>
              {next.title}
            </Link>
          )}
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
