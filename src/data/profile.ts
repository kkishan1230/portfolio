export type RoleLens = 'all' | 'backend' | 'security';

export interface SkillItem {
  name: string;
  note?: string;
  lenses: RoleLens[];
  exposure?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  lenses: RoleLens[];
  skills: SkillItem[];
}

export interface ExperienceBullet {
  id: string;
  text: string;
  lenses: RoleLens[];
  tag: string;
  architectureId?: ArchitectureId;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  domain: string;
  summary: string;
  bullets: ExperienceBullet[];
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  stack: string[];
  lenses: RoleLens[];
  statusLabel: string;
  isPrototype?: boolean;
  bullets: {
    text: string;
    lenses: RoleLens[];
  }[];
  architectureId?: ArchitectureId;
}

export type ArchitectureId = 'popkittie-ezgift' | 'auth-hardening' | 'query-pagination';

export interface ArchitectureStep {
  order: number;
  layer: string;
  title: string;
  detail: string;
  tech: string[];
  variant?: 'default' | 'security' | 'data' | 'external';
}

export interface ArchitectureBranch {
  title: string;
  trigger: string;
  steps: {
    label: string;
    detail: string;
  }[];
}

export interface ArchitectureFlow {
  id: ArchitectureId;
  title: string;
  subtitle: string;
  context: string;
  lenses: RoleLens[];
  primaryFlowLabel: string;
  steps: ArchitectureStep[];
  branches: ArchitectureBranch[];
  designNotes: string[];
}

export interface TimelineStage {
  id: string;
  period: string;
  role: string;
  company: string;
  locationLabel: string;
  phase: string;
  coreFocus: string[];
  mindsetBridgeTitle: string;
  mindsetBridgeText: string;
  highlights: string[];
}

export const candidate = {
  fullName: 'Kishan Kumar',
  title: 'Backend Engineer — Node.js & NestJS | Open to Remote',
  shortRole: 'Backend Engineer',
  primaryStackLabel: 'Node.js & NestJS',
  location: 'Open to Remote / Location-flexible',
  locationNote: 'No specific city restriction',
  email: 'Kkishan1230@gmail.com',
  phone: '+91 7696359368',
  linkedIn: 'https://www.linkedin.com/in/kkishan1230',
  gitHub: 'https://github.com/kkishan1230',
  cvPath: '/cv/kishan_kumar_cv.pdf',
  cvDownloadName: 'Kishan_Kumar_CV.pdf',
  summary:
    'Backend Engineer with 4+ years of experience building scalable web applications and APIs using Node.js, NestJS, TypeScript, PostgreSQL, and MongoDB (MERN stack). Experienced in optimizing database queries with TypeORM and Prisma, implementing scroll-based pagination, integrating Stripe payments and Twilio messaging, and hardening APIs with JWT rotation/revocation, RBAC, and Zod/DTO validation. Brings an earlier 3-year foundation in Mechanical Quality Assurance (2018–2021), translating precision, root-cause analysis, and defect prevention directly into reliable software engineering.',
} as const;

export const roleLensOptions: { value: RoleLens; label: string; description: string }[] = [
  {
    value: 'all',
    label: 'All / Full-Stack Context',
    description: 'Complete verified experience across backend engineering, security hardening, integrations, and frontend exposure.',
  },
  {
    value: 'backend',
    label: 'Backend',
    description: 'Prioritizes Node.js, NestJS, database query optimization, cursor pagination, Stripe payments, and Twilio workflows.',
  },
  {
    value: 'security',
    label: 'Security',
    description: 'Prioritizes JWT refresh token rotation & revocation, RBAC, DTO/Zod schema validation, and Burp Suite HTTP analysis.',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend-languages',
    title: 'Backend & Languages',
    description: 'Core runtime, server frameworks, and typed API engineering.',
    lenses: ['all', 'backend'],
    skills: [
      { name: 'Node.js', lenses: ['all', 'backend'] },
      { name: 'NestJS', lenses: ['all', 'backend', 'security'] },
      { name: 'Express.js', lenses: ['all', 'backend'] },
      { name: 'TypeScript', lenses: ['all', 'backend', 'security'] },
      { name: 'JavaScript', lenses: ['all', 'backend'] },
      { name: 'REST APIs', lenses: ['all', 'backend', 'security'] },
    ],
  },
  {
    id: 'databases-orms',
    title: 'Databases & ORMs',
    description: 'Relational and document modeling, query tuning, and efficient large-dataset reads.',
    lenses: ['all', 'backend'],
    skills: [
      { name: 'PostgreSQL', lenses: ['all', 'backend'] },
      { name: 'MongoDB', lenses: ['all', 'backend'] },
      { name: 'TypeORM', lenses: ['all', 'backend'] },
      { name: 'Prisma ORM', lenses: ['all', 'backend'] },
      { name: 'Mongoose', lenses: ['all', 'backend'] },
      { name: 'Query Builder Optimization', lenses: ['all', 'backend'] },
      { name: 'Cursor / Scroll-Based Pagination', lenses: ['all', 'backend'] },
    ],
  },
  {
    id: 'auth-security',
    title: 'Auth & Web Security',
    description: 'Token lifecycle hygiene, authorization boundaries, schema validation, and traffic inspection.',
    lenses: ['all', 'security'],
    skills: [
      { name: 'JWT (Refresh Token Rotation & Revocation)', lenses: ['all', 'security', 'backend'] },
      { name: 'Role-Based Access Control (RBAC)', lenses: ['all', 'security'] },
      { name: 'DTOs', lenses: ['all', 'security', 'backend'] },
      { name: 'Zod Schema Validation', lenses: ['all', 'security', 'backend'] },
      {
        name: 'Burp Suite',
        note: 'HTTP request interception and analysis',
        lenses: ['all', 'security'],
      },
    ],
  },
  {
    id: 'integrations-messaging',
    title: 'Integrations & Messaging',
    description: 'External payment flows and transactional communication channels.',
    lenses: ['all', 'backend'],
    skills: [
      {
        name: 'Stripe Payments',
        note: 'Including MCP integration in Google Antigravity IDE with NestJS',
        lenses: ['all', 'backend'],
      },
      {
        name: 'Twilio (Email & SMS)',
        note: 'OTP, verification, updates, promotional messaging',
        lenses: ['all', 'backend'],
      },
    ],
  },
  {
    id: 'frontend-exposure',
    title: 'Frontend & Exposure',
    description: 'Working frontend familiarity alongside clearly scoped training and prototype areas.',
    lenses: ['all'],
    skills: [
      { name: 'React.js', lenses: ['all'] },
      { name: 'Git / GitHub', lenses: ['all', 'backend', 'security'] },
      {
        name: 'Redis & BullMQ',
        note: 'Training completed / foundational knowledge',
        lenses: ['all', 'backend'],
        exposure: true,
      },
      {
        name: 'React Native',
        note: 'Basic / AI-assisted mobile prototyping',
        lenses: ['all'],
        exposure: true,
      },
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'ct-solutions',
    role: 'Software Development Engineer',
    company: 'CT Solutions Private Limited',
    period: 'Nov 2022 – Dec 2026',
    domain: 'Backend & API Security Engineering',
    summary:
      'Built and maintained scalable Node.js/NestJS backend services, relational & document query paths, payment/messaging workflows, and hardened API authentication.',
    bullets: [
      {
        id: 'ct-1',
        text: 'Developed and maintained backend services and RESTful APIs using Node.js, NestJS, Express.js, PostgreSQL, and MongoDB.',
        lenses: ['all', 'backend'],
        tag: 'Core Backend',
      },
      {
        id: 'ct-2',
        text: 'Reduced API latency and improved UI responsiveness by writing optimized database queries using Query Builder in TypeORM and Prisma ORM.',
        lenses: ['all', 'backend'],
        tag: 'Query Optimization',
        architectureId: 'query-pagination',
      },
      {
        id: 'ct-3',
        text: 'Implemented scroll-based (cursor) pagination to efficiently retrieve large datasets and improve overall application performance.',
        lenses: ['all', 'backend'],
        tag: 'Pagination',
        architectureId: 'query-pagination',
      },
      {
        id: 'ct-4',
        text: 'Built secure token-based authentication featuring JWT access and refresh token rotation with revocation, along with Role-Based Access Control (RBAC).',
        lenses: ['all', 'security', 'backend'],
        tag: 'Auth & RBAC',
        architectureId: 'auth-hardening',
      },
      {
        id: 'ct-5',
        text: 'Enforced strict request and payload validation across endpoints using DTOs and Zod schemas.',
        lenses: ['all', 'security', 'backend'],
        tag: 'Validation',
        architectureId: 'auth-hardening',
      },
      {
        id: 'ct-6',
        text: 'Integrated Stripe payments into NestJS applications, utilizing MCP within Google Antigravity IDE to streamline the integration.',
        lenses: ['all', 'backend'],
        tag: 'Payments',
        architectureId: 'popkittie-ezgift',
      },
      {
        id: 'ct-7',
        text: 'Integrated Twilio for both email and SMS workflows, supporting OTP/verification, event updates, and promotional communications.',
        lenses: ['all', 'backend'],
        tag: 'Messaging',
        architectureId: 'popkittie-ezgift',
      },
      {
        id: 'ct-8',
        text: 'Intercepted and analyzed HTTP requests with Burp Suite to inspect API behavior and strengthen web security posture.',
        lenses: ['all', 'security'],
        tag: 'AppSec',
        architectureId: 'auth-hardening',
      },
    ],
  },
  {
    id: 'pd-steels',
    role: 'Quality Assurance Engineer (Mechanical)',
    company: 'PD Steels',
    period: '2018 – 2021',
    domain: 'Manufacturing Quality Assurance',
    summary:
      'Foundation in systematic inspection, tolerance verification, and defect prevention that carries directly into reliable API engineering.',
    bullets: [
      {
        id: 'pd-1',
        text: 'Conducted quality assurance inspections and verification for mechanical parts in a manufacturing environment.',
        lenses: ['all', 'security'],
        tag: 'Verification',
      },
      {
        id: 'pd-2',
        text: 'Applied structured root-cause analysis, specification checks, and defect-prevention workflows—building a reliability mindset that underpins backend debugging and edge-case handling.',
        lenses: ['all', 'backend', 'security'],
        tag: 'Reliability Mindset',
      },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'popkittie-ezgift',
    name: 'Popkittie & EZ-Gift',
    subtitle: 'Collaborative Event & Contribution Backends',
    stack: ['React.js', 'NestJS', 'PostgreSQL', 'JWT', 'Stripe', 'Twilio'],
    lenses: ['all', 'backend', 'security'],
    statusLabel: 'Production Backend Experience',
    architectureId: 'popkittie-ezgift',
    bullets: [
      {
        text: 'Engineered the backend for collaborative event platforms enabling users to create events (such as birthdays), share them with groups, collect contributions, and share memories.',
        lenses: ['all', 'backend'],
      },
      {
        text: 'Implemented JWT-based user authentication, Stripe payment flows, and Twilio email/SMS messaging for OTP verification, updates, and promotional alerts.',
        lenses: ['all', 'backend', 'security'],
      },
    ],
  },
  {
    id: 'clicklikeme',
    name: 'ClickLikeMe',
    subtitle: 'Side Project — Mobile App Prototype',
    stack: ['React Native', 'AI-Assisted Development'],
    lenses: ['all'],
    statusLabel: 'Prototype',
    isPrototype: true,
    bullets: [
      {
        text: 'Built a mobile application prototype using React Native and AI-assisted development workflows (scoped clearly as a prototype).',
        lenses: ['all'],
      },
    ],
  },
];

export const education = {
  degree: 'Bachelor of Technology (B.Tech) in Mechanical Engineering',
  institution: 'Punjab Technical University',
  period: '2014 – 2018',
};

export const timelineStages: TimelineStage[] = [
  {
    id: 'stage-education',
    period: '2014 – 2018',
    role: 'B.Tech in Mechanical Engineering',
    company: 'Punjab Technical University',
    locationLabel: 'Academic Foundation',
    phase: '01 · Systems Thinking',
    coreFocus: ['Engineering fundamentals', 'Tolerances & specifications', 'Structured problem decomposition'],
    mindsetBridgeTitle: 'From physical systems to software architecture',
    mindsetBridgeText:
      'Mechanical engineering trained a habit of checking constraints, tolerances, and failure modes before building—the same discipline behind clean schemas, API contracts, and predictable data flows.',
    highlights: [
      'Bachelor of Technology (B.Tech) in Mechanical Engineering (2014 – 2018).',
      'Established analytical discipline for diagnosing systemic problems rather than patching symptoms.',
    ],
  },
  {
    id: 'stage-qa',
    period: '2018 – 2021',
    role: 'Quality Assurance Engineer (Mechanical)',
    company: 'PD Steels',
    locationLabel: 'Manufacturing QA',
    phase: '02 · Verification & Defect Prevention',
    coreFocus: ['QA inspections', 'Specification checks', 'Root-cause analysis', 'Defect prevention'],
    mindsetBridgeTitle: 'Why QA makes a stronger backend engineer',
    mindsetBridgeText:
      'Three years of verifying real-world tolerances built an instinct to ask "what breaks on the edge case?"—translating directly into DTO/Zod payload validation, token revocation checks, and Burp Suite traffic inspection.',
    highlights: [
      'Conducted quality assurance inspections and verification for mechanical parts in a manufacturing environment.',
      'Applied structured root-cause analysis, specification checks, and defect-prevention workflows.',
    ],
  },
  {
    id: 'stage-backend',
    period: 'Nov 2022 – Dec 2026',
    role: 'Software Development Engineer',
    company: 'CT Solutions Private Limited',
    locationLabel: 'Backend & Security Engineering',
    phase: '03 · Scalable APIs & Hardening',
    coreFocus: ['Node.js & NestJS', 'PostgreSQL & MongoDB', 'JWT Rotation & RBAC', 'Stripe & Twilio', 'Burp Suite'],
    mindsetBridgeTitle: 'Production backend delivery with a QA safety net',
    mindsetBridgeText:
      'Applies that defect-prevention mindset directly to backend services: optimizing TypeORM/Prisma queries, implementing cursor pagination, hardening auth with rotating refresh tokens and RBAC, and inspecting live HTTP traffic.',
    highlights: [
      'Built and maintained RESTful APIs with Node.js, NestJS, Express.js, PostgreSQL, and MongoDB.',
      'Reduced API latency with TypeORM/Prisma Query Builder optimization and scroll-based (cursor) pagination.',
      'Hardened endpoints with JWT refresh token rotation/revocation, RBAC, DTOs/Zod validation, and Burp Suite analysis.',
      'Integrated Stripe payments (using MCP within Google Antigravity IDE) and Twilio email/SMS workflows.',
    ],
  },
];

export const architectureFlows: Record<ArchitectureId, ArchitectureFlow> = {
  'popkittie-ezgift': {
    id: 'popkittie-ezgift',
    title: 'Popkittie & EZ-Gift Backend Flow',
    subtitle: 'Collaborative event creation, contributions, payments & notifications',
    context:
      'Illustrates the representative NestJS request pipeline for Popkittie & EZ-Gift—connecting authenticated users, event contributions, Stripe payments, and Twilio messaging.',
    lenses: ['all', 'backend', 'security'],
    primaryFlowLabel: 'Core Contribution & Event Request Lifecycle',
    steps: [
      {
        order: 1,
        layer: 'Client',
        title: 'React.js Event Client',
        detail: 'Sends authenticated REST request with Bearer access token for event creation, group invite, or contribution action.',
        tech: ['React.js', 'REST API', 'HTTPS'],
        variant: 'default',
      },
      {
        order: 2,
        layer: 'Auth & Guard',
        title: 'NestJS Guard & RBAC Check',
        detail: 'Validates JWT access token signature/expiration and verifies role/ownership permissions before executing handler logic.',
        tech: ['NestJS Guard', 'JWT', 'RBAC'],
        variant: 'security',
      },
      {
        order: 3,
        layer: 'Validation',
        title: 'DTO / Zod Schema Boundary',
        detail: 'Parses and validates incoming payloads (event metadata, contributor details, amounts) to reject malformed requests early.',
        tech: ['DTOs', 'Zod'],
        variant: 'security',
      },
      {
        order: 4,
        layer: 'Service & Data',
        title: 'Query Builder → PostgreSQL',
        detail: 'Executes scoped relational queries via TypeORM / Prisma Query Builder for events, group memberships, contributions, and shared memories.',
        tech: ['NestJS Service', 'TypeORM / Prisma', 'PostgreSQL'],
        variant: 'data',
      },
      {
        order: 5,
        layer: 'Integrations',
        title: 'Stripe & Twilio Dispatch',
        detail: 'Coordinates Stripe contribution payment flows and sends Twilio OTP, verification, event updates, or promotional notifications.',
        tech: ['Stripe', 'MCP in Antigravity IDE', 'Twilio Email & SMS'],
        variant: 'external',
      },
    ],
    branches: [
      {
        title: 'Stripe Payment & Webhook Flow',
        trigger: 'Contribution checkout initiated or payment event emitted by Stripe',
        steps: [
          { label: 'Create Payment Intent / Session', detail: 'NestJS service initiates payment flow with Stripe (streamlined via MCP in Google Antigravity IDE).' },
          { label: 'Webhook Signature Verification', detail: 'Verifies incoming Stripe webhook payload before updating contribution status in PostgreSQL.' },
          { label: 'State Reconciliation', detail: 'Records finalized contribution state and triggers confirmation alerts to event participants.' },
        ],
      },
      {
        title: 'Twilio OTP & Event Notification Flow',
        trigger: 'Account verification, event update, or promotional alert',
        steps: [
          { label: 'Template & Channel Selection', detail: 'Routes message through Twilio SMS or Email based on verification or notification workflow.' },
          { label: 'OTP / Verification Dispatch', detail: 'Delivers time-bound codes for user verification prior to protected event actions.' },
          { label: 'Group Event Updates', detail: 'Notifies contributors and invitees about activity, reminders, and promotional alerts.' },
        ],
      },
    ],
    designNotes: [
      'Separating Guard/RBAC and DTO/Zod validation keeps NestJS service handlers focused on domain logic.',
      'External integrations (Stripe, Twilio) are isolated behind dedicated service boundaries for maintainability and debugging.',
      'Note: Diagram represents the verified architecture concepts from the CT Solutions Private Limited & Popkittie/EZ-Gift stack without inventing internal deployment numbers.',
    ],
  },
  'auth-hardening': {
    id: 'auth-hardening',
    title: 'Auth Hardening & API Inspection',
    subtitle: 'JWT refresh token rotation, revocation, RBAC & Burp Suite analysis',
    context:
      'Step-by-step view of how authentication, authorization, input validation, and manual HTTP traffic inspection work together to defend REST endpoints.',
    lenses: ['all', 'security'],
    primaryFlowLabel: 'Protected Request & Token Rotation Lifecycle',
    steps: [
      {
        order: 1,
        layer: 'Client',
        title: 'Authenticated API Request',
        detail: 'Client presents short-lived JWT access token on API calls; presents refresh token only on the rotation endpoint when expired.',
        tech: ['HTTP Headers', 'JWT'],
        variant: 'default',
      },
      {
        order: 2,
        layer: 'Token Hygiene',
        title: 'Access Check / Refresh Rotation',
        detail: 'On refresh, verifies the presented refresh token is active (not revoked or reused), revokes the old token, and issues a fresh access + refresh pair.',
        tech: ['JWT Rotation', 'Revocation Store'],
        variant: 'security',
      },
      {
        order: 3,
        layer: 'Authorization',
        title: 'Role-Based Access Control (RBAC)',
        detail: 'Enforces least-privilege access at route boundaries so authenticated users can only invoke permitted operations.',
        tech: ['NestJS Guards', 'RBAC Policies'],
        variant: 'security',
      },
      {
        order: 4,
        layer: 'Input Boundary',
        title: 'Strict DTO & Zod Validation',
        detail: 'Validates payload shape, types, and constraints before reaching controllers or database queries—preventing unexpected fields.',
        tech: ['DTOs', 'Zod Schema Validation'],
        variant: 'security',
      },
      {
        order: 5,
        layer: 'AppSec Review',
        title: 'Burp Suite Traffic Inspection',
        detail: 'HTTP requests and responses are intercepted and analyzed in Burp Suite to inspect headers, token handling, and endpoint behavior under modified payloads.',
        tech: ['Burp Suite', 'HTTP Analysis'],
        variant: 'external',
      },
    ],
    branches: [
      {
        title: 'Revocation & Token Reuse Defense',
        trigger: 'User logs out or a previously rotated refresh token is replayed',
        steps: [
          { label: 'Logout Revocation', detail: 'Invalidates the active refresh token record so subsequent refresh attempts fail immediately.' },
          { label: 'Reuse Detection Check', detail: 'Rejects revoked refresh tokens during rotation instead of minting new session tokens.' },
        ],
      },
      {
        title: 'Burp Suite Verification Pass',
        trigger: 'Pre-release or security review of sensitive endpoints',
        steps: [
          { label: 'Intercept Live Request', detail: 'Captures outbound API calls to inspect auth headers, payloads, and status codes.' },
          { label: 'Parameter & Access Check', detail: 'Replays requests with altered fields or roles to confirm DTO/Zod and RBAC reject unauthorized changes.' },
        ],
      },
    ],
    designNotes: [
      'QA root-cause discipline informs security reviews: test invalid state transitions and malformed payloads explicitly, not just happy paths.',
      'Combining runtime controls (Guards, RBAC, DTO/Zod) with active HTTP inspection (Burp Suite) catches gaps static code review can miss.',
    ],
  },
  'query-pagination': {
    id: 'query-pagination',
    title: 'Query Optimization & Cursor Pagination',
    subtitle: 'TypeORM / Prisma Query Builder & scroll-based retrieval',
    context:
      'Shows how large dataset endpoints avoid unnecessary overhead by shaping selective queries and using cursor-based (scroll) pagination.',
    lenses: ['all', 'backend'],
    primaryFlowLabel: 'Large Dataset Retrieval Pipeline',
    steps: [
      {
        order: 1,
        layer: 'Client',
        title: 'Scroll Request with Cursor',
        detail: 'Client sends page size limit plus an opaque/stable cursor (e.g., last seen sort key / ID) instead of a deep numeric page offset.',
        tech: ['Query Params', 'Scroll Pagination'],
        variant: 'default',
      },
      {
        order: 2,
        layer: 'Validation',
        title: 'Limit & Cursor Validation',
        detail: 'DTO/Zod schema clamps maximum page size and verifies cursor format so oversized reads cannot strain the API or database.',
        tech: ['DTOs', 'Zod'],
        variant: 'security',
      },
      {
        order: 3,
        layer: 'ORM Layer',
        title: 'Targeted Query Builder',
        detail: 'Uses TypeORM or Prisma Query Builder to select only required columns, control joins, and apply the cursor boundary condition cleanly.',
        tech: ['TypeORM Query Builder', 'Prisma ORM'],
        variant: 'data',
      },
      {
        order: 4,
        layer: 'Database',
        title: 'PostgreSQL / MongoDB Read',
        detail: 'Fetches bounded slice ordered deterministically (typically limit + 1 to detect whether another page exists without an extra COUNT scan).',
        tech: ['PostgreSQL', 'MongoDB'],
        variant: 'data',
      },
      {
        order: 5,
        layer: 'Response',
        title: 'Items + Next Cursor Metadata',
        detail: 'Returns the requested dataset slice, nextCursor value, and hasMore flag—keeping UI scrolling responsive and predictable.',
        tech: ['REST JSON Payload'],
        variant: 'default',
      },
    ],
    branches: [
      {
        title: 'Why Cursor Over Offset on Large Feeds',
        trigger: 'Datasets that grow frequently or are browsed deeply',
        steps: [
          { label: 'No Deep Offset Scans', detail: 'Offset pagination asks the database to walk and discard earlier rows on every page jump.' },
          { label: 'Stable Under Inserts', detail: 'New rows added above the viewport are less likely to cause duplicate or skipped records while scrolling.' },
        ],
      },
      {
        title: 'Selective Field Projection',
        trigger: 'List endpoints returning summary cards',
        steps: [
          { label: 'Trim Payload Shape', detail: 'Avoid pulling large unused text/JSON columns or unneeded nested relations on list views.' },
          { label: 'Lower Latency & Better UI Speed', detail: 'Smaller result sets cut serialization overhead and improve client responsiveness.' },
        ],
      },
    ],
    designNotes: [
      'Deterministic tie-breaker ordering (such as timestamp + unique ID) prevents skipped rows when multiple records share the same sort value.',
      'No fabricated latency percentages are claimed—this flow reflects verified implementation work using TypeORM, Prisma ORM, and scroll-based pagination at CT Solutions Private Limited.',
    ],
  },
};

export const architectureList: ArchitectureFlow[] = [
  architectureFlows['popkittie-ezgift'],
  architectureFlows['auth-hardening'],
  architectureFlows['query-pagination'],
];
