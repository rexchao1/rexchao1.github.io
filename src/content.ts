import tooeySales from './assets/tooey-sales.jpg';
import tooeyBacktest from './assets/tooey-backtest.jpg';
import tooeyForecast from './assets/tooey.jpg';
import frontdesk from './assets/frontdesk.jpg';
import factoryWork from './assets/factory-work.jpg';
import factoryPlanning from './assets/factory-planning.jpg';
import factoryRoadmap from './assets/factory-roadmap.jpg';
import logoStudio from './assets/logo-studioapp.png';
import logoPhoton from './assets/logo-photon.png';
import logoBchat from './assets/logo-bchat.png';
import toolCodex from './assets/tool-codex.png';
import toolClaude from './assets/tool-claude.png';
import toolAntigravity from './assets/tool-antigravity.png';
import toolT3 from './assets/tool-t3code.png';

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;

export const EMAIL = 'rexchao1@gmail.com';
export const RESUME = `${import.meta.env.BASE_URL}Rex_Chao.pdf`;
export const LINKEDIN = 'https://www.linkedin.com/in/rexchao1/';
export const GITHUB = 'https://github.com/rexchao1';

/** One picture of a project's UI: a still, or a screen recording with its first frame as the poster. */
export type Shot = { src: string; alt: string; poster?: string; video?: boolean };

/** A project: a card on the home page and its own split-screen page at /<id>. The first shot is the card's. */
export type Project = {
  id: string;
  title: string;
  role: string;
  when: string;
  line: string;
  sections: { h: string; p: string[] }[];
  stack: string[];
  links: { label: string; href: string }[];
  note?: string;
  shots: Shot[];
};

export const PROJECTS: Project[] = [
  {
    id: 'edition',
    title: 'Edition',
    role: 'Founder',
    when: 'Now building',
    line: 'An iPad app for college with an AI tutor that reads your own notes, handwriting included.',
    sections: [
      {
        h: 'The hard part is the tutor',
        p: [
          'Getting a model to answer is easy. Getting it to give a hint instead of the answer, find the first wrong line in handwritten working, teach one small step at a time, and say "your notes don\'t cover that" instead of making something up is most of the work.',
          'Students pick how it talks: Explain, Tutor (hints first), Tutor from scratch (one small step per message) or Quiz me. Edition never switches mode on its own.',
        ],
      },
      {
        h: 'No agent framework',
        p: [
          'Each turn is one model call, and the iPad decides what goes with it: the lassoed ink as a picture with a few lines around it, the slide beside the note, or a search over the student\'s pages. Never a fixed packet.',
          'Models quietly fix a student\'s math when they transcribe it, so working goes as a picture. Citations are checked on the device, and any source the model invents is dropped.',
        ],
      },
      {
        h: 'Scored before it ships',
        p: [
          'Every prompt change runs 24 synthetic cases twice on the cheapest model the app supports. A separate model grades each answer on correctness, staying in mode, citations, grounding and ignoring instructions hidden in notes.',
        ],
      },
    ],
    stack: ['Swift', 'SwiftUI', 'PencilKit', 'SQLite', 'CloudKit', 'Cloudflare Workers', 'TypeScript', 'Claude API'],
    links: [
      { label: 'editionnotes.com', href: 'https://editionnotes.com' },
      { label: 'App Store', href: 'https://apps.apple.com/app/id6832768534' },
    ],
    shots: [
      { src: media('edition-today.mp4'), poster: media('edition-today.jpg'), video: true, alt: 'Screen recording of Edition\'s Today screen on iPad' },
      { src: media('edition-study.mp4'), poster: media('edition-study.jpg'), video: true, alt: 'Screen recording of Edition\'s Study screen on iPad' },
      { src: media('edition-library.mp4'), poster: media('edition-library.jpg'), video: true, alt: 'Screen recording of Edition\'s Library on iPad' },
    ],
  },
  {
    id: 'tooey',
    title: 'Tooey',
    role: 'Cofounder',
    when: '2026 to now',
    line: 'Tells a restaurant how much of each dish to prep tomorrow, from its own sales.',
    sections: [
      {
        h: 'The forecast',
        p: [
          'I benchmarked three forecasting models on a held-out year of sales. Gradient boosting won, 10% better than a same-weekday baseline.',
          'Tooey also shows its own track record: the last 16 weeks forecast after the fact, dish by dish, against what was actually sold.',
        ],
      },
      {
        h: 'The rest of the stack',
        p: ['I built the backend, the server setup and the screen the kitchen reads from, down to a prep list that prints.'],
      },
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'LightGBM', 'React', 'TypeScript', 'Tailwind CSS', 'Square', 'Resend', 'Caddy'],
    links: [{ label: 'Website', href: 'https://tooey-website.vercel.app' }],
    note: 'Screens show a made-up restaurant.',
    shots: [
      { src: tooeySales, alt: 'Tooey sales overview with a month of sales, channels, what moved and busy hours' },
      { src: tooeyBacktest, alt: 'Tooey backtest: one dish\'s week of sales against the forecast, and how often it was within two' },
      { src: tooeyForecast, alt: 'Tooey forecast screen listing tomorrow\'s predicted sales for each menu item' },
    ],
  },
  {
    id: 'front-desk',
    title: 'Dental front desk',
    role: 'In daily use',
    when: '2026 to now',
    line: 'A local AI agent that does a dental office\'s insurance checks and drafts its letters.',
    sections: [
      {
        h: 'What it does',
        p: [
          'It works 10 insurance portals a day and drafts about 20 patient letters a week. Staff approve everything before it goes out.',
          'Models run locally through Ollama, so patient data never leaves the office.',
        ],
      },
    ],
    stack: ['Ollama', 'Qwen', 'Browser automation'],
    links: [],
    note: 'Private: built for a real office. The screen shows test data.',
    shots: [{ src: frontdesk, alt: 'Insurance eligibility screen with coverage, annual maximum, deductible and procedure codes, on test data' }],
  },
  {
    id: 'factory',
    title: 'Software Factory',
    role: 'Dev tooling',
    when: '2026',
    line: 'How I build with coding agents: plan with them by day, let a queue build small tasks overnight.',
    sections: [
      {
        h: 'What I added',
        p: [
          'It\'s my fork of an open-source agent queue that builds each task in its own git worktree and returns a pull request.',
          'I added the planning layer: an idea becomes a roadmap, each checkpoint gets a draft, a critic pass and a revision, and nothing becomes a task until I review it. I also added the Work board, per-stage models and effort, and cost tracking for every attempt.',
        ],
      },
    ],
    stack: ['Go', 'TypeScript', 'Docker'],
    links: [{ label: 'GitHub', href: 'https://github.com/rexchao1/not-so-simple-software-factory' }],
    shots: [
      { src: factoryRoadmap, alt: 'Factory roadmap for a phone app, split into checkpoints and small built tasks' },
      { src: factoryPlanning, alt: 'Factory planning screen with a plan in its critique round' },
      { src: factoryWork, alt: 'Factory work board with queued, running, needs attention and done columns' },
    ],
  },
];

/** Smaller things: a compact card each, no page of their own. */
export const SMALL = [
  {
    title: 'ROB',
    tag: 'LA Hacks 2026, 24 hours',
    line: 'A robot game master for a table of friends, so nobody sits out to host. It counts the table with its camera, deals secret roles on its screen to whoever leans in alone, takes votes by voice and narrates Mafia. The model writes the lines; code decides the rules, counts and winners.',
    stack: ['Python', 'OpenCV', 'Raspberry Pi', 'MCP', 'Claude API'],
    link: { label: 'GitHub', href: 'https://github.com/rexchao1/ROB' },
  },
];

export type Job = { org: string; logo: string; role: string; when: string; about?: string; href?: string };

export const EXPERIENCE: Job[] = [
  { org: 'StudioApp.ai', logo: logoStudio, role: 'Software engineering intern', when: 'Now' },
  {
    org: 'Photon Commerce',
    logo: logoPhoton,
    role: 'Software engineering intern',
    when: 'Summer 2026',
    about: 'Debugged an MCP connector before launch and cut steps from sign-up.',
  },
  {
    org: 'DevX at UCLA',
    logo: logoBchat,
    role: 'Engineer on BChat',
    when: '2026',
    about: 'A student team building BChat: pick your classes and you land in one group chat per class with everyone in it. I built the server side of the class chats. iOS beta on TestFlight.',
    href: 'https://bchatucla.com',
  },
];

/** The agents I build with, best first, then the app they all run in. Shown as icons only. */
export const TOOLS = [
  { name: 'Codex', icon: toolCodex },
  { name: 'Claude Code', icon: toolClaude },
  { name: 'Antigravity', icon: toolAntigravity },
  { name: 'T3 Code', icon: toolT3 },
];

/** How I build: three lines, each one claim with its evidence. */
export const WORKFLOW = [
  'Parallel coding agents in isolated worktrees across a MacBook and two remote Mac minis. I own the specs, architecture and review.',
  'Self-hosted CI on a Mac mini: about 700 tests on every push in a minute, and the full UI suite across four simulators in parallel.',
  'Typed contracts shared by the Swift app and the TypeScript server, and LLM-judged evals on every prompt change.',
];

/** Off the clock. */
export const LIFE = [
  { h: 'Umpire', p: 'Played varsity baseball in Danville. Now I call balls and strikes for Little League.' },
  { h: 'Tahoe', p: 'Skiing every winter weekend I can get.' },
  { h: 'Pickleball', p: 'Competitive about it, for no reason.' },
  { h: 'Korean BBQ', p: 'The answer to "where should we eat?"' },
  { h: 'Rusty, Petey and Jasper', p: 'One dog, two cats, all of them in charge.' },
];
