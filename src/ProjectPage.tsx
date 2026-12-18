/**
 * A project's own page, split in two: its UI on the left, every shot large on a grey panel; the write-up on the
 * right, staying put. Escape or the back link returns home.
 */
import { useEffect } from 'react';
import { onNav, type Go } from './App';
import { PROJECTS, type Project } from './content';
import { ShotView } from './Shot';
import { Stack } from './Stack';

export function ProjectPage({ project: p, go }: { project: Project; go: Go }) {
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && go(null);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [go]);

  return (
    <div className="project">
      <div className="shots">
        {p.shots.map((s, i) => (
          <figure key={s.src} className="shot" style={i === 0 ? { viewTransitionName: `shot-${p.id}` } : undefined}>
            <ShotView shot={s} eager={i === 0} />
          </figure>
        ))}
      </div>

      <article className="story">
        <a className="back" href={import.meta.env.BASE_URL} onClick={onNav(go, null)}>
          ← Rex Chao
        </a>
        <h1 style={{ viewTransitionName: `title-${p.id}` }}>{p.title}</h1>
        <p className="meta">
          {p.role} · {p.when}
        </p>
        <p className="lede">{p.line}</p>

        {p.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </section>
        ))}

        <section>
          <h2>Built with</h2>
          <Stack items={p.stack} />
        </section>
        {p.note && <p className="meta">{p.note}</p>}
        {p.links.length > 0 && (
          <p className="links">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                {l.label} ↗
              </a>
            ))}
          </p>
        )}

        <a className="next" href={`${import.meta.env.BASE_URL}${next.id}`} onClick={onNav(go, next.id)}>
          <span>Next</span>
          {next.title} →
        </a>
      </article>
    </div>
  );
}
