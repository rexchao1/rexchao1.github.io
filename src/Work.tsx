/**
 * The work column: Edition first as a short looping screen recording (a hairline under it fills as it plays, and
 * it plays only while on screen), its caption about the tutor rather than the screens, then the other projects
 * as a screenshot with a short caption.
 */
import { useEffect, useRef, useState } from 'react';
import { EDITION, PROJECTS } from './content';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function Reel() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(reduced);
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (visible && !paused) v.play().catch(() => setPaused(true));
    else v.pause();
  }, [visible, paused]);

  return (
    <div ref={box}>
      <div className="media video">
        <video
          ref={video}
          src={EDITION.video}
          poster={EDITION.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Screen recording of Edition on iPad"
          onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
        />
        <i className="bar-progress" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <div className="clips">
        <span />
        <button type="button" className="pause" onClick={() => setPaused(!paused)}>
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
    </div>
  );
}

export function Work() {
  return (
    <>
      <article className="piece">
        <Reel />
        <div className="cap">
          <h2>
            {EDITION.title} <span>Founder, now building</span>
          </h2>
          <p>{EDITION.line}</p>
          {EDITION.about.map((p) => (
            <p key={p} className="dim">
              {p}
            </p>
          ))}
          <p className="dim">
            {EDITION.stack.join(', ')}.{' '}
            {EDITION.links.map((l, k) => (
              <span key={l.href}>
                {k > 0 && ' · '}
                <a href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              </span>
            ))}
          </p>
        </div>
      </article>

      {PROJECTS.map((p) => (
        <article key={p.id} className="piece">
          <div className="media">
            <img src={p.img} alt={p.alt} loading="lazy" />
          </div>
          <div className="cap">
            <h2>
              {p.title} <span>{p.kind}, {p.when}</span>
            </h2>
            <p>{p.line}</p>
            {p.points.map((x) => (
              <p key={x} className="dim">
                {x}
              </p>
            ))}
            <p className="dim">
              {p.stack.join(', ')}.{' '}
              {p.link ? (
                <a href={p.link.href} target="_blank" rel="noreferrer">
                  {p.link.label}
                </a>
              ) : (
                p.note
              )}
            </p>
          </div>
        </article>
      ))}
    </>
  );
}
