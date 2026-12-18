/**
 * Work: the Edition reel (screen recordings from the iPad app; tabs switch clips, each tab fills as its clip
 * plays, the reel moves on when one ends, and it plays only while on screen), Edition's details, and the other
 * projects as wide rows led by one number each.
 */
import { useEffect, useRef, useState } from 'react';
import { EDITION, PROJECTS } from './content';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Tilts the device back while it sits low in the window and lays it flat as it scrolls up. */
function useTilt(el: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const node = el.current;
    if (!node || reduced()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = node.getBoundingClientRect();
      const vh = innerHeight;
      // 1 when the device's top is low in the window, 0 once it nears the top.
      const t = Math.min(1, Math.max(0, (r.top - vh * 0.1) / (vh * 0.45)));
      node.style.setProperty('--t', t.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [el]);
}

export function Reel() {
  const clips = EDITION.clips;
  const [i, setI] = useState(0);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(reduced);
  const box = useRef<HTMLDivElement>(null);
  const device = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  useTilt(device);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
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
      <div className="stand">
        <div className="device" ref={device}>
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
      </div>
      <div className="wrap">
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
    </div>
  );
}

export function Edition() {
  return (
    <article className="edition">
      <div className="ed-head">
        <h2>{EDITION.title}</h2>
        <div className="go">
          {EDITION.links.map((l, k) => (
            <a key={l.href} className={k === 1 ? 'btn solid' : 'btn'} href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </div>
      <div className="ed-body">
        <p className="big">{EDITION.line}</p>
        <div className="side">
          {EDITION.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="facts">
            {EDITION.role} Built with {EDITION.stack.join(', ')}.
          </p>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <div className="projects">
      {PROJECTS.map((p) => (
        <article key={p.id} className="project">
          <div className="text">
            <p className="meta">
              {p.kind}, {p.when}
            </p>
            <h3>{p.title}</h3>
            <p className="line">{p.line}</p>
            <p className="stat">
              <b>{p.stat.n}</b>
              <span>{p.stat.l}</span>
            </p>
            <ul>
              {p.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="foot">
              <span>{p.stack.join(', ')}</span>
              {p.link ? (
                <a href={p.link.href} target="_blank" rel="noreferrer">
                  {p.link.label} ↗
                </a>
              ) : (
                <span>{p.note}</span>
              )}
            </p>
          </div>
          <div className="shot">
            <img src={p.img} alt={p.alt} loading="lazy" />
          </div>
        </article>
      ))}
    </div>
  );
}
