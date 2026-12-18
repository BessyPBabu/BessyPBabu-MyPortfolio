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
  resume: '/Bessy_P_Babu_Full_Stack_Developer_Resume.pdf',
  headshotAlt: 'Portrait of Bessy P Babu, Python full stack developer',
  workingAlt: 'Bessy P Babu working at a laptop',
  footer: '© 2026 Bessy P Babu',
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
  { value: '8,300+', label: 'automated tests' },
  { value: '200+', label: 'REST endpoints built' },
  { value: '4', label: 'person team led' },
  { value: '1', label: 'paper published' },
]

export const sections = {
  about: { num: '01', label: 'About', title: 'Complete products, end to end' },
  journey: { num: '02', label: 'Journey', title: 'How I got here' },
  projects: { num: '03', label: 'Projects', title: 'Selected work' },
  notes: { num: '04', label: 'Debugging', title: 'Hard bugs, and how I found them' },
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
    when: 'Oct – Dec 2026',
    title: 'Team Lead & Backend Developer, HireD (Brototype Buildathon 2026)',
    text: 'Led a 4-person team to the top 5 of 42 teams, building four connected products in six weeks across two phases, and presented in the finals.',
  },
  {
    when: '2026',
    title: 'CarbonSentry',
    text: 'Built and deployed CarbonSentry solo, an AI-powered supplier carbon compliance SaaS with 4,000+ automated tests.',
  },
  {
    when: '2024',
    title: 'Full Stack Web Development Program, Brototype, Kochi',
    text: 'Python, Django, React. Rebuilt my skills from the fundamentals up through hands-on projects and weekly technical reviews with senior developers.',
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
    subtitle: 'AI-Powered Supplier Carbon Compliance Platform',
    role: 'Solo developer',
    year: '2026',
    problem:
      'Companies must collect and verify emission certificates from hundreds of vendors for SEBI BRSR Core and EU CBAM reporting, usually by hand in spreadsheets. CarbonSentry lets vendors upload certificates and reports, has Gemini read and validate them, and gives compliance officers a review queue, live chat with vendors and audit-ready PDF reports.',
    highlights: [
      'Multi-tenant SaaS with 11 modules, per-organisation data isolation and 3 roles (Admin, Officer, Viewer) enforced on every API endpoint',
      'Invite-based onboarding with email OTP verification, OTP-secured vendor access links and a full audit trail',
      'LangChain + Gemini 2.5 Flash with Pydantic-validated structured outputs; every prompt and response stored in an AI audit log',
      'Low-confidence results go to a human review queue, and every decision is recorded with a reasoning trace',
      'Celery tasks with retries, backoff, time limits, acks_late and prefetch=1 for reliability',
      'Real-time officer–vendor chat over JWT-authenticated WebSockets (Django Channels and Redis)',
      'Vendor risk scoring, compliance dashboards, PDF reports in five formats with an approval workflow, and a carbon regulations knowledge hub',
      'Prometheus and Grafana monitoring of API and AI usage; 4,000+ automated tests (3,669 pytest, 525 Vitest)',
    ],
    stats: [
      { value: '11', label: 'modules' },
      { value: '4,000+', label: 'tests' },
      { value: '5–12 s', label: 'per document' },
    ],
    tech: ['Django 5.2', 'DRF', 'React 19', 'Vite', 'PostgreSQL', 'Celery', 'Redis', 'Django Channels', 'LangChain', 'Gemini', 'Prometheus', 'Grafana', 'Docker', 'Vercel', 'Render', 'Cloudflare R2'],
    links: [
      { label: 'Demo Video', href: 'https://carbonsentry.bessypbabu.online' },
      { label: 'GitHub', href: 'https://github.com/BessyPBabu/Carbonsentry-Main.git' },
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
          'Deployment diagram. A React and Vite frontend on Vercel calls a Django plus Daphne service on Render serving REST and WebSockets. Django uses PostgreSQL and Redis, a Celery worker on Render consumes tasks, media is stored on Cloudflare R2, and Prometheus and Grafana monitor API and AI usage.',
        layers: [
          { name: 'Frontend', nodes: [{ label: 'React + Vite', note: 'Vercel' }] },
          { name: 'App', nodes: [{ label: 'Django + Daphne', note: 'REST + WebSockets, Render' }, { label: 'Celery worker', note: 'Render' }] },
          { name: 'Data', nodes: [{ label: 'PostgreSQL' }, { label: 'Redis' }, { label: 'Cloudflare R2', note: 'media' }] },
          { name: 'Monitoring', nodes: [{ label: 'Prometheus' }, { label: 'Grafana', note: 'API and AI usage' }] },
        ],
        
        wide: true,
      },
    ],
  },
  {
    id: 'hired',
    title: 'HireD',
    subtitle: 'B2B Operations Platform',
    role: 'Team Lead & Backend Developer',
    year: 'Oct – Dec 2026 · Top 5 of 42 teams',
    problem:
      'A real client needed to move daily operations off phone calls and spreadsheets onto one platform. My team, Caffeine Coders, built four connected products in six weeks across two development phases in Brototype Buildathon 2026, reached the top 5 of 42 teams and presented in the finals.',
    highlights: [
      'Led a 4-person team (2 web, 1 mobile): planning, module ownership, API contracts agreed early so web and mobile could build in parallel, code reviews and the Git and PR workflow',
      'Backend as a modular monolith: 16 Django apps with strict layers (views, serializers, services, selectors, models), REST and WebSocket served from one ASGI server (Daphne)',
      'Critical rules enforced in PostgreSQL itself with constraints, triggers and row locks; append-only ledger and audit records, so a bug or a manual query cannot break them',
      'JWT refresh-token rotation with reuse detection, token versioning that ends every session instantly on REST and WebSocket alike, Argon2 hashing, hashed single-use invite and reset links, role- and region-scoped access',
      'Transactional email outbox: a failed send never loses data and a rolled-back action never sends mail; 10 scheduled Celery jobs, live WebSocket updates and Firebase push notifications',
      'Business values are admin-configurable, versioned with an effective date, a reason and an audit trail, so they change without a deployment',
      '4,200+ automated tests across the backend, both portals and the mobile app; wrote the architecture, API, database and workflow documentation',
      'AI-assisted development (Claude Code) that I directed and reviewed',
    ],
    stats: [
      { value: '200+', label: 'endpoints' },
      { value: '63', label: 'tables' },
      { value: '4,200+', label: 'tests' },
    ],
    tech: ['Django 5.2', 'DRF', 'PostgreSQL 16', 'Channels', 'Daphne', 'Celery', 'Redis', 'React 19', 'TypeScript', 'Tailwind CSS', 'Flutter', 'Riverpod', 'Firebase', 'Docker'],
    // Private repository under the client's ownership; architecture details available on request.
    links: [],
    diagrams: [
      {
        kind: 'layers',
        title: 'System',
        aria:
          'System diagram. An admin portal and a B2B partner portal in React and TypeScript, and an Android app in Flutter, call a Django REST API with 16 apps and over 200 endpoints, and Django Channels with 2 WebSocket endpoints, served by Daphne. These use PostgreSQL 16 with 63 tables, constraints and triggers, Celery with Redis for the email outbox and 10 scheduled jobs, and private file storage with short-lived signed links.',
        layers: [
          {
            name: 'Clients',
            nodes: [
              { label: 'Admin portal', note: 'React + TypeScript' },
              { label: 'B2B portal', note: 'React + TypeScript' },
              { label: 'Android app', note: 'Flutter' },
            ],
          },
          {
            name: 'API (Daphne, ASGI)',
            nodes: [
              { label: 'Django REST API', note: '16 apps, 200+ endpoints' },
              { label: 'Django Channels', note: '2 WebSocket endpoints' },
            ],
          },
          {
            name: 'Data and jobs',
            nodes: [
              { label: 'PostgreSQL 16', note: '63 tables, constraints, triggers' },
              { label: 'Celery + Redis', note: 'email outbox, 10 scheduled jobs' },
              { label: 'Private storage', note: 'short-lived signed links' },
            ],
          },
        ],
      },
      {
        kind: 'flow',
        layout: 'wrap',
        title: 'Safe writes under retries',
        aria:
          'Safe write flow. A request arrives, the idempotency key is checked, the row is locked, the change and an outbox row are written in one transaction, the transaction commits, and a Celery worker then sends the email with retries.',
        steps: [
          { label: 'Request' },
          { label: 'Idempotency key check' },
          { label: 'Row lock' },
          { label: 'Change + outbox row', note: 'one transaction' },
          { label: 'Commit' },
          { label: 'Celery sends email', note: 'with retries' },
        ],
        note: 'Double taps and retries change nothing twice; a rollback sends no mail',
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
    links: [
      { label: 'Demo Video', href: 'https://carbonsentry.bessypbabu.online' },
      { label: 'GitHub', href: 'https://github.com/BessyPBabu/audiobliss.git' },
    ],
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

// Three bug stories, one per project. Keep them short: what users saw, why it was hard, the fix, the lesson.
export const notes = [
  {
    project: 'CarbonSentry',
    title: 'Every vendor looked safe',
    saw: 'The risk dashboard showed every vendor as low risk, even vendors with rejected documents.',
    story:
      'There was no error and the numbers looked believable, which made it easy to miss. I traced the Celery pipeline step by step and found the risk score was calculated before the validation results were committed, so it always read stale data. I moved the calculation into the pipeline\'s completion and failure handlers, after the commit.',
    lesson: 'In async pipelines, check when data is committed, not just whether the code runs.',
  },
  {
    project: 'AudioBliss',
    title: 'Customers paid, but the money never arrived',
    saw: 'Orders looked paid in the store, but Razorpay payments stayed authorised and were never captured. Orders were also lost when a customer closed the browser right after paying.',
    story:
      'I found both while auditing my own payment code. The capture step was missing, and the order was confirmed only by the browser redirect. I added capture with signature verification and a wallet credit-back if fulfilment fails, plus a signature-verified, duplicate-safe webhook so the order is confirmed even if the browser closes.',
    lesson: 'A payment is done only when the server has captured and confirmed it.',
  },
  {
    project: 'HireD',
    title: 'The same request, twice',
    saw: 'On a slow mobile network, a double tap or an automatic retry can send the same action twice.',
    story:
      'Checks in application code pass for both requests when they arrive at the same moment, so they can\'t stop duplicates on their own. I designed this out in PostgreSQL itself: row locks, unique keys and idempotency keys, so the second request changes nothing.',
    lesson: 'Design for ordinary failures: retries, duplicates and simultaneous requests.',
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
    usedFor: '200+-endpoint API, real-time updates, background AI tasks, scheduled jobs',
  },
  {
    group: 'AI / LLM',
    items: ['LangChain', 'Gemini', 'Pydantic structured outputs', 'prompt design', 'human-in-the-loop'],
    usedFor: 'document validation pipeline with confidence scoring',
  },
  {
    group: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
    usedFor: 'role-based dashboards',
  },
  { group: 'Database', items: ['PostgreSQL'], usedFor: 'triggers, constraints, views, ledger tables' },
  {
    group: 'Testing',
    items: ['pytest', 'Vitest', 'Jest', 'React Testing Library'],
    usedFor: '8,300+ tests across projects',
  },
  {
    group: 'DevOps',
    items: ['Docker', 'Nginx', 'AWS EC2', 'Vercel', 'Render', 'Cloudflare R2', 'Prometheus', 'Grafana', 'Git'],
    usedFor: 'production deployment with HTTPS',
  },
]

export const learning = ['System design', 'DSA in Python']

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
