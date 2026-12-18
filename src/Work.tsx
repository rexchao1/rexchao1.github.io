/**
 * The work column: Edition first as a screen recording (small text tabs switch clips, a hairline under the video
 * fills as each plays, the reel moves on when one ends, and it plays only while on screen), then the other
 * projects as a screenshot with a short caption.
 */
import { useEffect, useRef, useState } from 'react';
import { EDITION, PROJECTS } from './content';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function Reel() {
  const clips = EDITION.clips;
  const [i, setI] = useState(0);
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
  }, [visible, paused, i]);

  const clip = clips[i];
  return (
    <div ref={box}>
      <div className="media video">
        <video
          ref={video}
          key={clip.id}
          src={clip.video}
          poster={clip.poster}
          muted
          playsInline
          preload="metadata"
          aria-label={`Screen recording of Edition: ${clip.caption}`}
          onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
          onEnded={() => {
            setProgress(0);
            setI((n) => (n + 1) % clips.length);
          }}
        />
        <i className="bar-progress" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <div className="clips">
        <div role="tablist" aria-label="Edition screens">
          {clips.map((c, k) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={k === i}
              onClick={() => {
                setProgress(0);
                setI(k);
                setPaused(false);
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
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
            {EDITION.title} <span>Founder, 2026 to now</span>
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
