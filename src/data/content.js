// ─────────────────────────────────────────────────────────────
//  Everything the site says lives in this file — taken from the résumé.
//  Edit here to update the site; components never need to change.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Tamil Selvan',
  shortName: 'Tamil',
  initials: 'TS',
  role: 'Software Development Engineer',
  location: 'Hosur, India',
  timeZone: 'Asia/Kolkata',
  email: 'tamil515253@gmail.com',
  githubUser: 'tamil5152',
  github: 'https://github.com/tamil5152',
  linkedin: 'https://www.linkedin.com/in/tamil--selvan/',
  resume: '/TamilSelvan_Resume.pdf',
  // Titles that rotate under the name (every 3.2 s).
  roles: ['Software Development Engineer', 'Full Stack Developer', 'Java & Node.js Backend', 'AI/ML Enthusiast'],
  // Profile pictures, first one shown by default; clicking the avatar cycles through them.
  // 1) your photo in public/profile.jpg  2) your GitHub avatar, loaded live from GitHub.
  // Missing images are skipped, and the "TS" monogram is always the last option.
  avatars: ['/profile.jpg', 'https://github.com/tamil5152.png?size=320'],
  // "Buy me a coffee" page, e.g. 'https://buymeacoffee.com/yourname' (or Ko-fi, a UPI/PayPal link…).
  // Leave '' to hide the coffee buttons.
  coffee: 'https://buymeacoffee.com/tamil_selvan',
  // Google Analytics 4 measurement ID, e.g. 'G-ABC123XYZ'. Leave '' to turn analytics off.
  analyticsId: '',
  // Live visitor counter (counts once per browser session). Set to '' to hide it.
  viewsKey: 'tamil5152_portfolio_views',
  openTo: 'full stack, Java backend and AI/ML roles',
}

export const about = {
  points: [
    "Hey, I'm Tamil, a full stack developer who builds web apps people actually use every day, not just demo once. I care about the details nobody notices until they're missing: pages that load instantly, logins that just work, data that's always right.",
    "Most of my time goes into backends with Java and Node.js, with React on top. Right now I'm building a learning platform at CARATSTONE that 100–200 people rely on daily, and I love being the one who makes sure it holds up.",
    "If it breaks at 2 AM, it wasn't finished. I write code the next developer will thank me for. Give me a hard problem over an easy one any day.",
  ],
  snapshotTitle: 'Snapshot',
  snapshot: ['Shipping real products.', 'Owning it end to end.', 'Obsessed with speed.', 'Learning AI/ML daily.'],
}

// Cards in the Projects section. `kind` picks the illustrated preview.
export const projects = [
  {
    id: 'hackcolab',
    name: 'HackColab',
    year: 'Hackathon',
    category: 'Fullstack',
    kind: 'editor',
    badges: ['award', 'featured'],
    award: 'Top 5 · Sinthanai',
    description:
      'A real-time pair-programming workspace: shared editing over WebSockets with CRDT conflict resolution, sandboxed code execution in Docker, and AI coding help inside the editor.',
    details: [
      'WebSockets with protocol-buffered schemas and CRDT conflict resolution — sync lag and payload size each cut by 40%, at 50 ms latency for 50+ concurrent users.',
      'User code runs in Docker containers behind async queues with CI/CD — 35% less blocking, 30% faster deploys, tasks 45% faster.',
      'REST and WebSocket APIs secured with JWT and Google OAuth, powering multi-workspace flows for 100+ active users.',
      'Claude API integrated for in-editor AI coding; finished Top 5 at the Sinthanai National Hackathon for system design.',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'WebSocket', 'Spring Boot', 'Docker', 'MongoDB', 'JWT / OAuth'],
    repoMatch: /hack.?col+ab/i, // linked automatically if a matching public repo exists
  },
  {
    id: 'lms',
    name: 'LMS Portal',
    year: '2026',
    category: 'Fullstack',
    kind: 'dashboard',
    badges: ['production'],
    org: 'CARATSTONE Solutions',
    description:
      'A role-based learning management system for students, instructors and admins — courses, lessons, enrollments and progress in one place, serving 100–200 active users.',
    details: [
      'Owned end to end in Next.js, React and Supabase, from database design to deployment.',
      'Supabase (PostgreSQL) schema for courses, lessons, enrollments and progress, with Row Level Security enforcing access at the database layer.',
      'Role-based access with Supabase Auth gating dashboards and content per role.',
      'Course creation and upload workflows on Supabase Storage; student dashboards that track courses and progress in one view.',
    ],
    tags: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'RLS', 'Supabase Auth'],
    private: 'Client work — code is private',
  },
  {
    id: 'belvo-api',
    name: 'Education SaaS APIs',
    year: '2025',
    category: 'Backend',
    kind: 'api',
    badges: [],
    org: 'BELVO',
    description:
      '15+ REST APIs for an education-management SaaS with 100+ clients, plus the caching and query work that made them fast.',
    details: [
      'Node.js / Express.js endpoints backed by Jest and Supertest suites at 85% coverage — error rates down 30%, regression bugs down 40%.',
      'Optimized MongoDB schemas and aggregation pipelines — query response times down 60%.',
      'Redis caching on high-traffic endpoints — API latency down 35–50%.',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'Jest', 'Supertest'],
    private: 'Company work — code is private',
  },
  {
    id: 'belvo-web',
    name: 'Belvo Website',
    year: '2025',
    category: 'Frontend',
    kind: 'website',
    badges: [],
    org: 'BELVO',
    description:
      'Rebuilt the company portfolio site in React and TypeScript from Figma designs, with a data-fetching layer that kept the UI stable through backend migrations.',
    details: [
      'Page-load speed up 45%, and a 30% rise in client acquisition after launch.',
      'Frontend data-fetching abstraction layer that cut integration rework by 25% during backend migrations.',
    ],
    tags: ['React', 'TypeScript', 'Figma'],
    private: 'Company work',
  },
]

export const experience = [
  {
    id: 'caratstone',
    role: 'Software Development Engineer',
    company: 'CARATSTONE Solutions',
    period: 'Sep 2026 — Present',
    place: 'Remote',
    summary:
      'Building and running the company LMS — one course-delivery platform for learners and staff, owned from database design to deployment.',
    stats: [
      { value: '100–200', label: 'Active users' },
      { value: '3', label: 'User roles' },
      { value: 'RLS', label: 'Access at DB layer' },
      { value: 'E2E', label: 'Schema to deploy' },
    ],
    points: [
      'Built an end-to-end LMS portal in Next.js, React and Supabase, serving 100–200 active users.',
      'Designed the PostgreSQL schema for courses, lessons, enrollments and progress with Row Level Security.',
      'Implemented role-based access with Supabase Auth for students, instructors and admins.',
      'Built course-creation and upload workflows on Supabase Storage and Next.js student dashboards.',
    ],
    tags: ['Next.js', 'React', 'Supabase', 'PostgreSQL'],
  },
  {
    id: 'belvo',
    role: 'Full Stack Developer Intern',
    company: 'BELVO',
    period: 'Jun 2025 — Sep 2026',
    place: 'Remote',
    summary:
      'Backend and frontend work on an education-management SaaS serving 100+ clients — APIs, performance, testing and the company website.',
    stats: [
      { value: '15+', label: 'REST APIs built' },
      { value: '85%', label: 'Test coverage' },
      { value: '−60%', label: 'Query time' },
      { value: '+45%', label: 'Page-load speed' },
    ],
    points: [
      'Developed 15+ REST APIs in Node.js / Express.js with Jest / Supertest suites — error rates down 30%, regression bugs down 40%.',
      'Optimized MongoDB schemas and aggregation pipelines and added Redis caching — query times down 60%, API latency down 35–50%.',
      'Rebuilt the Belvo website in React / TypeScript from Figma — page-load speed up 45%, client acquisition up 30%.',
      'Architected a frontend data-fetching abstraction layer, cutting integration rework by 25%.',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'React', 'TypeScript'],
  },
]

export const education = [
  {
    period: '2023 — 2027',
    title: 'B.E. Computer Science (AIML)',
    place: 'Paavai College of Engineering, Namakkal',
    detail: 'CGPA 8.0 / 10',
  },
  {
    period: '2021 — 2023',
    title: '12th Standard',
    place: 'Government Higher Secondary School, Hosur',
    detail: '71%',
  },
]

export const achievements = [
  {
    title: 'Top 5 — Sinthanai National Hackathon',
    detail: 'HackColab, recognised for system design.',
  },
]

export const stack = {
  Languages: ['Java', 'JavaScript', 'TypeScript', 'Python', 'C', 'C++', 'SQL', 'GraphQL', 'HTML', 'CSS'],
  Frontend: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap'],
  Backend: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs', 'ORM', 'Pandas'],
  Databases: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase', 'Firebase'],
  'DevOps & Tools': ['Docker', 'AWS', 'Zoho Catalyst', 'CI/CD', 'Git', 'Postman', 'IntelliJ'],
}

// Rotate every 6 s at the bottom of each page.
export const quotes = [
  { text: 'Talk is cheap. Show me the code.', by: 'Linus Torvalds' },
  { text: 'Simplicity is prerequisite for reliability.', by: 'Edsger W. Dijkstra' },
  {
    text: 'Programs must be written for people to read, and only incidentally for machines to execute.',
    by: 'Harold Abelson',
  },
  { text: 'Make it work, make it right, make it fast.', by: 'Kent Beck' },
]
