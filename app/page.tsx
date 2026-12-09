//this is the main page

import { GraphQLFetchError } from '@/lib/fetchProjects';
import { getAllProjects } from '@/lib/localProjects';
import ProjectSection from '@/components/ProjectSection';
import ContactDropdown from '@/components/ContactDropdown';
import Image from 'next/image';

// Revalidate this page every 60 seconds
export const revalidate = 60;

export default async function HomePage() {
  let projects;
  try {
    projects = await getAllProjects();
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

  const ai = projects.filter((p) => p.category === 'ai');
  const software = projects.filter((p) => p.category === 'software');
  const fab = projects.filter((p) => p.category === 'fabrication');
  const art = projects.filter((p) => p.category === 'art');
  //const software = projects.filter((p) => p.category === 'software');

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
                className="paragraph_large margin-bottom_none"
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
                <li className="nav_menu-list-item">
                  <a
                    href="#ai"
                    className="nav_link on-accent-primary w-inline-block"
                  >
                    <div>AI/Automation</div>
                  </a>
                </li>

                <li className="nav_menu-list-item">
                  <a
                    href="#fabrication"
                    className="nav_link on-accent-primary w-inline-block"
                  >
                    <div>
                      Design/Fabrication
                      {/* Manufacturing/Fabrication/Design/Robotics */}
                    </div>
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
      <section className="section-2">
        <div className="container">
          <div
            id="w-node-_4a9414b7-ae42-3064-7d06-d31acfde2a8f-cfde2a8c"
            className="header w-node-_180372cf-ab25-c091-8fda-3f31a262591d-ed364b4d"
          >
            <div
              id="w-node-_3ad870d0-35be-1d61-bcd5-f2b25220ad3c-5220ad31"
              className="w-layout-grid grid_3-col gap-xsmall text-align_center w-node-a39f0861-f2f8-8cd2-42f5-143f527e0dda-ed364b4d"
            >
              <div
                id="w-node-_4a9414b7-ae42-3064-7d06-d31acfde2a8f-cfde2a8c"
                className="header w-node-b016f715-7923-3c45-50ce-6d4d3fdf6049-ed364b4d"
              >
                <h1 className="heading_h1">Project Portfolio</h1>
                <p className="paragraph">
                  I have extensive experience at the cross section of
                  design engineering, custom complex robotic
                  fabrication/manufacturing, industrial controls, and
                  software development.
                  These are some of the projects I&apos;ve been
                  involved in.
                  <br />
                  <br />
                  <br />‍
                </p>
              </div>
              <section></section>
            </div>
          </div>
        </div>
      </section>

      <ProjectSection
        id="ai"
        title="AI and Automation Projects"
        projects={ai}
      />

      <ProjectSection
        id="fabrication"
        title="Fabrication Projects"
        projects={fab}
      />
      {/* <ProjectSection title="Art Projects" projects={art} /> */}

      <ProjectSection
        id="software"
        title="Software Projects"
        projects={software}
      />

      <section id="about">
        <div className="container">
          <div className="container">
            <div className="w-layout-grid grid_3-col gap-xsmall text-align_center">
              <div className="card card_body padding-bottom_none on-secondary">
                <div className="flex_vertical gap-small height_100percent">
                  <section className="section-1">
                    <h1 className="heading_h1 heading_h2">About</h1>
                    <p className="paragraph_large">
                      While getting an MFA at Carnegie Mellon my art
                      projects led me to the power of robotics. I then
                      began a career using robots professionally to
                      fabricate a variety of art and architectural
                      projects. That work led to aerospace research
                      and development at Joby Aviation. To help with
                      these projects I developed a variety of software
                      tools including robotic simulations, computer
                      vision, and design optimizations. At Joby I
                      began working in software development full time.
                      There I developed a manufacturing data analytics
                      and visualization platform. I then built a
                      weather app for the Northwest Avalanche Center.
                      Since 2026 I&apos;ve been a controls engineer at
                      Thermo Systems, building SCADA systems for data
                      centers and automating their commissioning with
                      AI agents. I continue to work on a variety of
                      personal software, fabrication, and art
                      projects, many of them about machines that
                      sense, score, and learn.
                    </p>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="container">
          <div className="footer_bottom">
            <div className="text-color_secondary">
              © {new Date().getFullYear()} Jesse Kauppila. All rights reserved.
            </div>
            <div className="text-color_secondary"></div>
          </div>
        </div>
      </footer>
    </>
  );
}
