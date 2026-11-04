// All site text lives here. Edit freely; components only render this data.

export interface Link {
  label: string
  href: string
}

export interface DNode {
  label: string
  note?: string
}

export interface FlowStep extends DNode {
  parallel?: DNode[]
  branch?: DNode[]
}

export type Diagram =
  | { kind: 'flow'; layout: 'vertical' | 'wrap'; title: string; aria: string; steps: FlowStep[]; note?: string }
  | { kind: 'layers'; title: string; aria: string; layers: { name: string; nodes: DNode[] }[]; note?: string; wide?: boolean }

export interface Project {
  id: string
  title: string
  subtitle: string
  role: string
  year: string
  problem: string
  highlights: string[]
  stats: { value: string; label: string }[]
  tech: string[]
  links: Link[]
  diagrams: Diagram[]
}

export const site = {
  name: 'Bessy P Babu',
  title: 'Python Full Stack Developer · Django · DRF · React · LLM Integration',
  tagline: 'I build and deploy full-stack products with AI features, from database design to production.',
  location: 'Kochi, India · Open to roles in Kochi, Bengaluru, Trivandrum and remote',
  email: 'bessypbabu@gmail.com',
  github: 'https://github.com/BessyPBabu',
  linkedin: 'https://linkedin.com/in/bessypbabu',
  resume: '/Bessy_P_Babu_Resume.pdf',
  headshotAlt: 'Portrait of Bessy P Babu, Python full stack developer',
  workingAlt: 'Bessy P Babu working at a laptop',
  footer: '© 2026 Bessy P Babu · Built with React and Tailwind.',
}

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Projects', href: '#projects' },
  { label: 'Notes', href: '#notes' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const stats = [
  { value: '3', label: 'production-style projects' },
  { value: '2,600+', label: 'automated tests' },
  { value: '148', label: 'REST endpoints built' },
  { value: '4', label: 'person team led' },
  { value: '1', label: 'paper published' },
]

export const sections = {
  about: { num: '01', label: 'About', title: 'Complete products, end to end' },
  journey: { num: '02', label: 'Journey', title: 'How I got here' },
  projects: { num: '03', label: 'Projects', title: 'Selected work' },
  notes: { num: '04', label: 'Engineering Notes', title: 'Bugs I solved, and how' },
  process: { num: '05', label: 'How I Work', title: 'A process I repeat on every project' },
  skills: { num: '06', label: 'Skills', title: 'Tools, and where I used them' },
  beyond: { num: '07', label: 'Beyond Code', title: 'Years spent working with people' },
  research: { num: '08', label: 'Publication', title: 'Published work' },
  contact: { num: '09', label: 'Contact', title: "Let's build something reliable." },
}

export const about = {
  paragraphs: [
    "I'm a Python full stack developer who enjoys building complete products: designing the database, writing the API, building the interface and getting it running in production. Lately I've focused on integrating LLMs into real workflows, where reliability, cost and human review matter as much as the model.",
    "I learn by building. I'm curious about system design, AI engineering and anything that makes software more reliable, and I'm always ready to pick up a new tool when the problem needs it.",
  ],
  facts: [
    { label: 'Based in', value: 'Kochi, India' },
    { label: 'Open to', value: 'Kochi, Bengaluru, Trivandrum and remote' },
    { label: 'Focus', value: 'Django, DRF, React, LLM integration' },
    { label: 'Education', value: 'B.Tech CSE, APJ Abdul Kalam Technological University' },
    { label: 'Published', value: 'IJISCS Vol. 8 No. 2 (2019)' },
  ],
}

// Newest first.
export const journey = [
  {
    when: 'Oct 2026',
    title: 'Team Lead & Backend Developer, HireD (Brototype Buildathon)',
    text: 'Led a 4-person team to deliver every P0 requirement of a 3-app product in 4 weeks.',
  },
  {
    when: '2026',
    title: 'CarbonSentry',
    text: 'Built and deployed CarbonSentry solo, an AI-powered carbon compliance SaaS, live on AWS.',
  },
  {
    when: '2024',
    title: 'Full Stack Web Development Program, Brototype, Kochi',
    text: 'Python, Django, React. Rebuilt my skills from the fundamentals up through hands-on projects, weekly technical reviews with senior developers, and interaction sessions with the CEO on how the software industry works.',
  },
  {
    when: '2020–2023',
    title: 'Supporting my family through the pandemic',
    text: 'COVID-19 froze fresher hiring just as I was starting my career. I worked to support my family, including as a study-abroad career consultant and in customer service. Those years taught me to listen to people, manage customer expectations and explain complex choices clearly, skills I now use when presenting my work in technical reviews and leading a development team.',
  },
  {
    when: '2019',
    title: 'Paper published',
    text: 'Published a paper on phishing detection (IJISCS, Vol. 8 No. 2).',
  },
  {
    when: '2015–2019',
    title: 'B.Tech in Computer Science and Engineering',
    text: 'APJ Abdul Kalam Technological University.',
  },
]

export const projects: Project[] = [
  {
    id: 'carbonsentry',
    title: 'CarbonSentry',
    subtitle: 'AI Supply-Chain Carbon Compliance SaaS',
    role: 'Solo developer',
    year: '2026',
    problem:
      'Companies must collect and verify emission certificates from hundreds of vendors for SEBI BRSR Core and EU CBAM reporting, usually by hand in spreadsheets.',
    highlights: [
      '11 modules with per-organisation data isolation and 3 roles enforced on every API endpoint',
      'LangChain + Gemini 2.5 Flash with Pydantic-validated structured outputs; every prompt and response stored in an AI audit log',
      'Celery tasks with retries, backoff, time limits, acks_late and prefetch=1 for reliability',
      'Real-time officer–vendor chat over JWT-authenticated WebSockets',
    ],
    stats: [
      { value: '11', label: 'modules' },
      { value: '271', label: 'tests' },
      { value: '5–12 s', label: 'per document' },
    ],
    tech: ['Django', 'DRF', 'React', 'PostgreSQL', 'Celery', 'Redis', 'Django Channels', 'LangChain', 'Gemini', 'Docker', 'AWS EC2'],
    links: [
      { label: 'Live demo', href: 'https://carbonsentry.bessypbabu.online' },
      { label: 'GitHub', href: 'https://github.com/BessyPBabu/Carbonsentry-backend' },
    ],
    diagrams: [
      {
        kind: 'flow',
        layout: 'vertical',
        title: 'AI validation pipeline',
        aria:
          'AI validation pipeline. Upload, then an input gate that rejects bad files in under one second at zero API cost. Then a relevance classifier and an authenticity analyser run in parallel, followed by metadata extraction and a weighted confidence score of 30 percent relevance, 30 percent authenticity and 40 percent extraction. The document is then either auto-approved or sent to a human review queue, and the vendor risk score is recalculated.',
        steps: [
          { label: 'Upload' },
          { label: 'Input gate', note: 'MIME sniffing, entropy check; rejects bad files in under 1 s at zero API cost' },
          { label: 'In parallel', parallel: [{ label: 'Relevance classifier' }, { label: 'Authenticity analyser' }] },
          { label: 'Metadata extraction' },
          { label: 'Weighted confidence', note: '30% relevance · 30% authenticity · 40% extraction' },
          { label: 'Decision', branch: [{ label: 'Auto-approve' }, { label: 'Human review queue' }] },
          { label: 'Risk score recalculation' },
        ],
      },
      {
        kind: 'layers',
        title: 'Deployment',
        aria:
          'Deployment diagram. An Nginx reverse proxy fronts a React frontend and a Django plus Daphne service serving REST and WebSockets. Django uses PostgreSQL and Redis, and a Celery worker consumes tasks. Six Docker Compose services on AWS EC2 with HTTPS.',
        layers: [
          { name: 'Edge', nodes: [{ label: 'Nginx reverse proxy' }] },
          { name: 'App', nodes: [{ label: 'React frontend' }, { label: 'Django + Daphne', note: 'REST + WebSockets' }] },
          { name: 'Data', nodes: [{ label: 'PostgreSQL' }, { label: 'Redis' }] },
          { name: 'Workers', nodes: [{ label: 'Celery worker' }] },
        ],
        note: '6 Docker Compose services on AWS EC2 with HTTPS',
        wide: true,
      },
    ],
  },
  {
    id: 'hired',
    title: 'HireD',
    subtitle: 'B2B Driver-Hire and Dispatch Platform',
    role: 'Team Lead & Backend Developer',
    year: 'Oct 2026',
    problem:
      'Partner companies need verified drivers for trips, with transparent tracking, fair driver pay and month-end billing they can trust.',
    highlights: [
      'Led a 4-person team (2 React, 1 Flutter); split work into modules, set the Git and PR workflow, wrote the architecture, API and database documentation',
      'Money rules enforced in the database: exactly-once payouts, append-only wallet ledger and audit log',
      'JWT refresh-token rotation with reuse detection, Argon2 hashing, partner data isolation, 120-second signed links for private files',
      'AI-assisted development (Claude Code) that I directed and reviewed',
    ],
    stats: [
      { value: '148', label: 'endpoints' },
      { value: '28', label: 'tables' },
      { value: '2,313', label: 'backend tests' },
    ],
    tech: ['Django 5.2', 'DRF', 'PostgreSQL 16', 'Channels', 'Celery', 'Redis', 'React 19', 'Flutter'],
    links: [{ label: 'GitHub', href: 'https://github.com/Buildathon-HireD-Brototype-2026/Caffeine-Coders' }],
    diagrams: [
      {
        kind: 'layers',
        title: 'System',
        aria:
          'System diagram. An admin portal and a partner portal in React and a Flutter driver app call a Django REST API with 14 apps and 148 endpoints, and Django Channels for live tracking and notifications. These use PostgreSQL 16 with 28 tables, triggers and constraints, and Celery with Redis for an email outbox with retry.',
        layers: [
          { name: 'Clients', nodes: [{ label: 'Admin portal', note: 'React' }, { label: 'Partner portal', note: 'React' }, { label: 'Driver app', note: 'Flutter' }] },
          {
            name: 'API',
            nodes: [
              { label: 'Django REST API', note: '14 apps, 148 endpoints' },
              { label: 'Django Channels', note: 'live tracking, notifications' },
            ],
          },
          {
            name: 'Data and jobs',
            nodes: [
              { label: 'PostgreSQL 16', note: '28 tables, triggers, constraints' },
              { label: 'Celery + Redis', note: 'email outbox with retry' },
            ],
          },
        ],
      },
      {
        kind: 'flow',
        layout: 'wrap',
        title: 'Order to payout',
        aria:
          'Order lifecycle. Order, accepted, trip assigned, trip running, closed, payout credited once, month-end statement, two-admin verification.',
        steps: [
          { label: 'Order' },
          { label: 'Accepted' },
          { label: 'Trip assigned' },
          { label: 'Trip running' },
          { label: 'Closed' },
          { label: 'Payout credited once' },
          { label: 'Month-end statement' },
          { label: 'Two-admin verification' },
        ],
      },
    ],
  },
  {
    id: 'audiobliss',
    title: 'AudioBliss',
    subtitle: 'Headphone E-Commerce Platform',
    role: 'Solo developer',
    year: '2024, hardened 2026',
    problem: 'A full online store needs payments that never lose money or stock, even when customers close the browser mid-payment.',
    highlights: [
      '7 Django apps plus a services layer that keeps business logic out of views',
      '4 payment modes: Razorpay, wallet, Cash on Delivery, split wallet + Razorpay',
      'Audited the codebase and fixed a password-reset account takeover and payments that were authorised but never captured',
    ],
    stats: [
      { value: '7', label: 'apps' },
      { value: '4', label: 'payment modes' },
      { value: '100+', label: 'tests' },
    ],
    tech: ['Django 5', 'PostgreSQL', 'Bootstrap', 'jQuery', 'Razorpay'],
    // TODO: add the GitHub link, e.g. { label: 'GitHub', href: 'https://github.com/BessyPBabu/...' }
    links: [],
    diagrams: [
      {
        kind: 'flow',
        layout: 'wrap',
        title: 'Payment flow',
        aria:
          'Payment flow. Checkout, stock locked, Razorpay order, payment, signature verification, capture, order confirmed. In split payments the wallet is charged only after Razorpay succeeds.',
        steps: [
          { label: 'Checkout' },
          { label: 'Stock locked' },
          { label: 'Razorpay order' },
          { label: 'Payment' },
          { label: 'Signature verification' },
          { label: 'Capture' },
          { label: 'Order confirmed' },
        ],
        note: 'Split payment: wallet charged only after Razorpay succeeds',
      },
      {
        kind: 'flow',
        layout: 'wrap',
        title: 'Webhook path',
        aria:
          'Webhook path. Browser closed, then a signature-verified, duplicate-safe webhook, then order confirmed.',
        steps: [
          { label: 'Browser closed' },
          { label: 'Webhook', note: 'signature-verified, duplicate-safe' },
          { label: 'Order confirmed' },
        ],
      },
    ],
  },
]

export const notes = [
  {
    project: 'CarbonSentry',
    problem: 'Every vendor showed "low" risk.',
    cause: "Risk was calculated before validation statuses were committed.",
    fix: "Moved the calculation after commit, into the pipeline's completion and failure handlers.",
  },
  {
    project: 'CarbonSentry',
    problem: 'Reports showed zero document counts.',
    cause: 'The compliance engine used short keys while the PDF exporter and UI expected long keys.',
    fix: 'Aligned one data contract across backend, PDF and UI.',
  },
  {
    project: 'CarbonSentry',
    problem: 'Valid 0 confidence scores were replaced by defaults.',
    cause: 'Falsy-zero checks.',
    fix: 'Switched to explicit None checks with regression tests.',
  },
  {
    project: 'CarbonSentry',
    problem: 'Nginx 502 errors after container rebuilds.',
    cause: 'Stale Docker DNS.',
    fix: 'Fixed upstream resolution and WebSocket proxying.',
  },
  {
    project: 'CarbonSentry',
    problem: 'Monitoring blind spot.',
    cause: 'AI metrics were recorded in the Celery worker but Prometheus scraped only the web container.',
    fix: 'Added a worker metrics endpoint and org-scoped metrics.',
  },
  {
    project: 'AudioBliss',
    problem: 'Payments authorised but never captured.',
    cause: 'Missing capture step.',
    fix: 'Added capture with signature verification and wallet credit-back if fulfilment fails.',
  },
  {
    project: 'AudioBliss',
    problem: 'Orders lost when customers closed the browser after paying.',
    fix: 'Added a signature-verified, duplicate-safe Razorpay webhook.',
  },
  {
    project: 'HireD',
    problem: 'Risk of paying a driver twice.',
    fix: 'Enforced exactly-once payout with database constraints and triggers.',
  },
]

export const process = [
  { title: 'Understand', text: 'Read the requirements and ask the questions that change the design.' },
  { title: 'Model the data', text: 'Normalised schema, constraints in the database, not only in code.' },
  { title: 'Build the API', text: 'Clear contracts, role checks on every endpoint.' },
  { title: 'Test', text: 'Regression tests for every bug I fix.' },
  { title: 'Ship', text: 'Docker, Nginx, HTTPS, environment-based config.' },
  { title: 'Observe', text: 'Logs, audit trails and metrics to catch problems early.' },
]

export const skills = [
  {
    group: 'Backend',
    items: ['Python', 'Django', 'DRF', 'Channels', 'Celery', 'Redis', 'JWT', 'RBAC', 'multi-tenancy'],
    usedFor: '148-endpoint API, real-time tracking, background AI tasks',
  },
  {
    group: 'AI / LLM',
    items: ['LangChain', 'Gemini', 'Pydantic structured outputs', 'prompt design', 'human-in-the-loop'],
    usedFor: 'document validation pipeline with confidence scoring',
  },
  {
    group: 'Frontend',
    items: ['React', 'TypeScript basics', 'JavaScript', 'Tailwind CSS'],
    usedFor: 'role-based dashboards',
  },
  { group: 'Database', items: ['PostgreSQL'], usedFor: 'triggers, constraints, views, ledger tables' },
  {
    group: 'Testing',
    items: ['pytest', 'Jest', 'React Testing Library'],
    usedFor: '2,600+ tests across projects',
  },
  {
    group: 'DevOps',
    items: ['Docker', 'Nginx', 'AWS EC2', 'Vercel', 'Render', 'Git'],
    usedFor: 'production deployment with HTTPS',
  },
]

export const learning = ['System design', 'DSA in Python', 'Prometheus & Grafana']

export const beyond = {
  text: 'Before returning to tech, I spent three years working directly with people: guiding students through study-abroad decisions and handling customer service. It taught me to listen first, manage expectations and explain things simply. As a developer, that shows up in how I write documentation, lead a team, and explain my design decisions to senior developers in code reviews.',
  tags: ['Customer management', 'Technical communication', 'Team leadership', 'Documentation'],
}

export const research = {
  title: 'Phishing Espial Using Machine Learning with Wrapper Integrant Selection and Google Classification',
  venue: 'IJISCS Vol. 8 No. 2, 2019',
  summary: 'Wrapper-based feature selection; SVM gave the highest accuracy.',
  // TODO: paste the DOI URL, e.g. 'https://doi.org/...'
  link: 'https://www.warse.org/IJISCS/static/pdf/file/ijiscs24822019.pdf',
}

export const contact = {
  open: 'Open to roles in Kochi, Bengaluru, Trivandrum and remote.',
}
