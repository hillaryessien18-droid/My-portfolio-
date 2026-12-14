/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit text, links and projects in this file only.
 *  Any value still written like "[SOMETHING]" is a placeholder:
 *  links/buttons that use a placeholder are hidden automatically
 *  until you replace it with a real value.
 * ─────────────────────────────────────────────────────────────
 */

export type Link = { label: string; href: string }

export type TimelineItem = { period: string; title: string; org?: string; description: string }

export type CaseStudy = {
  problem: string
  built: string[]
  challenges: { challenge: string; solution: string }[]
  results: string[]
}

export type Project = {
  slug: string
  year: string
  title: string
  summary: string
  problem: string
  solution: string
  highlights: string[]
  tags: string[]
  image: string
  imageAlt: string
  liveUrl?: string
  apiDocsUrl?: string
  codeUrl: string
  caseStudy: CaseStudy
}

export type NumberedItem = { title: string; text: string }

/** Returns true when a value is filled in (not empty and not a [PLACEHOLDER]). */
export const isSet = (v?: string): v is string => !!v && !/^\[.*\]$/.test(v.trim())

export const site = {
  name: 'Ubong Essien',
  role: 'Full-Stack Developer',
  email: 'hillaryessien18@gmail.com',
  cvUrl: '/Ubong-Essien-CV.pdf',
  github: 'https://github.com/hillaryessien18-droid',
  linkedin: '[LINKEDIN_URL]',
  whatsapp: '[WHATSAPP_LINK]', // e.g. https://wa.me/234XXXXXXXXXX
  formspreeId: '[FORMSPREE_ID]', // e.g. xyzabcde — from formspree.io/f/xyzabcde
  year: 2026,
}

export const nav: Link[] = [
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  badge: 'Open to junior & remote roles · Available immediately',
  headline: 'I build full-stack web apps — and the AI features that make them smarter.',
  highlight: 'AI features',
  intro:
    "I'm Ubong Essien, a junior full-stack developer in Lagos, Nigeria. I build React and Django apps end to end: clean interfaces, secure REST APIs, real payments, automated tests and AI-powered features.",
  stats: [
    { value: '4', label: 'full-stack apps built' },
    { value: '2', label: 'live demos' },
    { value: '60+', label: 'automated tests' },
    { value: 'CI', label: 'on every project' },
  ],
  photo: '/me.webp',
  photoAlt: 'Portrait of Ubong Essien',
}

export const currently =
  'Currently: building EduMind AI, an AI tutoring platform, and looking for my first developer role.'

export const marquee = [
  'React',
  'TypeScript',
  'Django REST',
  'PostgreSQL',
  'JWT Auth',
  'AI Integrations',
  'Payments',
  'Testing',
  'CI/CD',
  'Customer-focused',
]

export const about = {
  headline: 'From chemistry lab to codebase.',
  paragraphs: [
    'I studied Chemistry at Cross River University of Technology, where I learned to work methodically, test hypotheses and document results — habits I now bring to software. After graduating I worked in remote customer service, data entry and sales, helping real customers solve real problems.',
    'That experience made me curious about the products behind the support desk, so I trained as a software engineer at Torilo Academy. Since then I have built and deployed full-stack applications with authentication, payments, role-based access and AI features. I combine developer skills with a customer’s point of view.',
  ],
  facts: [
    { label: 'Focus', value: 'Full-stack (React + Django) & AI features' },
    { label: 'Based in', value: 'Lagos, Nigeria (GMT+1)' },
    { label: 'Open to', value: 'Remote worldwide or Lagos' },
    { label: 'Availability', value: 'Immediately' },
    { label: 'Languages', value: 'English' },
  ],
  bring: [
    { title: 'Frontend development', text: 'Responsive, accessible React/TypeScript interfaces with Tailwind.' },
    { title: 'Backend & APIs', text: 'Django REST APIs with JWT auth, permissions, PostgreSQL and OpenAPI docs.' },
    { title: 'AI features', text: 'LLM integrations (OpenAI, Claude) with streaming responses and safe fallbacks.' },
    {
      title: 'Support-minded engineering',
      text: 'Clear communication, documentation, and empathy for end users from my customer service background.',
    },
  ] satisfies NumberedItem[],
}

export const journey: TimelineItem[] = [
  {
    period: '2026',
    title: 'Junior Full-Stack Developer',
    org: 'Self-directed projects',
    description: 'Built and shipped NestFind, GlowByYou, EduMind AI and TeamFlow, all with tests and CI.',
  },
  {
    period: '[START DATE] – Oct 2026',
    title: 'NYSC',
    org: 'National Youth Service Corps',
    description: 'Completed October 2026.',
  },
  {
    period: '2026',
    title: 'Software Engineering Programme',
    org: 'Torilo Academy',
    description: 'Certificate of completion, August 2026.',
  },
  {
    period: '[DATES]',
    title: 'Customer Service & Sales',
    org: 'MEDIXAB (medical supply store)',
    description: 'Handled customer enquiries, product guidance and sales.',
  },
  {
    period: '[DATES]',
    title: 'Freelance Remote Customer Service & Data Entry',
    description: 'Supported customers remotely and kept records accurate.',
  },
  {
    period: '2018–2023',
    title: 'B.Sc. Chemistry',
    org: 'Cross River University of Technology',
    description: 'Learned to work methodically, test hypotheses and document results.',
  },
]

export const workProcess: NumberedItem[] = [
  { title: 'Understand', text: 'Read the requirements, ask questions, and define what "done" means.' },
  { title: 'Build & test', text: 'Small commits, typed code, automated tests and CI on every push.' },
  { title: 'Ship & document', text: 'Deploy, write a clear README, and improve based on feedback.' },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'HTML', 'CSS', 'SQL'] },
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'React Router', 'TanStack Query', 'React Hook Form', 'Zod'],
  },
  { group: 'Backend', items: ['Django', 'Django REST Framework', 'Simple JWT', 'drf-spectacular (OpenAPI)'] },
  { group: 'Data', items: ['PostgreSQL', 'SQLite'] },
  { group: 'AI', items: ['OpenAI API', 'Anthropic Claude API', 'Streaming (Server-Sent Events)', 'Prompt design'] },
  {
    group: 'Testing & DevOps',
    items: [
      'Django test runner',
      'pytest',
      'Vitest',
      'React Testing Library',
      'GitHub Actions',
      'Docker',
      'Vercel',
      'Render',
    ],
  },
  { group: 'Integrations', items: ['Flutterwave payments', 'Cloudinary', 'Email delivery'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman'] },
]

/*
 * Case-study text below is a first draft written from your project bullets.
 * Review it and adjust anything that doesn't match exactly what you built.
 */
export const projects: Project[] = [
  {
    slug: 'nestfind',
    year: '2026',
    title: 'NestFind',
    summary: 'A Nigerian real estate platform for finding homes, contacting hosts and paying securely.',
    problem: 'House-hunting means scattered listings and risky payments',
    solution: 'one platform to search, contact hosts and pay securely',
    highlights: [
      'Search, sort and filter listings by location, price, bedrooms and type',
      'Host dashboard for listings, images and enquiries',
      'Bookings with Flutterwave payments verified on the server',
      'AI-written welcome and payment confirmation messages, with a safe fallback',
    ],
    tags: ['React 19', 'Django REST', 'PostgreSQL', 'JWT', 'Claude API', 'Flutterwave'],
    image: '/projects/nestfind.webp',
    imageAlt: 'Screenshot of the NestFind listings page',
    liveUrl: 'https://nest-find-alpha.vercel.app/',
    apiDocsUrl: 'https://nestfind-backend-ie6m.onrender.com/api/docs/',
    codeUrl: 'https://github.com/hillaryessien18-droid/NestFind',
    caseStudy: {
      problem:
        'People looking for homes need to compare listings quickly, reach hosts directly and pay without worrying that the payment will go missing.',
      built: [
        'A React 19 frontend with search, sorting and filters for location, price, bedrooms and property type.',
        'A Django REST API with JWT authentication, PostgreSQL and OpenAPI documentation.',
        'A host dashboard for managing listings, images and enquiries.',
        'Bookings paid through Flutterwave, with AI-written welcome and payment confirmation messages from the Claude API.',
      ],
      challenges: [
        {
          challenge: 'A payment redirect from the browser can be faked or interrupted.',
          solution:
            'Payments are verified on the server with Flutterwave before a booking is confirmed, so the client is never trusted on its own.',
        },
        {
          challenge: 'An AI provider can be slow or unavailable.',
          solution: 'Every AI message has a safe written fallback, so users always receive their welcome and receipt.',
        },
      ],
      results: [
        'Live frontend on Vercel and a documented API on Render.',
        'Learned to design payment flows around server-side verification and to treat AI as an enhancement, not a dependency.',
      ],
    },
  },
  {
    slug: 'glowbyyou',
    year: '2026',
    title: 'GlowByYou',
    summary: 'A full-stack beauty and skincare store.',
    problem: 'Small beauty brands need a real store, not just a product list',
    solution: 'a complete shop with checkout, coupons and order tracking',
    highlights: [
      'Catalog with filters, reviews, ratings and wishlist',
      'Coupons, stock locking, guest and member checkout, order tracking and cancellation',
      'JWT with token rotation and blacklisting',
      '40+ API tests',
    ],
    tags: ['Next.js', 'TypeScript', 'Django REST', 'PostgreSQL', 'JWT'],
    image: '/projects/glowbyyou.webp',
    imageAlt: 'Screenshot of the GlowByYou storefront',
    liveUrl: 'https://glambyyou-web.onrender.com',
    codeUrl: 'https://github.com/hillaryessien18-droid/GlowByYou',
    caseStudy: {
      problem:
        'An online store has to handle browsing, checkout and orders reliably, for both guests and returning customers.',
      built: [
        'A Next.js + TypeScript storefront with filters, reviews, ratings and a wishlist.',
        'A Django REST backend with coupons, guest and member checkout, order tracking and cancellation.',
        'JWT authentication with token rotation and blacklisting.',
      ],
      challenges: [
        {
          challenge: 'Two customers could buy the last item at the same time.',
          solution: 'Stock is locked during checkout so the same item cannot be oversold.',
        },
        {
          challenge: 'Long-lived tokens are a security risk.',
          solution: 'Refresh tokens rotate on use and old tokens are blacklisted.',
        },
      ],
      results: [
        '40+ API tests covering the store’s core flows.',
        'Learned how much of e-commerce is about edge cases: stock, cancellations and guest users.',
      ],
    },
  },
  {
    slug: 'edumind-ai',
    year: '2026',
    title: 'EduMind AI',
    summary: 'An AI learning and tutoring platform.',
    problem: 'Students get answers from AI, but not real understanding',
    solution: 'an AI tutor that gives hints first and asks guiding questions',
    highlights: [
      'Courses, enrolment and progress tracking with real activity data',
      'Auto-graded quizzes and a learning dashboard',
      'Streaming AI tutor (OpenAI over SSE) with hints-first and Socratic modes',
      'Tests cover auth, permissions, data isolation and AI provider failures',
    ],
    tags: ['React', 'TypeScript', 'Django REST', 'OpenAI', 'PostgreSQL'],
    image: '/projects/edumind-ai.webp',
    imageAlt: 'Screenshot of the EduMind AI learning dashboard',
    codeUrl: 'https://github.com/hillaryessien18-droid/EduMind-AI',
    caseStudy: {
      problem:
        'AI chat tools often hand students the answer. EduMind AI aims to help them learn by guiding rather than telling.',
      built: [
        'Courses, enrolment and progress tracking based on real activity data.',
        'Auto-graded quizzes and a learning dashboard.',
        'A streaming AI tutor using OpenAI over Server-Sent Events, with hints-first and Socratic modes.',
      ],
      challenges: [
        {
          challenge: 'Waiting for a full AI reply feels slow.',
          solution: 'Responses stream token by token over SSE so students see the tutor "think" in real time.',
        },
        {
          challenge: 'One student must never see another student’s data.',
          solution: 'Permissions and data isolation are enforced in the API and covered by tests.',
        },
      ],
      results: [
        'Tests cover auth, permissions, data isolation and AI provider failures.',
        'Currently in active development; live demo coming soon.',
      ],
    },
  },
  {
    slug: 'teamflow',
    year: '2026',
    title: 'TeamFlow',
    summary: 'A project management platform for small teams.',
    problem: 'Small teams lose track of who is doing what',
    solution: 'shared Kanban boards with clear roles and activity history',
    highlights: [
      'Organizations and teams with Owner / Admin / Member roles',
      'Kanban boards, task assignment, comments and activity history',
      'Dashboard, notifications, search and role-based access control',
    ],
    tags: ['React', 'TypeScript', 'Tailwind', 'Django REST', 'JWT', 'Docker'],
    image: '/projects/teamflow.webp',
    imageAlt: 'Screenshot of a TeamFlow Kanban board',
    codeUrl: 'https://github.com/hillaryessien18-droid/TeamFlow',
    caseStudy: {
      problem: 'Small teams need a simple way to plan work, assign tasks and see progress without a heavy tool.',
      built: [
        'Organizations and teams with Owner, Admin and Member roles.',
        'Kanban boards with task assignment, comments and activity history.',
        'A dashboard with notifications and search, packaged with Docker.',
      ],
      challenges: [
        {
          challenge: 'Different roles must see and do different things.',
          solution: 'Role-based access control is checked in the API on every request, not only hidden in the UI.',
        },
      ],
      results: ['Learned to model multi-tenant data (organizations → teams → tasks) cleanly in Django.'],
    },
  },
]

export const principles: NumberedItem[] = [
  { title: 'Users first', text: "I learned in customer service that every bug is someone's bad day." },
  { title: 'Tested, not hoped', text: 'If it matters, it has a test and runs in CI.' },
  { title: 'Clear over clever', text: 'Readable code and honest documentation.' },
  { title: 'Always learning', text: 'I ship, get feedback and improve quickly.' },
]

export const contact = {
  headline: "Let's build something together.",
  line: "I'm actively looking for junior developer, AI engineering and technical support roles. I usually reply within 24 hours.",
}

export const closing = { headline: 'Hiring a junior developer who ships?', accent: "Let's talk." }
