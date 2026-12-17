/**
 * One readable page for recruiters: who I am, Edition (with a video reel of the app), a few other
 * projects, where I've worked, a short about, and how to reach me.
 */
import { useState } from 'react';
import { EMAIL, EXPERIENCE, GITHUB, LINKEDIN, RESUME } from './content';
import { Edition, Projects } from './Work';

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="copy"
      onClick={() => navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true))}
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

const Links = () => (
  <ul className="links">
    <li>
      <a href={`mailto:${EMAIL}`}>Email</a>
    </li>
    <li>
      <a href={LINKEDIN} target="_blank" rel="noreferrer">
        LinkedIn
      </a>
    </li>
    <li>
      <a href={GITHUB} target="_blank" rel="noreferrer">
        GitHub
      </a>
    </li>
    <li>
      <a href={RESUME} target="_blank" rel="noreferrer">
        Resume
      </a>
    </li>
  </ul>
);

export function Page() {
  return (
    <>
      <header className="bar">
        <div className="inner">
          <a href="#top" className="me">
            Rex Chao
          </a>
          <nav aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#about">About</a>
            <a href={RESUME} target="_blank" rel="noreferrer">
              Resume
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
          <h1>Rex Chao</h1>
          <div className="intro">
            <div>
              <p className="lead">
                I study Mathematics of Computation at UCLA and build <a href="#work">Edition</a>, an iPad app that helps
                college students keep up with their classes.
              </p>
              <Links />
            </div>
            <dl className="now">
              <div>
                <dt>Building</dt>
                <dd>Edition, on the App Store</dd>
              </div>
              <div>
                <dt>Interning</dt>
                <dd>StudioApp.ai</dd>
              </div>
              <div>
                <dt>School</dt>
                <dd>UCLA, B.S. expected 2029</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>Los Angeles</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="work" className="wrap" aria-label="Work">
          <Edition />
          <h2 className="label">Other work</h2>
          <Projects />
        </section>

        <section id="experience" className="wrap">
          <h2 className="label">Experience</h2>
          <ul className="rows">
            {EXPERIENCE.map((e) => (
              <li key={e.org}>
                <span className="org">{e.href ? <a href={e.href} target="_blank" rel="noreferrer">{e.org}</a> : e.org}</span>
                <span className="role">{e.role}</span>
                <span className="when">{e.when}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="wrap">
          <h2 className="label">About</h2>
          <div className="prose">
            <p>
              I grew up in Danville, in the Bay Area, and moved to LA for school. I like building software for people I can
              actually talk to: students in my classes, a restaurant down the street, the dental office that answers my calls.
            </p>
            <p>
              I played baseball through varsity and now umpire Little League. Otherwise I'm skiing at Tahoe, playing pickleball,
              out for Korean BBQ, or home with Rusty the dog and Petey and Jasper the cats.
            </p>
          </div>
        </section>

        <section id="contact" className="wrap contact">
          <h2 className="label">Contact</h2>
          <p className="mail">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <CopyEmail />
          </p>
          <Links />
        </section>

        <footer className="wrap">© 2026 Rex Chao</footer>
      </main>
    </>
  );
}
