export interface HeroAction {
  href: string;
  label: string;
  note: string;
  variant: "primary" | "secondary";
  external?: boolean;
}

export interface HeroProofPoint {
  label: string;
  value: string;
}

export interface HeroCodeLine {
  comment?: string;
  indent?: number;
  key?: string;
  trailing?: string;
  value?: string;
}

export interface SkillGroup {
  description: string;
  icon: string;
  items: string[];
  title: string;
}

export interface ProjectEntry {
  category: string;
  description: string;
  impact: string;
  stack: string[];
  title: string;
}

export interface ExperienceEntry {
  company: string;
  duration: string;
  highlights: string[];
  stack: string[];
  title: string;
}

export const heroContent = {
  name: "Purushottam Tulse",
  location: "Pune, India",
  availability: "Open to React, Full Stack, and MERN roles",
  title: "React Developer",
  headline: "React developer open to frontend, full-stack, and MERN opportunities.",
  summary:
    "React Developer with hands-on experience building production-ready web applications and a strong interest in React Developer, Full Stack Developer, and MERN Stack roles. I work with JavaScript, TypeScript, React.js, TanStack Query, Zustand, Redux Toolkit, Node.js, Express.js, MongoDB, and PostgreSQL to build maintainable products.",
  recruiterNote:
    "Best fit for teams hiring React developers who can deliver polished frontend experiences and also contribute across APIs, databases, and full-stack product workflows when needed.",
  stack: [
    "JavaScript",
    "TypeScript",
    "React.js",
    "TanStack Query",
    "Node.js",
    "Express.js",
    "MongoDB",
  ],
  actions: [
    {
      href: "#experience",
      label: "View Experience",
      note: "See current production work, delivery scope, and full-stack-ready skill set.",
      variant: "primary",
    },
    {
      href: "mailto:purushottamtulse@gmail.com?subject=React%20Developer%20%7C%20Full%20Stack%20%7C%20MERN%20Opportunity",
      label: "Email Me",
      note: "Open a direct conversation for React, Full Stack, or MERN opportunities.",
      variant: "secondary",
      external: true,
    },
  ] satisfies HeroAction[],
  proofPoints: [
    {
      label: "Current focus",
      value: "React applications, ERP modules, and API-driven dashboards",
    },
    {
      label: "Open to",
      value: "React Developer, Full Stack Developer, and MERN Stack roles",
    },
    {
      label: "Core strengths",
      value: "Reusable UI, API integration, clean code, and product-focused delivery",
    },
  ] satisfies HeroProofPoint[],
  codeBlock: [
    { comment: "developer.ts" },
    { key: "const profile", trailing: " = {" },
    { indent: 1, key: "name", value: '"Purushottam Tulse",' },
    { indent: 1, key: "role", value: '"React Developer",' },
    { indent: 1, key: "basedIn", value: '"Pune, India",' },
    { indent: 1, key: "ships", trailing: ": [" },
    { indent: 2, value: '"ERP + dashboard interfaces",' },
    { indent: 2, value: '"REST API integrations",' },
    { indent: 2, value: '"reusable component systems",' },
    { indent: 2, value: '"full-stack product features",' },
    { indent: 1, trailing: "]," },
    { indent: 1, key: "stack", trailing: ": [" },
    { indent: 2, value: '"JavaScript", "TypeScript", "React.js",' },
    { indent: 2, value: '"Node.js", "Express.js", "MongoDB",' },
    { indent: 1, trailing: "]," },
    { indent: 1, key: "openTo", value: '"React, Full Stack, and MERN Stack roles",' },
    { trailing: "};" },
  ] satisfies HeroCodeLine[],
  currentRole: {
    company: "Mitroz Technology",
    role: "React Developer",
    duration: "July 2025 - Present",
    summary:
      "Building enterprise ERP modules and internal admin dashboards with React.js, TypeScript, TanStack Query, Zustand, Axios, and responsive Tailwind UI while growing deeper full-stack experience through API-centric product work.",
  },
  contact: {
    email: "purushottamtulse@gmail.com",
    phone: "9146624275",
  },
} as const;

export const aboutContent = {
  title: "About",
  paragraphs: [
    "I build web applications where clarity, reliability, and maintainability matter. My work is centered around React interfaces, server-state handling, reusable component architecture, and the API-driven product patterns that hold up in production.",
    "My current role is React Developer, and I am open to React Developer, Full Stack Developer, and MERN Stack opportunities. I enjoy translating business workflows into clean user experiences while staying comfortable with backend APIs, databases, and end-to-end product thinking.",
  ],
  highlights: [
    {
      label: "Professional summary",
      value: "React developer with strong frontend depth and hands-on experience with Node.js, Express.js, MongoDB, and PostgreSQL.",
    },
    {
      label: "Current role",
      value: "React Developer at Mitroz Technology, Pune.",
    },
    {
      label: "Education",
      value: "MCA from PIBM Pune University.",
    },
  ],
} as const;

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    description: "Core programming languages used across frontend, backend, and problem-solving work.",
    icon: "<>",
    items: ["JavaScript (ES6+)", "TypeScript", "Python"],
  },
  {
    title: "Frontend",
    description: "Modern React ecosystem tools for scalable UI, state management, and responsive interfaces.",
    icon: "[]",
    items: ["React.js", "TanStack Query", "Zustand", "Redux Toolkit", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend",
    description: "Backend fundamentals for building APIs and supporting full-stack product development.",
    icon: "</>",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Databases",
    description: "Database technologies used for schema design, persistence, and data-driven applications.",
    icon: "()",
    items: ["MongoDB", "PostgreSQL"],
  },
  {
    title: "Tools",
    description: "Day-to-day tools used for collaboration, testing APIs, and development workflow.",
    icon: "{}",
    items: ["Git", "Postman", "Visual Studio Code"],
  },
];

export const skillTraits = [
  "Strong React fundamentals with production-focused UI delivery",
  "Clean API integration and reliable server-state handling",
  "Frontend-first mindset with full-stack adaptability",
  "Reusable components, responsive layouts, and maintainable code",
];

export const projects: ProjectEntry[] = [
  {
    title: "DevTinder",
    category: "Full Stack Product",
    description:
      "Developer networking platform with authentication, connection requests, developer feeds, and interactive dashboards.",
    impact:
      "Showcases full-stack thinking across MERN architecture, auth flows, role-aware UI, and dashboard-style frontend delivery.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
  },
  {
    title: "Store Rating App",
    category: "Role-based Dashboard",
    description:
      "Store rating platform where users submit ratings and store owners review feedback through dedicated dashboards.",
    impact:
      "Highlights role-based UI, PostgreSQL-backed APIs, secure authentication, and structured frontend screen design.",
    stack: ["React.js", "PostgreSQL", "Prisma", "Node.js", "JWT"],
  },
  {
    title: "ERP and Admin Dashboard",
    category: "Production Work",
    description:
      "Internal business modules and admin experiences for enterprise workflows, data-heavy views, and shared product utilities.",
    impact:
      "Demonstrates production-ready frontend architecture, type-safe components, server-state handling, and scalable UI patterns.",
    stack: ["React.js", "TypeScript", "TanStack Query", "Zustand", "Tailwind CSS"],
  },
];

export const experiences: ExperienceEntry[] = [
  {
    company: "Mitroz Technology",
    title: "React Developer",
    duration: "July 2025 - Present",
    highlights: [
      "Developing and maintaining enterprise ERP modules and internal admin dashboards using React.js and TypeScript.",
      "Implemented TanStack Query for API caching, pagination, background refetching, and reduced redundant API calls.",
      "Used Zustand for lightweight global state including authentication, UI state, filters, and shared screen logic.",
      "Built reusable type-safe components and responsive Tailwind layouts for desktop and tablet workflows.",
    ],
    stack: ["React.js", "TypeScript", "TanStack Query", "Zustand", "Axios", "Tailwind CSS"],
  },
];

export const contactLinks = [
  {
    label: "Email me",
    href: "mailto:purushottamtulse@gmail.com",
    primary: true,
  },
  {
    label: "Call",
    href: "tel:9146624275",
  },
  {
    label: "Experience",
    href: "#experience",
  },
];
