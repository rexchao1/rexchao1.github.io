/**
 * Two screens: home (`/`) and a project page (`/<id>`). Moving between them uses the View Transitions API where the
 * browser has it: a card's picture grows into the project page's first shot and its title into the page's title.
 * Each project path is also a real file in the build (scripts/routes.mjs), so a shared link opens straight on it.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { PROJECTS } from './content';
import { Home } from './Home';
import { ProjectPage } from './ProjectPage';

const BASE = import.meta.env.BASE_URL;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function fromPath(): string | null {
  const id = location.pathname.slice(BASE.length).replace(/\/+$/, '');
  return PROJECTS.some((p) => p.id === id) ? id : null;
}

export type Go = (id: string | null) => void;

export function App() {
  const [id, setId] = useState(fromPath);
  const homeScroll = useRef(0);
  const onHome = useRef(id === null);
  onHome.current = id === null;

  const show = useCallback((next: string | null) => {
    const update = () =>
      flushSync(() => {
        setId(next);
      });
    const after = () => window.scrollTo(0, next ? 0 : homeScroll.current);
    if (!document.startViewTransition || reduced()) {
      update();
      after();
      return;
    }
    document.startViewTransition(() => {
      update();
      after();
    });
  }, []);

  const go: Go = useCallback(
    (next) => {
      if (onHome.current) homeScroll.current = window.scrollY;
      history.pushState(null, '', next ? `${BASE}${next}` : BASE);
      show(next);
    },
    [show],
  );

  useEffect(() => {
    const onPop = () => show(fromPath());
    addEventListener('popstate', onPop);
    return () => removeEventListener('popstate', onPop);
  }, [show]);

  const project = PROJECTS.find((p) => p.id === id);
  useEffect(() => {
    document.title = project ? `${project.title}, Rex Chao` : 'Rex Chao';
  }, [project]);

  return project ? <ProjectPage project={project} go={go} /> : <Home go={go} />;
}

/** A link that moves inside the site without a page load, and still opens a new tab on a modified click. */
export function onNav(go: Go, id: string | null) {
  return (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(id);
  };
}
