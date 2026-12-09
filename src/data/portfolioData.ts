export type ProjectCategory = 'All' | 'AI & CV' | 'Full-Stack Web' | 'IoT & Systems';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured: boolean;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  accent: 'cyan' | 'indigo' | 'emerald' | 'amber' | 'rose';
  badge: string;
}

export interface SkillItem {
  name: string;
  category: 'Languages' | 'AI & CV' | 'Frontend' | 'Backend & DB' | 'IoT & Tooling';
  context: string;
}

export interface AchievementItem {
  title: string;
  detail: string;
  tag: string;
  icon: 'trophy' | 'medal' | 'code' | 'award' | 'sparkles' | 'lightbulb';
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  metrics: string[];
  status: string;
}

export const PROFILE = {
  name: 'Maithraa N',
  fullName: 'Maithraa Nandhakumar',
  handle: '@Maithraa',
  roleHeadline: 'AI, Full-Stack & IoT Systems Builder',
  roles: [
    'AI & Computer Vision Builder',
    'Full-Stack Web Developer',
    'IoT & Embedded Systems Innovator',
    'Problem Solver · 250+ CodeChef',
  ],
  location: 'Erode, Tamil Nadu, India',
  college: 'Kongu Engineering College',
  degreeShort: 'B.Tech Information Technology (2025 – 2029)',
  email: 'maithraa66@gmail.com',
  academicEmail: 'maithraan.25it@kongu.edu',
  githubUrl: 'https://github.com/Maithraa',
  linkedinUrl: 'https://www.linkedin.com/in/maithraa-nandhakumar/',
  avatarUrl: 'https://avatars.githubusercontent.com/u/304491249?v=4',
  bio: 'B.Tech Information Technology undergraduate at Kongu Engineering College engineering practical software across Explainable AI, Computer Vision, Full-Stack Web Applications, and Smart IoT Systems.',
  stats: [
    { label: 'Public GitHub Repos', value: '9+', sub: 'Python · Java · React · IoT' },
    { label: 'CodeChef Solved', value: '250+', sub: 'Algorithms & Data Structures' },
    { label: 'Latest Sem CGPA', value: '8.58', sub: 'Up from 8.27 in Sem 1' },
    { label: 'NPTEL HCI Score', value: '93%', sub: 'Certified Distinction' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fraudguard-ai',
    title: 'FraudGuard AI',
    subtitle: 'Enterprise Financial Fraud Detection & XAI Engine',
    category: 'AI & CV',
    featured: true,
    badge: 'Explainable AI · FinTech',
    accent: 'cyan',
    summary:
      'Real-time full-stack fraud detection platform for UPI, IMPS, and NEFT rails combining unsupervised Isolation Forest ML with a deterministic 5-factor scoring matrix and human-readable XAI explanations.',
    problem:
      'Black-box anomaly detectors flag transactions without explaining why, slowing down banking compliance reviews and fraud analyst triage.',
    architecture:
      'Python Flask REST engine + SQLite persistence powering an 8-feature Isolation Forest pipeline (StandardScaler + scikit-learn) blended 40/60 with deterministic velocity, nocturnal, hardware, and burst rules.',
    highlights: [
      'Hybrid risk score (0–100) across Low, Medium, High, and Critical threat tiers',
      '8 behavioral ML vectors including geo-velocity (km/h) and trailing 10-min burst cadence',
      'Explainable AI (XAI) generator outputting 3–5 concrete root-cause diagnostic bullets per alert',
    ],
    tech: ['Python', 'Flask', 'scikit-learn', 'Isolation Forest', 'SQLite', 'JavaScript', 'HTML/CSS'],
    githubUrl: 'https://github.com/Maithraa/SafeGuard-AI',
  },
  {
    id: 'retail-ai',
    title: 'RetailAI',
    subtitle: 'Multimodal Smart Shopping Assistant & CV Store Analytics',
    category: 'AI & CV',
    featured: true,
    badge: 'YOLOv8 · OCR · Bilingual Voice',
    accent: 'indigo',
    summary:
      '100% local, privacy-preserving retail intelligence suite offering Tamil/English voice lists, paper OCR scanning, shortest-route store navigation, and YOLOv8 shopper heatmaps.',
    problem:
      'Supermarket shoppers waste time hunting across aisles while managers lack privacy-safe visibility into shelf vacancies and store footfall.',
    architecture:
      'Flask + SQLite multi-store backend integrating Ultralytics YOLOv8, OpenCV JET heatmap generation, PyTesseract OCR, and Browser Web Speech API without any facial recognition.',
    highlights: [
      'Paper grocery list OCR extraction + Tamil & English voice list assistant',
      'Zone-grouped shortest walking route algorithm (~40% customer walking time saved)',
      'Privacy-preserving YOLOv8/OpenCV silhouette tracking & multi-branch analytics (Chennai, Erode, Coimbatore, Salem)',
    ],
    tech: ['Python', 'Flask', 'YOLOv8', 'OpenCV', 'PyTesseract', 'Chart.js', 'SQLite', 'JavaScript'],
    githubUrl: 'https://github.com/Maithraa/RetailAI',
  },
  {
    id: 'smart-supermarket',
    title: 'FreshMart Smart Supermarket',
    subtitle: 'Billing Verification & Automated Grievance Resolution',
    category: 'Full-Stack Web',
    featured: true,
    badge: 'React · Flask · WebSockets',
    accent: 'emerald',
    summary:
      'Multi-role supermarket billing verification portal that flags product/quantity discrepancies, routes complaints to responsible cashiers, and tracks manager approvals in real time.',
    problem:
      'Manual post-checkout billing disputes lead to slow customer support, unclear cashier accountability, and unlogged inventory variances.',
    architecture:
      'ReactJS (Vite) multi-portal frontend (Landing, Customer, Cashier, Admin) communicating with Python Flask REST APIs, WebSocket updates, and a relational MySQL backend.',
    highlights: [
      'Automated detection for wrong items, quantity variances, and missing goods',
      'Role-based dashboards for Customers, Counter Cashiers, and Store Managers',
      'Real-time WebSocket status updates across complaint routing and approval workflows',
    ],
    tech: ['ReactJS', 'Python', 'Flask', 'WebSockets', 'MySQL', 'CSS3'],
    githubUrl: 'https://github.com/Maithraa/smart-supermarket-system',
  },
  {
    id: 'safedose-ai',
    title: 'SafeDose AI',
    subtitle: 'AI + IoT Smart Medicine Verification & Reminder System',
    category: 'IoT & Systems',
    featured: true,
    badge: 'ESP32 · IoT · Healthcare',
    accent: 'amber',
    summary:
      'Connected hardware-software system designed to verify medicines, detect expiry, and remind patients to take scheduled doses reliably on time.',
    problem:
      'Missed schedules, look-alike packaging, and expired medications pose serious health risks for elderly and chronic-care patients.',
    architecture:
      'ESP32 microcontroller synchronized with DS3231 real-time clock, OLED status display, onboard sensors, and Wi-Fi telemetry paired with a responsive web interface.',
    highlights: [
      'Real-time scheduled medication alerts via DS3231 RTC and OLED visual cues',
      'Medicine verification and expiry-check workflow built for patient safety',
      'Wi-Fi connected status monitoring through a clean web companion dashboard',
    ],
    tech: ['ESP32', 'DS3231 RTC', 'OLED', 'Wi-Fi IoT', 'Sensors', 'HTML/CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Maithraa/SafeDose-AI',
  },
  {
    id: 'employment-portal',
    title: 'KEC Employment & Placement Portal',
    subtitle: 'Java JDBC + MariaDB/MySQL Campus Recruitment Suite',
    category: 'Full-Stack Web',
    featured: false,
    badge: 'Java · JDBC · MySQL',
    accent: 'rose',
    summary:
      'End-to-end employment and campus placement management system simulating candidate onboarding, company vacancy tracking, and skill-matched job discovery.',
    problem:
      'Campus placement workflows often split candidate profiles, company listings, and skill filtering across disconnected spreadsheets.',
    architecture:
      'Core Java & JDBC relational architecture backed by MariaDB/MySQL schema alongside a web portal built with PHP, HTML, CSS, and JavaScript.',
    highlights: [
      'Structured candidate skill profiles and employer vacancy management',
      'Multifaceted job filtering by skill keywords and qualifications',
      'Normalized SQL schema and modular Java JDBC data access layer',
    ],
    tech: ['Core Java', 'JDBC', 'MariaDB', 'MySQL', 'PHP', 'JavaScript', 'HTML/CSS'],
    githubUrl: 'https://github.com/Maithraa/Employment-Portal',
  },
  {
    id: 'bus-tracking',
    title: 'Bus Tracking System',
    subtitle: 'PHP Web Portal for Transit & Route Tracking',
    category: 'Full-Stack Web',
    featured: false,
    badge: 'PHP · Web App',
    accent: 'cyan',
    summary:
      'Clean web-based bus tracking interface built to organize route schedules and transit status visibility for commuters.',
    problem:
      'Commuters lack a straightforward web view of active bus routes and schedule updates.',
    architecture:
      'Server-rendered PHP application styled with custom responsive CSS stylesheets.',
    highlights: [
      'Structured PHP backend routing and dynamic schedule views',
      'Lightweight, accessible UI designed for quick commuter lookups',
    ],
    tech: ['PHP', 'CSS3', 'HTML5'],
    githubUrl: 'https://github.com/Maithraa/Bus-Tracking-System',
  },
  {
    id: 'weather-forecasting',
    title: 'Weather Forecasting Web App',
    subtitle: 'Interactive Front-End Weather Dashboard',
    category: 'Full-Stack Web',
    featured: false,
    badge: 'Web · Frontend',
    accent: 'indigo',
    summary:
      'Responsive weather forecasting web application presenting live conditions and forecasts in a clean, glanceable layout.',
    problem:
      'Users need fast, clutter-free weather conditions without heavy ad-laden portals.',
    architecture:
      'Single-file lightweight HTML/CSS/JS architecture optimized for instant load.',
    highlights: [
      'Clean forecast layout with instant location feedback',
      'Zero-dependency static web deployment',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Maithraa/weather-forecasting',
  },
];

export const SKILLS: SkillItem[] = [
  { name: 'Python', category: 'Languages', context: 'FraudGuard AI, RetailAI, FreshMart' },
  { name: 'Java (Core & JDBC)', category: 'Languages', context: 'KEC Employment Portal' },
  { name: 'JavaScript (ES6+)', category: 'Languages', context: 'ReactJS, WebSockets, Frontends' },
  { name: 'C Programming', category: 'Languages', context: 'Data Structures & 250+ CodeChef' },
  { name: 'PHP', category: 'Languages', context: 'Bus Tracking & Web Backends' },
  { name: 'scikit-learn & Isolation Forest', category: 'AI & CV', context: 'Hybrid Anomaly Detection' },
  { name: 'Ultralytics YOLOv8', category: 'AI & CV', context: 'Privacy-Safe CV Detection' },
  { name: 'OpenCV & PyTesseract OCR', category: 'AI & CV', context: 'Heatmaps & Paper Scan OCR' },
  { name: 'Explainable AI (XAI)', category: 'AI & CV', context: 'Root-Cause Risk Diagnostics' },
  { name: 'ReactJS & TypeScript', category: 'Frontend', context: 'FreshMart & Modern SPAs' },
  { name: 'HTML5 & Tailwind CSS', category: 'Frontend', context: 'Responsive UI Systems' },
  { name: 'Chart.js', category: 'Frontend', context: 'Footfall & Analytics Dashboards' },
  { name: 'Python Flask', category: 'Backend & DB', context: 'REST APIs & WebSocket Services' },
  { name: 'MySQL & MariaDB', category: 'Backend & DB', context: 'Relational Schemas & JDBC' },
  { name: 'SQLite', category: 'Backend & DB', context: 'Multi-Store & Fraud Persistence' },
  { name: 'ESP32 & DS3231 RTC', category: 'IoT & Tooling', context: 'SafeDose AI Hardware Node' },
  { name: 'Git & GitHub', category: 'IoT & Tooling', context: 'Version Control & Collaboration' },
  { name: 'Data Structures & Algorithms', category: 'IoT & Tooling', context: '250+ CodeChef Problems' },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Mini Hackathon Winner',
    detail: 'Won the Mini Hackathon by designing and shipping a working full-stack solution under tight time constraints (plus a 24-hour hackathon Malware Detection build).',
    tag: 'Hackathon',
    icon: 'trophy',
  },
  {
    title: '1st Prize — Paper Presentation',
    detail: 'Secured First Place in a technical Paper Presentation for clear research articulation and system design.',
    tag: '1st Place',
    icon: 'medal',
  },
  {
    title: 'NPTEL HCI — 93% Score',
    detail: 'Achieved 93% in NPTEL Human-Computer Interaction, strengthening user-centered interface and UX engineering.',
    tag: '93% Topper',
    icon: 'award',
  },
  {
    title: '250+ Problems on CodeChef',
    detail: 'Consistent algorithmic problem solving across arrays, linked lists, searching, sorting, and competitive programming.',
    tag: 'Competitive Coding',
    icon: 'code',
  },
  {
    title: 'ICAT & Project Presentations',
    detail: 'Active presenter at ICAT and inter-collegiate Project Presentation showcases demonstrating AI and IoT prototypes.',
    tag: 'Showcase',
    icon: 'lightbulb',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2025 – 2029',
    degree: 'B.Tech — Information Technology',
    institution: 'Kongu Engineering College, Erode',
    metrics: ['Sem 1 CGPA: 8.27', 'Sem 2 CGPA: 8.58 (+0.31)'],
    status: 'Pursuing',
  },
  {
    period: '2024',
    degree: '12th Standard — Computer Science',
    institution: 'Sri Kumaran Matric Hr Sec School, Chengapalli',
    metrics: ['Score: 93.5%'],
    status: 'Completed',
  },
  {
    period: '2022',
    degree: '10th Standard (SSLC)',
    institution: 'Sri Kumaran Matric Hr Sec School, Chengapalli',
    metrics: ['Score: 91.0%'],
    status: 'Completed',
  },
];
