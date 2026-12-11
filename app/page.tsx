import { fetchProjects } from '@/lib/fetchProjects';
import { CONTACT, groupProjects } from '@/lib/site';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ProjectRow from '@/components/ProjectRow';

// Revalidate this page every 60 seconds
export const revalidate = 60;

export default async function HomePage() {
  const groups = groupProjects(await fetchProjects());

  return (
    <>
      <SiteHeader home />
      <main id="main">
        <div className="intro wrap">
          <p className="intro_text">
            I automate the controls work for{' '}
            <a href="#data-center-controls">hyperscale AI data centers</a>.
            Before that I spent eight years putting industrial robots to work:
            carving stone for{' '}
            <a href="#quarra">
              a sculpture now in the Metropolitan Museum of Art
            </a>{' '}
            in New York City, polishing{' '}
            <a href="#performance-structures">mirrored steel sculptures</a> by
            the artist behind Chicago&apos;s Bean, and taking{' '}
            <a href="#joby">carbon fiber placement robots</a> from R&amp;D into
            production for Joby Aviation&apos;s electric air taxis.
          </p>
          <p className="intro_now">
            On my own time I&apos;m building machines that sense, score and
            learn: <a href="#sunrise-sunset">a camera network</a> with a model
            I trained that picks the best sunrise and sunset happening right
            now, and <a href="#ribbon">an arm that will learn to swing a
            ribbon</a>, planned on an SO-101 with LeRobot. If you work on
            robot learning, open hardware or camera networks, I&apos;d like to
            compare notes: <a href={`mailto:${CONTACT.email}`}>email me</a>.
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
