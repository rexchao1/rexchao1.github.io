/**
 * A personal page, not a landing page: who I am, where I've worked and how to reach me sit in a column on the
 * left that stays put; the work scrolls on the right, each piece shown large with a short caption.
 */
import { useState } from 'react';
import { EMAIL, EXPERIENCE, GITHUB, LINKEDIN, RESUME } from './content';
import { Work } from './Work';

const ext = { target: '_blank', rel: 'noreferrer' };

function Email() {
  const [copied, setCopied] = useState(false);
  return (
    <>
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>{' '}
      <button
        type="button"
        className="copy"
        onClick={() => navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true))}
      >
        {copied ? 'copied' : 'copy'}
      </button>
    </>
  );
}

export function Page() {
  return (
    <div className="page">
      <aside className="me">
        <h1>Rex Chao</h1>
        <p>
          I study Mathematics of Computation at UCLA and build <a href="#edition">Edition</a>, an iPad app for college
          students. I like making software for people I can actually talk to: students in my classes, a restaurant down
          the street, the dental office that answers my calls.
        </p>

        <h3>Experience</h3>
        <ul className="list">
          {EXPERIENCE.map((e) => (
            <li key={e.org}>
              <span>
                {e.href ? (
                  <a href={e.href} {...ext}>
                    {e.org}
                  </a>
                ) : (
                  e.org
                )}
                <em>{e.role}</em>
              </span>
              <time>{e.when}</time>
            </li>
          ))}
        </ul>

        <h3>Otherwise</h3>
        <p>
          From Danville, in the Bay Area. Varsity baseball, now a Little League umpire. Skiing at Tahoe, pickleball, Korean
          BBQ, and Rusty the dog with Petey and Jasper the cats.
        </p>

        <h3>Contact</h3>
        <p>
          <Email />
        </p>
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
      </aside>

      <main className="work" id="edition">
        <Work />
        <footer>© 2026 Rex Chao</footer>
      </main>
    </div>
  );
}
