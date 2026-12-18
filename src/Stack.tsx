/** What a project is built with, as chips: the brand mark (when there is one) and the name. */
import { LOGOS } from './logos';

export function Mark({ name, size = 16 }: { name: string; size?: number }) {
  const l = LOGOS[name];
  if (!l) return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden style={{ fill: l.hex || 'currentColor' }}>
      <path d={l.d} />
    </svg>
  );
}

export function Stack({ items, compact }: { items: string[]; compact?: boolean }) {
  if (compact) {
    const marked = items.filter((n) => LOGOS[n]);
    return (
      <span className="marks" aria-label={`Built with ${items.join(', ')}`}>
        {marked.map((n) => (
          <span key={n} title={n}>
            <Mark name={n} size={18} />
          </span>
        ))}
      </span>
    );
  }
  return (
    <ul className="stack" aria-label="Built with">
      {items.map((n) => (
        <li key={n}>
          <Mark name={n} />
          {n}
        </li>
      ))}
    </ul>
  );
}
