import { fetchProjects } from '@/lib/fetchProjects';
import { CLIENT_STORIES, CONTACT, groupProjects } from '@/lib/site';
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
          <div className="about_text">
            <p>
              I make one-of-a-kind machines work. I found robots in an MFA
              program at Carnegie Mellon, then spent years programming KUKA
              and ABB arms to fabricate sculpture and architecture, on
              projects for Anish Kapoor, Charles Ray and Cliff Garten. Every
              job was a first: new geometry, new material, no playbook.
            </p>
            <p>
              At Joby Aviation I helped take robotic fiber placement from
              R&amp;D into production and built the manufacturing data
              platform, working between design, manufacturing, business and
              controls teams. Since then I built a forecasting app with the
              Northwest Avalanche Center, and I now automate controls
              commissioning for AI data centers, on site with the teams who
              run them.
            </p>
            <p>
              On my own time I build closed-loop machines and record them in
              Rerun. If you work on robot learning, open hardware or camera
              networks, I&apos;d like to compare notes.
            </p>
          </div>

          <h3 id="clients" className="about_subtitle">
            How I work with clients
          </h3>
          <p className="about_lead">
            My clients have been artists with a sculpture that had never been
            made, engineers with an aircraft part that had never been
            automated, and site teams with a data center that had to go live.
            The work is the same each time: learn their problem on site, build
            the thing that solves it, and stay until it runs.
          </p>
          <dl className="stories">
            {CLIENT_STORIES.map((story) => (
              <div key={story.setting}>
                <dt>{story.setting}</dt>
                <dd>{story.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
