/**
 * One page for recruiters. The top is Edition's sky: my name, one line, and the app playing on an iPad that
 * lays flat as you scroll. Then Edition's details, other work, experience, and a dark close with about and contact.
 */
import { useEffect, useState } from 'react';
import { EMAIL, EXPERIENCE, GITHUB, LINKEDIN, RESUME } from './content';
import { Edition, Projects, Reel } from './Work';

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

const ext = { target: '_blank', rel: 'noreferrer' };

/** True once the sky has scrolled up under the header, so the header can turn white. */
function usePastSky() {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const sky = document.querySelector('.stage');
    if (!sky) return;
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting), { rootMargin: '-60px 0px 0px 0px', threshold: 0 });
    const edge = sky.querySelector('.sky-end');
    if (edge) io.observe(edge);
    return () => io.disconnect();
  }, []);
  return past;
}

export function Page() {
  const past = usePastSky();
  return (
    <>
      <header className={past ? 'bar past' : 'bar'}>
        <div className="inner">
          <a href="#top" className="me">
            Rex Chao
          </a>
          <nav aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
            <a href={RESUME} {...ext}>
              Resume
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="stage" aria-label="Intro">
          <div className="wrap hero">
            <h1>Rex Chao</h1>
            <div className="intro">
              <p>
                I study Mathematics of Computation at UCLA and build Edition, an iPad app that keeps college students
                on top of their classes. It's on the App Store.
              </p>
              <div className="go">
                <a className="btn solid" href={RESUME} {...ext}>
                  Resume
                </a>
                <a className="btn" href={LINKEDIN} {...ext}>
                  LinkedIn
                </a>
                <a className="btn" href={GITHUB} {...ext}>
                  GitHub
                </a>
              </div>
            </div>
          </div>
          <Reel />
          <span className="sky-end" aria-hidden="true" />
        </section>

        <section id="work" className="wrap" aria-label="Work">
          <Edition />
          <h2 className="head">Other work</h2>
          <Projects />
        </section>

        <section id="experience" className="wrap">
          <h2 className="head">Experience</h2>
          <ul className="rows">
            {EXPERIENCE.map((e) => (
              <li key={e.org}>
                <span className="org">{e.href ? <a href={e.href} {...ext}>{e.org}</a> : e.org}</span>
                <span className="role">{e.role}</span>
                <span className="when">{e.when}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="close">
          <div className="wrap">
            <div className="about">
              <h2 className="head">About</h2>
              <div className="prose">
                <p>
                  I grew up in Danville, in the Bay Area, and moved to LA for school. I like building software for people I
                  can actually talk to: students in my classes, a restaurant down the street, the dental office that answers
                  my calls.
                </p>
                <p>
                  I played baseball through varsity and now umpire Little League. Otherwise I'm skiing at Tahoe, playing
                  pickleball, out for Korean BBQ, or home with Rusty the dog and Petey and Jasper the cats.
                </p>
              </div>
            </div>
            <p className="say">Say hi.</p>
            <p className="mail">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <CopyEmail />
            </p>
            <p className="go">
              <a className="btn" href={LINKEDIN} {...ext}>
                LinkedIn
              </a>
              <a className="btn" href={GITHUB} {...ext}>
                GitHub
              </a>
              <a className="btn" href={RESUME} {...ext}>
                Resume
              </a>
            </p>
            <footer>© 2026 Rex Chao</footer>
          </div>
        </section>
      </main>
    </>
  );
}
