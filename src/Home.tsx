/**
 * Home: who I am in large type on the left, staying put; the projects as cards on the right. A card opens its
 * project page, its picture growing into place (App).
 */
import { useState } from 'react';
import { onNav, type Go } from './App';
import { EMAIL, EXPERIENCE, GITHUB, LINKEDIN, PROJECTS, RESUME } from './content';
import { ShotView } from './Shot';

const ext = { target: '_blank', rel: 'noreferrer' };

function Email() {
  const [copied, setCopied] = useState(false);
  return (
    <span className="email">
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <button type="button" onClick={() => navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true))}>
        {copied ? 'copied' : 'copy'}
      </button>
    </span>
  );
}

export function Home({ go }: { go: Go }) {
  return (
    <div className="home">
      <header className="intro">
        <h1>Rex Chao</h1>
        <p className="lede">
          I study Mathematics of Computation at UCLA, graduating fall 2028. I am passionate about building software in
          the agentic era. I learn, develop, and ship fast.
        </p>
        <div className="contact">
          <Email />
          <p className="links">
            <a href={LINKEDIN} {...ext}>
              LinkedIn
            </a>
            <a href={GITHUB} {...ext}>
              GitHub
            </a>
            <a href={RESUME} {...ext}>
              Resume
            </a>
          </p>
        </div>
      </header>

      <main className="side">
        <ul className="cards">
          {PROJECTS.map((p) => (
            <li key={p.id}>
              <a className="card" href={`${import.meta.env.BASE_URL}${p.id}`} onClick={onNav(go, p.id)}>
                <div className="card-media" style={{ viewTransitionName: `shot-${p.id}` }}>
                  <ShotView shot={p.shots[0]} />
                </div>
                <div className="card-text">
                  <h2 style={{ viewTransitionName: `title-${p.id}` }}>{p.title}</h2>
                  <span className="meta">
                    {p.role} · {p.when}
                  </span>
                  <p>{p.line}</p>
                  <span className="open" aria-hidden>
                    Open →
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <section className="more">
          <h3>Experience</h3>
          <ul className="list">
            {EXPERIENCE.map((e) => (
              <li key={e.org}>
                <span>
                  {e.href ? (
                    <a href={e.href} {...ext}>
                      {e.org}
                    </a>
                  ) : (
                    e.org
                  )}
                  <em>{e.role}</em>
                </span>
                <time>{e.when}</time>
              </li>
            ))}
          </ul>
        </section>

        <section className="more">
          <h3>Otherwise</h3>
          <p>
            From Danville, in the Bay Area. Varsity baseball, now a Little League umpire. Skiing at Tahoe, pickleball,
            Korean BBQ, and Rusty the dog with Petey and Jasper the cats.
          </p>
        </section>

        <footer>© 2026 Rex Chao</footer>
      </main>
    </div>
  );
}
