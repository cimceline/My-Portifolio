export const CONTACT_EMAIL = "hello@cc.dev";
export const PROFILE_URL = "https://github.com/cimceline";
export const MESSAGE_LIMIT = 1000;

export const TIMELINE = [
  { tag: "2026", icon: "cap", title: "Certificate of Completion — Software Development", text: "Completed the E-Notifier Ltd vocational training and skills development programme covering databases, microservices, cloud, DevOps and modern JavaScript frameworks." },
  { tag: "Enterprise", icon: "layers", title: "Academic Portfolio Platform", text: "Designed and built a multilingual academic portfolio, publishing and knowledge-management platform with document storage, comments and a full admin dashboard." },
  { tag: "Production", icon: "shield", title: "Marriage Registry & Audit Trail", text: "Shipped a church registry that prevents double marriages across parishes, tracks life events and keeps a strict role-based, append-only audit log." },
  { tag: "Full stack", icon: "server", title: "Garage & Hospital Operations Systems", text: "Delivered service-management and hospital operations tools backed by normalised MySQL schemas, session and token authentication, and responsive operational dashboards." },
];

export const VALUES = [
  { icon: "database", title: "Schema-first thinking", text: "Normalised relational models with deliberate keys, constraints and indexes before a single endpoint is written." },
  { icon: "branch", title: "Secure by default", text: "JWT and session authentication, strict role-based authorisation, hashed credentials and hardened middleware on every route." },
  { icon: "sparkles", title: "Interfaces that feel fast", text: "Component-driven UIs with deliberate motion, accessible focus states and layouts that hold up from phone to desktop." },
];

export const FACTS = [
  { icon: "briefcase", label: "Role", value: "Full Stack Developer" },
  { icon: "map-pin", label: "Location", value: "Rwanda" },
  { icon: "languages", label: "Languages", value: "English · Kinyarwanda · French" },
  { icon: "cap", label: "Education", value: "E-Notifier Ltd" },
];

export const PROJECTS = [
  { title: "Academic Portfolio Platform", handle: "academic-portfolio", icon: "layers", desc: "An enterprise full-stack platform for academics, researchers and social pedagogy specialists — multilingual content, document storage, comments, publishing workflows and a complete administrative dashboard.", tech: ["React", "Express", "MySQL", "JWT", "Docker"], keys: "react express mysql jwt docker" },
  { title: "Professional Portfolio Platform", handle: "pro-portfolio", icon: "user", desc: "A production portfolio platform with a React Router front end, an Express/Sequelize API, MySQL persistence, JWT authentication, Helmet hardening, rate limiting and role-aware uploads for managing documents.", tech: ["React 18", "Sequelize", "MySQL", "Multer", "Axios"], keys: "react mysql sequelize multer axios" },
  { title: "Anti-Bigamy Marriage Registry", handle: "marriage-registry", icon: "shield", desc: "A church platform for registering marriages, preventing duplicate marriages across parishes, tracking spouse deaths and preserving an immutable life-event audit trail under strict role-based access control.", tech: ["Express", "MySQL", "React", "Tailwind", "RBAC"], keys: "react express mysql tailwind rbac" },
  { title: "Garage Services Management", handle: "garage-services", icon: "server", desc: "A complete workshop management system: customer and vehicle records, service jobs, billing and an administrative panel, backed by a five-table MySQL schema and a session-authenticated REST API.", tech: ["React", "Tailwind", "Node.js", "MySQL", "Sessions"], keys: "react node mysql tailwind sessions" },
  { title: "Hospital Management System", handle: "hospital-hms", icon: "heart-pulse", desc: "A medical operations engine for localised patient indexing, appointment scheduling and internal clinical workflow, designed around a clean relational schema and zero-dependency front-end logic.", tech: ["JavaScript", "HTML5", "CSS3", "Relational Schema"], keys: "javascript html css relational-schema" },
  { title: "Liberty Reach REST Server", handle: "liberty-reach", icon: "branch", desc: "A lightweight, robust server built on an optimised file-system JSON document store, coordinating low-latency CRUD operations with high-throughput REST endpoints and predictable latency.", tech: ["Node.js", "Express", "JSON Store", "REST API"], keys: "node express json-store rest-api" },
];

export const FILTERS = [
  ["all", "All"],
  ["react", "React"],
  ["node", "Node.js"],
  ["mysql", "MySQL"],
  ["express", "Express"],
  ["javascript", "JavaScript"],
];

export const STACK = [
  { icon: "code", title: "Frontend layer", chips: ["JavaScript (ES6+)", "React & Redux", "React Router", "HTML5", "CSS3 & Tailwind", "PHP"] },
  { icon: "database", title: "Backend & database layer", chips: ["Node.js", "Express", "Python", "MySQL / Sequelize", "Advanced Database Design", "API Development", "Microservices"] },
  { icon: "cloud", title: "Cloud & infrastructure layer", chips: ["AWS / Azure", "Docker", "DevOps", "CI/CD", "Windows Server", "Nginx & proxies"] },
  { icon: "blocks", title: "Specialty horizons", chips: ["Blockchain Systems Architecture", "AI-assisted engineering", "Accessibility (WCAG)", "Performance profiling"] },
];

export const CHANNELS = [
  { icon: "github", label: "GitHub", href: PROFILE_URL },
  { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com" },
  { icon: "twitter", label: "X / Twitter", href: "https://twitter.com" },
];
