import tooey from './assets/tooey.jpg';
import frontdesk from './assets/frontdesk.jpg';
import factoryWork from './assets/factory-work.jpg';

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;

export const EMAIL = 'rexchao1@gmail.com';
export const RESUME = `${import.meta.env.BASE_URL}Rex_Chao.pdf`;
export const LINKEDIN = 'https://www.linkedin.com/in/rexchao1/';
export const GITHUB = 'https://github.com/rexchao1';

/** One clip of the Edition reel: a screen recording of the iPad app, with its first frame as the poster. */
export type Clip = { id: string; label: string; caption: string; video: string; poster: string };

export const EDITION = {
  title: 'Edition',
  role: 'Founder. I design and build it.',
  line: 'An iPad app for college. It knows your classes, keeps every assignment in one list, and turns your own notes into a study plan.',
  about: [
    'A student\'s semester is spread across a notes app, Canvas, Gradescope, a planner and Quizlet, and none of them know about each other. Edition is one place for all of it.',
    'One Canvas sign-in sets up every course from its syllabus. Every assignment from Canvas and Gradescope lands in one list with its due date and grade. Handwritten notes stay searchable, and Study works from the student\'s own pages: a tutor beside the note, practice questions, flashcards and practice tests.',
  ],
  stack: ['Swift', 'SwiftUI', 'PencilKit', 'SQLite', 'TypeScript', 'Claude API'],
  links: [
    { label: 'editionnotes.com', href: 'https://editionnotes.com' },
    { label: 'App Store', href: 'https://apps.apple.com/app/id6832768534' },
  ],
  clips: [
    { id: 'today', label: 'Today', caption: 'What to study next, from your own classes.', video: media('edition-today.mp4'), poster: media('edition-today.jpg') },
    { id: 'library', label: 'Library', caption: 'Every course set up from its syllabus.', video: media('edition-library.mp4'), poster: media('edition-library.jpg') },
    { id: 'study', label: 'Study', caption: 'Practice and flashcards from your notes.', video: media('edition-study.mp4'), poster: media('edition-study.jpg') },
  ] as Clip[],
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
  /** The one number a recruiter should remember, shown big. */
  stat: { n: string; l: string };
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
      'Benchmarked three forecasting models on a held-out year of sales. Gradient boosting won.',
      'Built the stack: FastAPI, Postgres, the cloud setup and the kitchen\'s screen.',
    ],
    stack: ['Python', 'FastAPI', 'Postgres'],
    stat: { n: '10%', l: 'more accurate than a same-weekday baseline' },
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
      'Also drafts about 20 patient letters a week. Staff approve everything before it goes out.',
      'Runs models locally through Ollama, so patient data never leaves the office.',
    ],
    stack: ['Ollama', 'Local LLMs', 'Browser automation'],
    stat: { n: '10', l: 'insurance portals checked every day' },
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
    stat: { n: '1 task, 1 PR', l: 'each built overnight in its own worktree' },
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
