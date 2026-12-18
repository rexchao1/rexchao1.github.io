/**
 * Home: who I am in large type on the left, staying put. On the right, the projects as raised cards (a card opens
 * its project page, its picture growing into place: App), a smaller card for ROB, then experience with logos, how
 * I work, and life off the clock.
 */
import { useEffect, useState } from 'react';
import { onNav, type Go } from './App';
import { EMAIL, EXPERIENCE, GITHUB, LIFE, LINKEDIN, PROJECTS, RESUME, SMALL, TOOLS, WORKFLOW } from './content';
import { ShotView } from './Shot';
import { Stack } from './Stack';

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

/** The time in Los Angeles, to the minute. */
function LaTime() {
  const fmt = () => new Date().toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit' });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 20_000);
    return () => clearInterval(id);
  }, []);
  return <>{t.toLowerCase()}</>;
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
                  <div className="card-foot">
                    <Stack items={p.stack} compact />
                    <span className="open" aria-hidden>
                      Open →
                    </span>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>

        {SMALL.map((s) => (
          <a key={s.title} className="card small" href={s.link.href} {...ext}>
            <div className="small-head">
              <h2>{s.title}</h2>
              <span className="meta">{s.tag}</span>
            </div>
            <p>{s.line}</p>
            <div className="card-foot">
              <Stack items={s.stack} compact />
              <span className="open">{s.link.label} ↗</span>
            </div>
          </a>
        ))}

        <section className="block">
          <h3>Experience</h3>
          <ul className="jobs">
            {EXPERIENCE.map((e) => (
              <li key={e.org}>
                <img className="logo" src={e.logo} alt="" />
                <div>
                  <p className="job-head">
                    <span>
                      {e.href ? (
                        <a href={e.href} {...ext}>
                          {e.org}
                        </a>
                      ) : (
                        e.org
                      )}
                      <em> · {e.role}</em>
                    </span>
                    <time>{e.when}</time>
                  </p>
                  {e.about && <p className="meta">{e.about}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="block">
          <h3>How I work</h3>
          <div className="tools">
            <div className="tool home-tool">
              <img src={TOOLS.home.icon} alt="" />
              <div>
                <h4>{TOOLS.home.name}</h4>
                <p>{TOOLS.home.note}</p>
              </div>
            </div>
            <ol className="ranked">
              {TOOLS.ranked.map((t, i) => (
                <li key={t.name} className="tool">
                  <span className="rank">#{i + 1}</span>
                  <img src={t.icon} alt="" />
                  <div>
                    <h4>{t.name}</h4>
                    <p>{t.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <ul className="flow">
            {WORKFLOW.map((w) => (
              <li key={w.h}>
                <h4>{w.h}</h4>
                <p>{w.p}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="block">
          <h3>Off the clock</h3>
          <ul className="life">
            {LIFE.map((l) => (
              <li key={l.h}>
                <h4>{l.h}</h4>
                <p>{l.p}</p>
              </li>
            ))}
          </ul>
        </section>

        <footer>
          It's <LaTime /> in Los Angeles. If you're reading this, say hi: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </footer>
      </main>
    </div>
  );
}
