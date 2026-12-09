import { fetchProjects } from '@/lib/fetchProjects';
import { GROUPS, HIDDEN_SLUGS } from '@/lib/site';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ProjectRow from '@/components/ProjectRow';

// Revalidate this page every 60 seconds
export const revalidate = 60;

export default async function HomePage() {
  const projects = (await fetchProjects()).filter(
    (p) => !HIDDEN_SLUGS.has(p.slug)
  );
  const groups = GROUPS.map((g) => ({
    ...g,
    projects: projects.filter((p) => p.category === g.category),
  })).filter((g) => g.projects.length > 0);

  return (
    <>
      <SiteHeader home />
      <main id="main">
        <div className="intro wrap">
          <p className="intro_text">
            I have extensive experience at the cross section of design
            engineering, custom complex robotic fabrication/manufacturing,
            industrial controls, and software development. These are some
            of the projects I&apos;ve been involved in.
          </p>
        </div>

        <div id="work">
          {groups.map((group, groupIndex) => (
            <section
              key={group.id}
              id={group.id}
              className="group wrap"
              aria-labelledby={`${group.id}-title`}
            >
              <h2 id={`${group.id}-title`} className="group_title">
                {group.title}
              </h2>
              {group.projects.map((project, index) => (
                <ProjectRow
                  key={project.slug}
                  project={project}
                  eager={groupIndex === 0 && index < 2}
                />
              ))}
            </section>
          ))}
        </div>

        <section id="about" className="about wrap" aria-labelledby="about-title">
          <h2 id="about-title" className="group_title">
            About
          </h2>
          <p className="about_text">
            While getting an MFA at Carnegie Mellon my art projects led me to
            the power of robotics. I then began a career using robots
            professionally to fabricate a variety of art and architectural
            projects. That work led to aerospace research and development at
            Joby Aviation. To help with these projects I developed a variety
            of software tools including robotic simulations, computer vision,
            and design optimizations. At Joby I began working in software
            development full time. There I developed a manufacturing data
            analytics and visualization platform. After that I built a weather
            app for the Northwest Avalanche Center. Most recently I&apos;ve
            been working at Thermo Systems on the controls for AI data
            centers, where I&apos;ve been automating a lot of that work. I
            continue to work on a variety of personal software, fabrication,
            and art projects.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
