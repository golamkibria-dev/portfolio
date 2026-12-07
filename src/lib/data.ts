// ---------------------------------------------------------------------------
// Central content source for the portfolio. Edit the values below to
// personalize the whole site.
// ---------------------------------------------------------------------------

export const SITE = {
  name: "Golam Kibria",
  role: "Software Engineer · Laravel · React · AI Integration",
  tagline: "I build fast, intelligent, and beautifully engineered products.",
  url: "https://golamkibria.vercel.app",
  email: "mdgkibria3@gmail.com",
  location: "Bangladesh",
  availability: "Available for select freelance & full-time roles",
  description:
    "Portfolio of Golam Kibria — a software engineer specializing in PHP/Laravel backends, React/TypeScript frontends, and AI-powered features built with LLM APIs and RAG.",
};

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/golamkibria", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/golamkibria", icon: "linkedin" },
  { label: "Email", href: "mailto:mdgkibria3@gmail.com", icon: "mail" },
] as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export const TYPING_ROLES = [
  "a Software Engineer",
  "an AI Developer",
];

export const ABOUT = {
  story: [
    "I'm a software engineer at Bistech, where I design and build backend services and REST APIs with PHP/Laravel, backed by MySQL/PostgreSQL and Redis, and ship responsive React/TypeScript interfaces on top of them.",
    "I also have two years of freelance experience delivering websites and web applications for local businesses across Bangladesh — from requirements and schema design to hosting, deployment, and ongoing maintenance.",
    "I'm comfortable owning features end to end: requirements, schema design, API, UI, testing, and Docker-based deployment. Right now I'm actively building AI-powered features with LLM APIs and RAG to make products smarter and faster to use.",
  ],
  mission:
    "To build technology that is fast, humane, and quietly powerful — software that gets out of the way and lets people do their best work.",
  vision:
    "A future where AI-augmented tools are the default, not the exception — accessible, trustworthy, and genuinely useful for everyone, not just engineers.",
};

export const EDUCATION = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "IUBAT - International University of Business Agriculture and Technology",
    period: "2019 — 2023",
    detail: "Computer science fundamentals: DSA, OOP, SOLID, design patterns, and system design.",
  },
];

export const ACHIEVEMENTS = [
  { title: "2 Years Freelancing", detail: "Delivered websites and web apps for local businesses, from requirements to launch." },
  { title: "Full-Time Engineer", detail: "Software Engineer at Bistech building Laravel APIs and React/TypeScript interfaces." },
  { title: "End-to-End Ownership", detail: "Schema design, API, UI, testing, Docker-based deployment, and CI/CD." },
  { title: "AI-Powered Features", detail: "LLM API integration and a RAG-based document Q&A assistant." },
];

export const TIMELINE = [
  {
    type: "work",
    year: "Present",
    title: "Software Engineer",
    org: "Bistech",
    description:
      "Design and build backend services and REST APIs with PHP/Laravel (MySQL/PostgreSQL, Redis), queue-based background processing, React/TypeScript interfaces, and Docker/CI-CD deployments.",
  },
  {
    type: "work",
    year: "2 Years",
    title: "Freelance Full-Stack Developer",
    org: "Self-employed",
    description:
      "Delivered websites and web applications for local businesses, including amarasignature.com and exportclub-bd, from requirements to launch, plus hosting, deployment, and maintenance.",
  },
  {
    type: "education",
    year: "2019 — 2023",
    title: "B.Sc. in Computer Science & Engineering",
    org: "IUBAT - International University of Business Agriculture and Technology",
    description: "Dhaka, Bangladesh",
  },
] as const;

export type SkillCategory = {
  category: string;
  description: string;
  skills: string[];
};

export const SKILLS: SkillCategory[] = [
  {
    category: "Backend",
    description: "Reliable, maintainable server-side systems and APIs.",
    skills: [
      "PHP 8+",
      "Laravel",
      "REST API design",
      "Redis",
      "Queues & background jobs",
      "Authentication & authorization",
    ],
  },
  {
    category: "Frontend",
    description: "Responsive, fast interfaces that consume the APIs.",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React", "Tailwind CSS"],
  },
  {
    category: "Databases",
    description: "Well-designed schemas and efficient queries.",
    skills: [
      "MySQL",
      "PostgreSQL",
      "Redis",
      "Database design & normalization",
      "Query optimization",
    ],
  },
  {
    category: "DevOps & Infrastructure",
    description: "Shipping and running software with confidence.",
    skills: ["Linux", "Docker", "Git", "CI/CD", "Nginx", "Cloud deployment"],
  },
  {
    category: "Software Engineering",
    description: "Solid fundamentals behind every feature.",
    skills: [
      "DSA",
      "OOP",
      "SOLID",
      "Design patterns",
      "System design",
      "Testing",
      "Application security",
    ],
  },
  {
    category: "AI & Modern Tooling",
    description: "Making products smarter with LLMs.",
    skills: [
      "LLM API integration",
      "Prompt engineering",
      "RAG fundamentals",
      "AI-assisted development workflows",
    ],
  },
];

export const DEV_TOOLS = [
  "Laravel", "Docker", "Git", "Nginx", "Redis", "PostgreSQL", "MySQL", "GitHub Actions", "PHPUnit",
];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  tags: string[];
  category: "Web App" | "AI / ML" | "Backend";
  github?: string;
  demo?: string;
  metrics: { label: string; value: string }[];
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "amara-signature",
    title: "Amara Signature",
    summary: "Live business website with an admin-managed backend.",
    description:
      "Live business website built for a client, designed for a smooth customer experience and easy content management. Built a responsive, fast-loading storefront UI and an admin-managed backend for content and data, then optimized performance and SEO fundamentals and handled deployment and maintenance.",
    image: "/projects/placeholder-1.svg",
    tags: ["PHP/Laravel", "MySQL", "JavaScript", "Tailwind CSS", "Nginx"],
    category: "Web App",
    demo: "https://amarasignature.com",
    metrics: [
      { label: "Type", value: "Client project" },
      { label: "Role", value: "Full Stack" },
      { label: "Status", value: "Live" },
    ],
    featured: true,
  },
  {
    slug: "export-club-bd",
    title: "Export Club BD",
    summary: "Web platform for an export-focused business and its inquiries.",
    description:
      "Web platform for an export-focused business to present its offerings and manage inquiries online. Developed structured pages, forms, and an admin workflow for handling business inquiries, with a mobile-first, cleanly designed interface.",
    image: "/projects/placeholder-2.svg",
    tags: ["PHP/Laravel", "MySQL", "React", "Tailwind CSS"],
    category: "Web App",
    demo: "https://exportclub-bd.com/",
    metrics: [
      { label: "Type", value: "Client project" },
      { label: "Role", value: "Full Stack" },
      { label: "Design", value: "Mobile-first" },
    ],
    featured: true,
  },
  {
    slug: "ai-document-qa",
    title: "AI Document Q&A Assistant",
    summary: "RAG assistant that answers questions from your uploaded documents.",
    description:
      "Ask questions across uploaded documents and get LLM answers grounded in the retrieved sources. Built the ingestion pipeline (upload, text extraction, chunking, embeddings, and vector search with PostgreSQL/pgvector), queued heavy processing with Redis so large uploads never block the API, and delivered a React/TypeScript chat interface showing source citations alongside answers.",
    image: "/projects/placeholder-3.svg",
    tags: ["Laravel", "PostgreSQL + pgvector", "Redis Queues", "LLM API", "React", "TypeScript", "Docker"],
    category: "AI / ML",
    metrics: [
      { label: "Vector search", value: "pgvector" },
      { label: "Queues", value: "Redis" },
      { label: "UI", value: "React + TS" },
    ],
    featured: true,
  },
  {
    slug: "order-notification-platform",
    title: "Scalable Order & Notification Platform",
    summary: "Event-driven backend that processes orders and notifications reliably.",
    description:
      "Event-driven backend that processes orders and sends notifications reliably under load. Designed a layered architecture using SOLID principles and design patterns (repository, service, observer), used Redis queues with retries and idempotent jobs, added caching, rate limiting, and token-based API security, and containerized it with Docker with automated tests and deployment through a CI/CD pipeline.",
    image: "/projects/placeholder-4.svg",
    tags: ["Laravel", "MySQL", "Redis", "Docker", "Nginx", "GitHub Actions", "PHPUnit"],
    category: "Backend",
    metrics: [
      { label: "Queues", value: "Redis" },
      { label: "CI/CD", value: "GitHub Actions" },
      { label: "Tests", value: "PHPUnit" },
    ],
  },
  {
    slug: "shamiul-traders",
    title: "Shamiul Traders — Shop Management",
    summary: "Shop management web app for a local retail business.",
    description:
      "A shop management web app built for a local trading business, covering point of sale, stock tracking, customer credit ledger, and reports. Built solo with Next.js and Firebase and installable as a PWA.",
    image: "/projects/placeholder-5.svg",
    tags: ["Next.js", "Firebase", "PWA"],
    category: "Web App",
    demo: "https://sm-shamiul-traders.web.app/",
    metrics: [
      { label: "Type", value: "PWA" },
      { label: "Backend", value: "Firebase" },
      { label: "Role", value: "Solo build" },
    ],
  },
  {
    slug: "adil-enterprise",
    title: "Adil Enterprise — Construction Accounting",
    summary: "Accounting and labour management for a construction contractor.",
    description:
      "An admin-controlled accounting and labour management system built for a construction contractor, with a bilingual (Bangla/English) interface and invite-only accounts. Built solo with Next.js, Node.js, and Firebase, deployed on Vercel.",
    image: "/projects/placeholder-6.svg",
    tags: ["Next.js", "Node.js", "Firebase", "Vercel"],
    category: "Web App",
    demo: "https://atik-construction.vercel.app/",
    metrics: [
      { label: "Access", value: "Admin-only" },
      { label: "Language", value: "Bangla + English" },
      { label: "Role", value: "Solo build" },
    ],
  },
];

export const PROJECT_CATEGORIES = ["All", "Web App", "AI / ML", "Backend"] as const;

export const SERVICES = [
  {
    title: "Backend & API Development",
    description: "PHP/Laravel backends and REST APIs with MySQL/PostgreSQL, authentication, and Redis-backed queues.",
    icon: "workflow",
  },
  {
    title: "Full-Stack Web Applications",
    description: "Responsive React/TypeScript and Tailwind CSS interfaces connected to APIs tailored to your workflow.",
    icon: "code-2",
  },
  {
    title: "Business Websites",
    description: "Fast, SEO-friendly websites with an admin panel so you can manage your own content.",
    icon: "palette",
  },
  {
    title: "AI Feature Integration",
    description: "LLM API integration and RAG-based features that make your product smarter and faster to use.",
    icon: "sparkles",
  },
  {
    title: "Deployment & DevOps",
    description: "Docker, CI/CD, Nginx/Linux configuration, cloud deployment, and ongoing maintenance.",
    icon: "compass",
  },
] as const;

export const FAQS = [
  {
    q: "What kind of projects do you take on?",
    a: "Business websites and web applications, backend/API development with Laravel, and AI-powered features such as LLM integrations and RAG — from requirements all the way to deployment.",
  },
  {
    q: "What's your tech stack?",
    a: "PHP/Laravel, MySQL/PostgreSQL, and Redis on the backend; React, TypeScript, and Tailwind CSS on the frontend; Docker, Nginx, and CI/CD for deployment.",
  },
  {
    q: "Do you handle hosting and maintenance?",
    a: "Yes. For the projects I deliver, I handle hosting, Nginx/Linux configuration, deployment, and ongoing maintenance.",
  },
  {
    q: "How do we get started?",
    a: "Reach out through the contact form with a short brief. I'll respond within 1-2 business days.",
  },
];
