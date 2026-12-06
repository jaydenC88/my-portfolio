export const PROFILE = {
  name: 'Jia En Chua',
  email: 'chuajiaen23@gmail.com',
  github: 'https://github.com/jaydenC88',
  githubLabel: 'github.com/jaydenC88',
  linkedin: 'https://www.linkedin.com/in/chuajiaen/',
  linkedinLabel: 'linkedin.com/in/chuajiaen',
};

export const INTRO =
  'Full-stack software engineer, also known as Jayden. I build clinical systems at Intuitive Surgical and contribute fixes upstream when the tooling gets in the way.';

export const EDUCATION = 'B.S. Computer Engineering, Purdue University, 2018.';

export const EXPERIENCE = [
  {
    dates: '2026–Present',
    role: 'AI Model Evaluator',
    org: 'DataAnnotation · Freelance',
    points: [
      'Designed realistic software-engineering tasks on large open-source repositories to evaluate AI coding agents.',
    ],
  },
  {
    dates: '2022–Present',
    role: 'Full Stack Software Engineer',
    org: 'Intuitive Surgical',
    points: [
      'Implemented case-edit functionality that lets surgeons correct a case’s information, cutting clinical sales reps’ case-reconciliation time by 50% (an estimated $6 million in annual labor savings).',
      'Re-architected and migrated the legacy data flow to a single source of truth, and worked with cross-functional teams to adopt it, achieving a sub-1-second SLA for showing a case once an operation starts.',
    ],
  },
  {
    dates: 'May 2021–May 2022',
    role: 'Software Development Engineer',
    org: 'Constant Contact',
    points: [
      'Completed the full lead-lifecycle feature, increasing the conversion rate by 20%.',
    ],
  },
  {
    dates: 'April 2019–April 2022',
    role: 'Software Engineer',
    org: 'Cerner Corporation',
    points: [
      'Developed large-scale software that supports project, finance, and resource management.',
      'Built and deployed a time-logging integration with the Workday interface using React, Redux, and Node.js.',
    ],
  },
];

export const OPEN_SOURCE = [
  {
    project: 'pytorch/pytorch',
    summary: 'Re-enabled ruff PYI024 and PYI036 lint rules.',
    links: [
      {
        label: 'PR 183056',
        href: 'https://github.com/pytorch/pytorch/pull/183056',
      },
    ],
  },
  {
    project: 'Dao-AILab/quack',
    summary:
      'Fixed exception chaining in the CuTeDSL ELF patch and enabled Ruff B904.',
    links: [
      {
        label: 'PR 137',
        href: 'https://github.com/Dao-AILab/quack/pull/137',
      },
      {
        label: 'PR 140',
        href: 'https://github.com/Dao-AILab/quack/pull/140',
      },
    ],
  },
  {
    project: 'confident-ai/deepeval',
    summary:
      'Corrected the DeepAcyclicGraph import path in the DAG metric docs.',
    links: [
      {
        label: 'PR 2647',
        href: 'https://github.com/confident-ai/deepeval/pull/2647',
      },
    ],
  },
];

export const PROJECTS = [
  {
    name: 'Amazon Clone',
    meta: 'React · Node · Firebase · Stripe',
    summary:
      'A shopping site with a React front end and a Node backend on Firebase Cloud Functions. Checkout is live: billing records land in Stripe as the cart changes.',
    links: [
      {
        label: 'Demo',
        href: 'https://www.youtube.com/watch?v=YKlenuIY43s',
      },
    ],
  },
  {
    name: 'Queue App',
    meta: 'React · Node',
    summary:
      'A queue web app where customers scan a QR code to line up in a store, and the owner organizes the line from an admin panel.',
  },
  {
    name: 'Campsite Review Website',
    meta: 'Node · Mongoose',
    summary:
      'A place to post campsite recommendations and leave comments. Mongoose models associate posts and comments with an account, so people can publish and delete their own.',
    links: [
      {
        label: 'Source',
        href: 'https://github.com/jaydenC88/yelpCamp',
      },
    ],
  },
  {
    name: 'Image Morphing',
    meta: 'PyQt4',
    summary:
      'Image-morphing software for science-fiction cinematic clips, with a graphical interface built in PyQt4.',
    links: [
      {
        label: 'Source',
        href: 'https://github.com/jaydenC88/image_morphing',
      },
    ],
  },
  {
    name: 'Heat & Motion Feedback Robotic Hand',
    meta: '2018 · STM32',
    summary:
      'Motion control and sensor feedback for a robotic hand, with bidirectional real-time communication between master and slave microcontrollers over STM32 UART.',
    links: [
      {
        label: 'Source',
        href: 'https://github.com/jaydenC88/Handi_glove_software',
      },
    ],
  },
];

export const NAV = [
  { href: '#intro', label: 'Intro' },
  { href: '#experience', label: 'Experience' },
  { href: '#open-source', label: 'Open source' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];
