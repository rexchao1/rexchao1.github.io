import editionTutor from './assets/edition-tutor.jpg';
import editionPractice from './assets/edition-practice.jpg';
import editionLab from './assets/edition-lab.jpg';
import tooeyAgent from './assets/tooey-agent.jpg';
import tooeySales from './assets/tooey-sales.jpg';
import frontdesk from './assets/frontdesk.jpg';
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
    when: 'Live on the App Store',
    line: 'An iPad app for college with an AI tutor that reads your own notes, handwriting included.',
    sections: [
      {
        h: 'The hard part is the tutor',
        p: [
          'Getting a model to answer is easy. Getting it to teach is the work: find the first wrong line in handwritten working, ask instead of tell when a student is stuck, stay short enough for an iPad pane, and say so when your notes don\'t cover something.',
        ],
      },
      {
        h: 'A harness built from scratch',
        p: [
          'No agent framework. Each run is the iPad\'s own loop, one model step at a time: the server streams the model\'s text and tool calls back, and the device performs every tool itself.',
          'Context is packed on the device for each message: the page, the course, what the tutor remembers about the student, pages found by search, and pictures of handwriting, since models quietly fix a student\'s math when they transcribe it.',
        ],
      },
      {
        h: 'An AI lab to measure it',
        p: [
          'A local workbench runs the production prompt and tool code against 36 scripted conversations, cross-course cases and imported real chats. AI judges, objective metrics and blind A/B votes score every change, and the same harness can run other providers\' models to separate what the model does from what the harness does.',
        ],
      },
    ],
    stack: ['Swift', 'SwiftUI', 'PencilKit', 'SQLite', 'Cloudflare Workers', 'TypeScript', 'Supabase', 'PostHog', 'Claude API'],
    links: [
      { label: 'editionnotes.com', href: 'https://editionnotes.com' },
      { label: 'App Store', href: 'https://apps.apple.com/app/id6832768534' },
    ],
    shots: [
      { src: media('edition-today.mp4'), poster: media('edition-today.jpg'), video: true, alt: 'Screen recording of Edition\'s Today screen on iPad' },
      { src: editionTutor, alt: 'Edition\'s tutor answering where crossing over happens, stepping through a diagram it drew beside the chat' },
      { src: editionPractice, alt: 'An Edition practice question marked by the AI, citing the student\'s own lecture notes' },
      { src: editionLab, alt: 'Edition\'s AI lab inspecting one tutor turn: every instruction module the model reads, in order, with no model called' },
    ],
  },
  {
    id: 'tooey',
    title: 'Tooey',
    role: 'Cofounder',
    when: '2026 to now',
    line: 'An AI agent that runs a restaurant\'s back office, with the owner signing off on anything that spends or sends.',
    sections: [
      {
        h: 'The back office, handed over',
        p: [
          'Tooey takes over purchasing and inventory, bookkeeping and costs, staffing and prep. Sales and the forecast feed all four.',
          'Only the owner signs in, and the owner keeps every decision that spends money or sends a message. Tooey fills the supplier\'s cart; the owner places the order.',
        ],
      },
      {
        h: 'The forecast',
        p: [
          'The forecasting model from Tooey\'s first product is coming in: gradient boosting on a restaurant\'s own sales, which beat a same-weekday baseline by 10% on a held-out year. Ordering, prep and the schedule will plan from it.',
        ],
      },
      {
        h: 'Where it is',
        p: ['The owner app is built front end first, in React on Meta\'s Astryx design system, against a made-up restaurant and simulated suppliers.'],
      },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Astryx', 'Python', 'LightGBM'],
    links: [{ label: 'Website', href: 'https://tooey-website.vercel.app' }],
    note: 'Screens show a made-up restaurant.',
    shots: [
      { src: tooeyAgent, alt: 'Tooey working out a weekend order: covers forecast, items short by Saturday, and a supplier cart filled but not placed' },
      { src: tooeySales, alt: 'Tooey sales overview for one day: net sales, covers, why it moved and what came off' },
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
];

/** Smaller things: a compact card each, no page of their own. */
export const SMALL = [
  {
    title: 'ROB',
    tag: 'LA Hacks 2026, 24 hours',
    line: 'A robot game master for a table of friends, so nobody sits out to host. It counts the table with its camera, deals secret roles on its screen to whoever leans in alone, takes votes by voice and narrates Mafia. The model writes the lines; code decides the rules, counts and winners.',
    stack: ['Python', 'OpenCV', 'QNX', 'Raspberry Pi', 'MCP', 'Claude API'],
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
  'Self-hosted CI on a Mac mini that tests only what each change can affect, plus a full run with every UI test across four simulators in parallel.',
  'Typed contracts shared by the Swift app and the TypeScript server, and LLM-judged evals on every prompt change.',
];

/** Things I'm thinking about right now, newest first, in my own words. */
export const NOTES = [
  {
    when: 'December 2026',
    h: 'Hill climbing a tutor',
    p: [
      'The hardest part of Edition was designing the AI harness. The challenge was that it needs to be effective with its tools, have an effective context engine behind the student and their courses, all while being a better teacher and more conversational than any other AI study tool out there.',
      'And this was the first AI harness I designed from scratch. It took a lot of research and iteration to build a good foundation. Then from there, I tried a hillclimb. A hillclimb is where you set up an effective evaluation system for a behavior and then run an iteration loop with an agent where it tries to take little steps to climb up the evaluation score and end up with an optimized result.',
      'The loop is the easy part. Evaluating how good a tutor is, how well it uses its tools, if it uses its tools at the right times, how it responds to edge cases, that is where my custom AI lab shined.',
    ],
  },
];

/** Off the clock. */
export const LIFE = [
  { h: 'Umpire', p: 'Played varsity baseball in Danville. Now I call balls and strikes for Little League.' },
  { h: 'Tahoe', p: 'Skiing every winter weekend I can get.' },
  { h: 'Pickleball', p: 'Competitive about it, for no reason.' },
  { h: 'Korean BBQ', p: 'The answer to "where should we eat?"' },
  { h: 'Rusty, Petey and Jasper', p: 'One dog, two cats, all of them in charge.' },
];
