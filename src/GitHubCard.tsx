/**
 * My GitHub contribution calendar for the last year, from src/github.json (scripts/github.mjs refreshes it at every
 * build, and the deploy workflow rebuilds every morning).
 */
import data from './github.json';
import { GITHUB } from './content';
import { Mark } from './Stack';

export function GitHubCard() {
  const days = data.days as [string, number][];
  const start = new Date(`${days[0][0]}T12:00:00Z`).getUTCDay();
  return (
    <a className="card gh" href={GITHUB} target="_blank" rel="noreferrer">
      <div className="small-head">
        <h2>
          <Mark name="GitHub" size={22} /> {data.total.toLocaleString('en-US')} contributions
        </h2>
        <span className="meta">in the last year · @{data.user}</span>
      </div>
      <div className="gh-grid" role="img" aria-label={`GitHub calendar: ${data.total} contributions in the last year`}>
        {Array.from({ length: start }, (_, i) => (
          <i key={`pad${i}`} className="pad" />
        ))}
        {days.map(([d, l]) => (
          <i key={d} data-l={l} />
        ))}
      </div>
    </a>
  );
}
