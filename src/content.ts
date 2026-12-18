import tooey from './assets/tooey.jpg';
import frontdesk from './assets/frontdesk.jpg';
import factoryWork from './assets/factory-work.jpg';

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;

export const EMAIL = 'rexchao1@gmail.com';
export const RESUME = `${import.meta.env.BASE_URL}Rex_Chao.pdf`;
export const LINKEDIN = 'https://www.linkedin.com/in/rexchao1/';
export const GITHUB = 'https://github.com/rexchao1';

export const EDITION = {
  title: 'Edition',
  role: 'Founder. I design and build it.',
  line: 'An iPad app for college with an AI tutor that reads your own notes, handwriting included.',
  about: [
    'The hard part is the tutor. Getting a model to answer is easy. Getting it to give a hint instead of the answer, find the first wrong line in handwritten working, teach one small step at a time, and say "your notes don\'t cover that" instead of making something up is most of the work.',
    'There\'s no agent framework. Each turn is one model call, and the iPad decides what goes with it: the lassoed ink as a picture with a few lines around it, the slide beside the note, or a search over the student\'s pages. Never a fixed packet. Models quietly fix a student\'s math when they transcribe it, so working goes as a picture.',
    'Every prompt change is scored before it ships. 24 synthetic cases run twice on the cheapest model the app supports, and a separate model grades each answer on correctness, staying in mode, citations and grounding.',
  ],
  stack: ['Swift', 'SwiftUI', 'PencilKit', 'SQLite', 'TypeScript', 'Claude API'],
  links: [
    { label: 'editionnotes.com', href: 'https://editionnotes.com' },
    { label: 'App Store', href: 'https://apps.apple.com/app/id6832768534' },
  ],
  video: media('edition-today.mp4'),
  poster: media('edition-today.jpg'),
};

export type Project = {
  id: string;
  title: string;
  kind: string;
  when: string;
  line: string;
  points: string[];
  stack: string[];
  img: string;
  alt: string;
  link?: { label: string; href: string };
  note?: string;
};

export const PROJECTS: Project[] = [
  {
    id: 'tooey',
    title: 'Tooey',
    kind: 'Cofounder',
    when: '2026 to now',
    line: 'Tells a restaurant how much of each dish to prep tomorrow, from its own sales.',
    points: [
      'Benchmarked three forecasting models on a held-out year of sales. Gradient boosting won, 10% better than a same-weekday baseline.',
      'Built the stack: FastAPI, Postgres, the cloud setup and the kitchen\'s screen.',
    ],
    stack: ['Python', 'FastAPI', 'Postgres'],
    img: tooey,
    alt: 'Tooey forecast screen listing tomorrow\'s predicted sales for each menu item',
    link: { label: 'Website', href: 'https://tooey-website.vercel.app' },
  },
  {
    id: 'frontdesk',
    title: 'Dental front desk',
    kind: 'In daily use',
    when: '2026 to now',
    line: 'A local AI agent that does a dental office\'s insurance checks and drafts its letters.',
    points: [
      'Works 10 insurance portals a day and drafts about 20 patient letters a week. Staff approve everything before it goes out.',
      'Runs models locally through Ollama, so patient data never leaves the office.',
    ],
    stack: ['Ollama', 'Local LLMs', 'Browser automation'],
    img: frontdesk,
    alt: 'Insurance eligibility screen with coverage, annual maximum, deductible and procedure codes, on test data',
    note: 'Private: built for a real office. Screen shows test data.',
  },
  {
    id: 'factory',
    title: 'Software Factory',
    kind: 'Dev tooling',
    when: '2026',
    line: 'How I build with coding agents: plan with them by day, let a queue build small tasks overnight.',
    points: [
      'A planning layer turns an idea into a roadmap, a spec and a critic pass before anything becomes a task.',
      'A local server builds each task in its own worktree and returns a pull request, with a web console for all of it.',
    ],
    stack: ['Go', 'TypeScript', 'Docker'],
    img: factoryWork,
    alt: 'Factory work board with queued, running, needs attention and done columns',
    link: { label: 'GitHub', href: 'https://github.com/rexchao1/not-so-simple-software-factory' },
  },
];

export const EXPERIENCE = [
  { org: 'StudioApp.ai', role: 'Software engineering intern', when: 'Now' },
  { org: 'Photon Commerce', role: 'Software engineering intern. Debugged an MCP connector before launch and cut steps from sign-up.', when: 'Summer 2026' },
  { org: 'DevX at UCLA', role: 'Building BChat, a group chat for every UCLA class. In beta.', when: '2026', href: 'https://bchatucla.com' },
];
