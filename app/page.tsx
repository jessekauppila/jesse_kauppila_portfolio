//this is the main page

import {
  fetchProjects,
  GraphQLFetchError,
} from '@/lib/fetchProjects';
import ProjectSection from '@/components/ProjectSection';
import ContactDropdown from '@/components/ContactDropdown';
import ContactLinks from '@/components/ContactLinks';
import Image from 'next/image';

// Published projects left off the home page. Hidden here, not in Hygraph,
// so the CMS entries stay untouched; delete a slug to bring it back.
const HIDDEN_SLUGS = new Set(['plan-for-public-land', 'bench-design']);

// Revalidate this page every 60 seconds
export const revalidate = 60;

export default async function HomePage() {
  let projects;
  try {
    projects = await fetchProjects();
  } catch (error) {
    console.error('[HomePage] Failed to fetch projects:', error);
    // Return error UI
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-semibold mb-4">
            Unable to load projects
          </h1>
          <p className="text-gray-600 mb-4">
            {error instanceof GraphQLFetchError
              ? error.message
              : 'An error occurred while fetching projects. Please try again later.'}
          </p>
          {process.env.NODE_ENV === 'development' &&
            error instanceof Error && (
              <pre className="text-xs text-left bg-gray-100 p-4 rounded mt-4 overflow-auto">
                {error.stack}
              </pre>
            )}
        </div>
      </div>
    );
  }

  const shown = projects.filter((p) => !HIDDEN_SLUGS.has(p.slug));
  const ai = shown.filter((p) => p.category === 'ai');
  const software = shown.filter((p) => p.category === 'software');
  const fab = shown.filter((p) => p.category === 'fabrication');

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .nav_link.on-accent-primary.w--current {
          background-color: inherit !important;
        }
        .nav_link.on-accent-primary {
          background-color: inherit;
        }
        button.nav_link.on-accent-primary {
          color: color-mix(in srgb, currentColor 75%, transparent);
        }
        .nav_menu-list-item {
          margin-right: 1rem;
        }
        .nav_menu-list-item:last-child {
          margin-right: 0;
        }
      `,
        }}
      />
      <div className="nav is-accent-primary">
        <div
          data-duration="400"
          data-animation="default"
          data-easing2="ease"
          data-easing="ease"
          data-collapse="medium"
          role="banner"
          data-no-scroll="1"
          className="nav_container w-nav"
        >
          <div className="nav_left">
            <a href="#" className="nav_logo w-inline-block">
              <div
                className="nav_logo-icon"
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  overflow: 'hidden',
                  borderRadius: '8px',
                }}
              >
                <Image
                  src="/Lego_Sculpture_Larger.png"
                  alt="Logo"
                  fill
                  style={{
                    objectFit: 'contain',
                    borderRadius: '8px',
                  }}
                />
              </div>
              <div
                data-brand-name="true"
                className="nav_brand-name"
              >
                Jesse Kauppila
              </div>
            </a>
          </div>
          <div className="nav_right">
            <nav role="navigation" className="nav_menu w-nav-menu">
              <ul
                role="list"
                className="nav_menu-list w-list-unstyled"
              >
                {ai.length > 0 && (
                  <li className="nav_menu-list-item">
                    <a
                      href="#ai"
                      className="nav_link on-accent-primary w-inline-block"
                    >
                      <div>AI/Automation</div>
                    </a>
                  </li>
                )}

                <li className="nav_menu-list-item">
                  <a
                    href="#fabrication"
                    className="nav_link on-accent-primary w-inline-block"
                  >
                    <div>Robotics/Fabrication</div>
                  </a>
                </li>

                <li className="nav_menu-list-item">
                  <a
                    href="#software"
                    className="nav_link on-accent-primary w-inline-block"
                  >
                    <div>Software</div>
                  </a>
                </li>

                {/* <li className="nav_menu-list-item">
                  <a
                    href="#"
                    className="nav_link on-accent-primary w-inline-block"
                  >
                    <div>Art</div>
                  </a>
                </li> */}

                <li className="nav_menu-list-item">
                  <a
                    href="#about"
                    className="nav_link on-accent-primary w-inline-block"
                  >
                    <div>About</div>
                  </a>
                </li>

                <ContactDropdown />
              </ul>
            </nav>
          </div>
          <div className="nav_mobile-menu-button w-nav-button">
            <div className="icon on-accent-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <g
                  className="nc-icon-wrapper"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  strokeWidth="1.5"
                  fill="none"
                  stroke="currentColor"
                  strokeMiterlimit="10"
                >
                  <line
                    x1="1"
                    y1="12"
                    x2="23"
                    y2="12"
                    stroke="currentColor"
                  />
                  <line x1="1" y1="5" x2="23" y2="5" />
                  <line x1="1" y1="19" x2="23" y2="19" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <main>
        <header className="hero">
          <div className="wrap">
            <h1 className="hero_name">Jesse Kauppila</h1>
            <p className="hero_line">
              Robotics, industrial controls and AI automation.
            </p>
            <p className="hero_intro">
              I have extensive experience at the cross section of design
              engineering, custom complex robotic
              fabrication/manufacturing, industrial controls, and software
              development. These are some of the projects I&apos;ve been
              involved in.
            </p>
            <ContactLinks />
          </div>
        </header>

        <ProjectSection
          id="ai"
          title="AI and Automation"
          projects={ai}
        />

        <ProjectSection
          id="fabrication"
          title="Robotics and Fabrication"
          projects={fab}
        />

        <ProjectSection id="software" title="Software" projects={software} />

        <section id="about" className="about">
          <div className="wrap">
            <h2 className="section-title">About</h2>
            <p className="about_text">
              While getting an MFA at Carnegie Mellon my art projects led
              me to the power of robotics. I then began a career using
              robots professionally to fabricate a variety of art and
              architectural projects. That work led to aerospace research
              and development at Joby Aviation. To help with these
              projects I developed a variety of software tools including
              robotic simulations, computer vision, and design
              optimizations. At Joby I began working in software
              development full time. There I developed a manufacturing
              data analytics and visualization platform. After that I
              built a weather app for the Northwest Avalanche Center. Most
              recently I&apos;ve been working at Thermo Systems on the
              controls for AI data centers, where I&apos;ve been
              automating a lot of that work. I continue to work on a
              variety of personal software, fabrication, and art projects.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <ContactLinks showLocation />
          <p className="site-footer_legal">
            © {new Date().getFullYear()} Jesse Kauppila. All rights
            reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
