import React, { useState } from 'react';
import ScrambleText from './ScrambleText';
import usePrefersReducedMotion from './usePrefersReducedMotion';
import {
  EDUCATION,
  EXPERIENCE,
  INTRO,
  NAV,
  OPEN_SOURCE,
  PROFILE,
  PROJECTS,
} from './content';

const NAME = 'Jia En\nChua';

function External({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer noopener">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Links({ links }) {
  if (!links || links.length === 0) return null;
  return (
    <p className="links">
      {links.map((link) => (
        <External key={link.href} href={link.href}>
          {link.label}
        </External>
      ))}
    </p>
  );
}

function HeroName() {
  const reduce = usePrefersReducedMotion();
  const [playId, setPlayId] = useState(0);

  if (reduce) {
    return <h1 className="hero-name">{NAME}</h1>;
  }

  return (
    <h1 className="hero-name">
      <button
        type="button"
        className="name-button"
        onClick={() => setPlayId((n) => n + 1)}
        aria-label="Jia En Chua"
      >
        <ScrambleText text={NAME} playId={playId} />
      </button>
    </h1>
  );
}

export default function App() {
  return (
    <div className="page">
      <a className="skip" href="#intro">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="wordmark" href="#intro">
            {PROFILE.name}
          </a>
          <nav className="nav-links" aria-label="Page">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="intro" className="hero wrap">
          <p className="eyebrow">Software engineer</p>
          <HeroName />
          <p className="lede">{INTRO}</p>
          <p className="edu">{EDUCATION}</p>
        </section>

        <section id="experience" className="section">
          <div className="wrap">
            <h2 className="kicker">
              <span>01</span>Experience
            </h2>
            <div className="stack">
              {EXPERIENCE.map((job) => (
                <article className="role" key={`${job.org}-${job.dates}`}>
                  <p className="when">{job.dates}</p>
                  <div>
                    <h3>{job.role}</h3>
                    <p className="org">{job.org}</p>
                    <ul>
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="open-source" className="section">
          <div className="wrap">
            <h2 className="kicker">
              <span>02</span>Open source
            </h2>
            <div className="stack">
              {OPEN_SOURCE.map((item) => (
                <article className="oss" key={item.project}>
                  <h3>{item.project}</h3>
                  <Links links={item.links} />
                  <p>{item.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="wrap">
            <h2 className="kicker">
              <span>03</span>Projects
            </h2>
            <div className="stack">
              {PROJECTS.map((project) => (
                <article className="project" key={project.name}>
                  <div className="project-top">
                    <h3>{project.name}</h3>
                    <Links links={project.links} />
                  </div>
                  <p className="meta">{project.meta}</p>
                  <p>{project.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="wrap">
            <h2 className="kicker">
              <span>04</span>Contact
            </h2>
            <a className="email" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
            <p className="contact-links">
              <External href={PROFILE.github}>{PROFILE.githubLabel}</External>
              <External href={PROFILE.linkedin}>{PROFILE.linkedinLabel}</External>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
