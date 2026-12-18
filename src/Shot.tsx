/** A picture of a project's UI. Recordings play muted and looped only while on screen, and not under reduced motion. */
import { useEffect, useRef } from 'react';
import type { Shot } from './content';

export function ShotView({ shot, eager }: { shot: Shot; eager?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), {
      threshold: 0.25,
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return shot.video ? (
    <video ref={video} src={shot.src} poster={shot.poster} muted loop playsInline preload="metadata" aria-label={shot.alt} />
  ) : (
    <img src={shot.src} alt={shot.alt} loading={eager ? 'eager' : 'lazy'} />
  );
}
