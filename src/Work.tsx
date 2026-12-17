/**
 * Work: Edition first, with a reel of screen recordings from the iPad app (tabs switch clips, each tab
 * fills as its clip plays, and the reel moves on when one ends; it plays only while on screen).
 * Then the other projects as plain cards.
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
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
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
    <div className="reel" ref={box}>
      <div className="screen">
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
        <button type="button" className="pp" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play' : 'Pause'}>
          {paused ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5.5v13l10.5-6.5z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
            </svg>
          )}
        </button>
      </div>
      <div className="tabs" role="tablist" aria-label="Edition screens">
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
            <i style={{ transform: `scaleX(${k < i ? 1 : k === i ? progress : 0})` }} />
            <b>{c.label}</b>
            <span>{c.caption}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Edition() {
  return (
    <article className="edition">
      <div className="head">
        <p className="label">Now building</p>
        <h2>{EDITION.title}</h2>
        <p className="line">{EDITION.line}</p>
      </div>
      <Reel />
      <div className="cols">
        <div className="prose">
          {EDITION.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="facts">
          <div>
            <dt>Role</dt>
            <dd>{EDITION.role}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{EDITION.stack.join(', ')}</dd>
          </div>
          <div>
            <dt>Links</dt>
            <dd className="go">
              {EDITION.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                  {l.label} ↗
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <div className="projects">
      {PROJECTS.map((p) => (
        <article key={p.id} className="project">
          <div className="shot">
            <img src={p.img} alt={p.alt} loading="lazy" />
          </div>
          <div className="meta">
            <span>{p.kind}</span>
            <span>{p.when}</span>
          </div>
          <h3>{p.title}</h3>
          <p className="line">{p.line}</p>
          <ul>
            {p.points.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="stack">{p.stack.join(' · ')}</p>
          {p.link ? (
            <a className="go" href={p.link.href} target="_blank" rel="noreferrer">
              {p.link.label} ↗
            </a>
          ) : (
            <p className="note">{p.note}</p>
          )}
        </article>
      ))}
    </div>
  );
}
