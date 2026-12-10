import type { Profile, WorkHistory } from './contract'

// From my CV (rashed_parvez_resume_v3, Nov 2026). Facts stay as the CV states
// them; wording is lowercased to match the rest of the site.

export const profile: Profile = {
  name: 'rashed parvez',
  role: 'senior frontend engineer · react, next.js · 10+ yrs',
  place: 'dhaka, bangladesh · remote, utc+6',
  hello: "hi, i'm rashed.",
  summary: 'senior frontend engineer, 10+ years in react and typescript, on remote teams in the us and europe.',
  lines: [
    "i'm a senior frontend engineer, 10+ years in, mostly react and typescript on remote teams in the us and europe.",
    'right now i ship a multi-tenant next.js platform at happydance that runs careers sites for criteo, sap, regeneron and other enterprise brands. my focus is design systems, accessibility and i18n at production scale.',
    'on the side i build developer tools in typescript and effect-ts that other engineers use.',
  ],
  contact: {
    github: 'https://github.com/rashedInt32',
    linkedin: 'https://www.linkedin.com/in/rashed-parvez',
    email: 'parvez08eee@gmail.com',
    // vite.config.ts imports this file too, where import.meta.env is not set.
    cv: `${import.meta.env?.BASE_URL ?? '/'}rashed-parvez-cv.pdf`,
  },
}

export const work: WorkHistory = {
  jobs: [
    {
      role: 'senior frontend engineer',
      company: 'Happydance',
      where: 'remote',
      from: 'mar 2026',
      to: 'present',
      points: [
        'ship features on one multi-tenant next.js platform with a headless cms. it serves careers sites for criteo, sap, regeneron, aristocrat and gulfstream.',
        "built criteo's custom blocks in next.js, tailwind css and motion: home hero, sticky card-stack values block, and a locations block with hover image swap and a mobile slider.",
        'extended the theming system with cms-driven tokens for header, navigation, buttons and cookie banners, so editors restyle each tenant without code changes.',
        'fixed accessibility across all tenants: context-aware focus rings, keyboard-reachable tabs and contrast issues in job search and site alerts.',
        'made the platform locale-aware: per-locale job labels and dates, hreflang urls on custom domains, and cache tags that keep japanese paths under the size limit.',
        'worked on ai features: the conversational job-search chat interface and the cv-to-job matcher, including cv parsing that survives llm gateway quirks.',
        'gated video embeds behind cookie consent for every provider (onetrust, usercentrics), and fixed a sitemap cache that never invalidated on publish.',
      ],
      stack: ['Next.js', 'React', 'TypeScript', 'next-intl', 'Zustand', 'Tailwind CSS', 'Motion', 'shadcn/ui', 'Storybook', 'Umbraco'],
      highlights: [{ value: '212', label: 'merged prs since apr 2026' }],
    },
    {
      role: 'software engineer',
      company: 'BauCheck',
      where: 'remote, contract',
      from: 'may 2025',
      to: 'dec 2025',
      points: [
        'rebuilt the frontend of a laravel app on react, vite and inertia. roughly 25 screens migrated.',
        'split a legacy codebase into feature modules so the team could work in parallel.',
        'wrote the rest layer between the new frontend and the existing backend services.',
      ],
      stack: ['React', 'TypeScript', 'Vite', 'Inertia.js', 'shadcn/ui', 'Node.js'],
      highlights: [{ value: '~25', label: 'screens migrated to react' }],
    },
    {
      role: 'frontend engineer',
      company: 'ManAI',
      where: 'remote',
      from: 'sep 2024',
      to: 'mar 2025',
      points: [
        'built the mvp frontend for a restaurant menu and ordering platform. shipped in 12 weeks.',
        'handled live menu updates and the ordering flow, including the state model for cart and order status.',
        'worked directly with the founder and designer on scope.',
      ],
      stack: ['React', 'Next.js', 'TypeScript', 'shadcn/ui', 'InstantDB'],
      highlights: [{ value: '12 wk', label: 'mvp to shipped' }],
    },
    {
      role: 'frontend engineer',
      company: 'Adeva',
      where: 'remote',
      from: 'may 2020',
      to: 'jun 2024',
      note: 'placed as a contract engineer with iqvia for most of this period.',
      points: [],
      parts: [
        {
          title: 'iqvia, healthcare and medical standards platforms',
          points: [
            "built and maintained react applications for ash datahub, the american society of hematology's research data platform.",
            'integrated fullcalendar for scheduling and echarts for the reporting dashboards.',
            'refactored api modules with redux toolkit, cutting load time from 6s to 2s.',
            'worked alongside backend engineers and designers on shared component work.',
          ],
        },
        {
          title: 'adeva, internal',
          points: ['moved the company marketing site off laravel onto next.js with ssr. organic traffic grew 80% over 3 months.'],
        },
      ],
      stack: ['React', 'Vue.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'React Query', 'MUI', 'eCharts', 'FullCalendar'],
      highlights: [
        { value: '6s → 2s', label: 'load time, ash datahub' },
        { value: '80%', label: 'organic traffic growth in 3 months' },
      ],
    },
    {
      role: 'react developer',
      company: 'Qoreboard',
      where: 'remote',
      from: 'may 2019',
      to: 'feb 2020',
      points: [
        'built an employee management dashboard for hr data tracking and reporting.',
        'wrote the shared component library the rest of the app was built on.',
        'connected the frontend to node and express services.',
      ],
      stack: ['React', 'Node.js', 'Express', 'Bootstrap'],
    },
    {
      role: 'frontend developer',
      company: 'WeAreDamage',
      where: 'remote',
      from: 'sep 2017',
      to: 'jan 2019',
      points: ['shipped 16+ client web and mobile projects on angular, ionic and wordpress.'],
      stack: ['Angular', 'Ionic', 'jQuery', 'WordPress'],
      highlights: [{ value: '16+', label: 'client projects shipped' }],
    },
    {
      role: 'frontend developer',
      company: 'RedQ',
      where: 'dhaka',
      from: 'jul 2015',
      to: 'aug 2017',
      points: ['built html, css and javascript templates sold on the envato marketplace.'],
      stack: ['JavaScript', 'jQuery', 'WordPress', 'Bootstrap'],
    },
  ],
  education: [
    {
      degree: 'bsc, electrical and electronics engineering',
      school: 'rajshahi university of engineering & technology (ruet)',
      years: '2009 to 2013',
    },
  ],
  // Stars as of 2026-11-16.
  openSource: [
    {
      name: 'lazydiff.nvim',
      line: "inline git diff for neovim. uncommitted changes drawn into the file you're editing.",
      url: 'https://github.com/rashedInt32/lazydiff.nvim',
      stars: 24,
    },
    {
      name: 'glass',
      line: "a desktop-app look for claude code's terminal transcript, in thirteen palettes.",
      url: 'https://github.com/rashedInt32/glass',
      stars: 19,
    },
  ],
  earlier: [
    { name: 'Cirkle', line: 'social platform features in react.', url: 'https://cirkle.com' },
    { name: 'Eduly', line: 'ionic mobile app and landing page.', url: 'https://eduly.co.uk' },
    { name: 'English Cut', line: 'storefront ui for an e-commerce platform.', url: 'https://englishcut.com' },
  ],
  skills: [
    { group: 'frontend', items: ['React', 'Next.js (App Router, SSR)', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3'] },
    { group: 'design systems', items: ['design tokens', 'theming', 'Tailwind CSS', 'shadcn/ui', 'MUI', 'Storybook'] },
    { group: 'quality', items: ['accessibility (WCAG, ARIA, keyboard)', 'i18n (next-intl)', 'performance', 'Vitest', 'React Testing Library'] },
    { group: 'state & data', items: ['Zustand', 'Redux Toolkit', 'React Query', 'REST APIs', 'headless CMS (Umbraco)'] },
    { group: 'backend & typed fp', items: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'MongoDB', 'Effect-TS'] },
    { group: 'ai tooling', items: ['LLM features in product (CV matching, conversational search)', 'MCP servers', 'Claude Code'] },
  ],
}
