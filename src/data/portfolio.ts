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
  availability: "Currently shipping ERP and dashboard features",
  title: "React Developer",
  headline: "I build React frontends that feel fast, stable, and ready for production.",
  summary:
    "React Developer focused on admin dashboards, enterprise UI architecture, and API-driven product experiences. I work with React.js, TypeScript, TanStack Query, Zustand, and Tailwind CSS to ship maintainable interfaces that help teams move faster.",
  recruiterNote:
    "Best fit for teams hiring frontend engineers who can own complex business screens, collaborate with backend and QA teams, and keep UI quality high under real product pressure.",
  stack: [
    "React.js",
    "TypeScript",
    "TanStack Query",
    "Zustand",
    "Tailwind CSS",
    "Node.js",
  ],
  actions: [
    {
      href: "#experience",
      label: "View Experience",
      note: "See current production work, delivery scope, and frontend focus.",
      variant: "primary",
    },
    {
      href: "mailto:purushottamtulse@gmail.com?subject=React%20Developer%20Opportunity",
      label: "Email Me",
      note: "Open a direct conversation for interviews, freelance work, or frontend roles.",
      variant: "secondary",
      external: true,
    },
  ] satisfies HeroAction[],
  proofPoints: [
    {
      label: "Current focus",
      value: "ERP modules and internal admin dashboards",
    },
    {
      label: "Preferred stack",
      value: "React, TypeScript, TanStack Query, Zustand",
    },
    {
      label: "Working style",
      value: "Clean code, reusable UI, performance-aware delivery",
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
    { indent: 2, value: '"reusable component systems",' },
    { indent: 2, value: '"reliable API-driven UI",' },
    { indent: 1, trailing: "]," },
    { indent: 1, key: "stack", trailing: ": [" },
    { indent: 2, value: '"React.js", "TypeScript", "TanStack Query",' },
    { indent: 2, value: '"Zustand", "Tailwind CSS",' },
    { indent: 1, trailing: "]," },
    { indent: 1, key: "openTo", value: '"Frontend and React roles",' },
    { trailing: "};" },
  ] satisfies HeroCodeLine[],
  currentRole: {
    company: "Mitroz Technology",
    role: "React Developer",
    duration: "July 2025 - Present",
    summary:
      "Building enterprise ERP modules and internal admin dashboards with React.js, TypeScript, TanStack Query, Zustand, Axios, and responsive Tailwind UI.",
  },
  contact: {
    email: "purushottamtulse@gmail.com",
    phone: "9146624275",
  },
} as const;

export const aboutContent = {
  title: "About",
  paragraphs: [
    "I build frontend systems for products where clarity and reliability matter. My work is centered around dashboard interfaces, server-state handling, reusable component architecture, and maintainable UI patterns that hold up in production.",
    "I enjoy translating dense business workflows into screens that feel simple to use. That means thinking carefully about state, loading flows, edge cases, layout consistency, and the little details recruiters and teams notice when they review frontend work.",
  ],
  highlights: [
    {
      label: "Professional summary",
      value: "Enterprise-focused React developer with strong dashboard and API integration experience.",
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
    title: "Frontend Systems",
    description: "Interfaces built for dashboard workflows, scalable state, and maintainable components.",
    icon: "[]",
    items: ["React.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "Data and State",
    description: "API-heavy UI with reliable caching, shared state, and predictable screen behavior.",
    icon: "{}",
    items: ["TanStack Query", "Zustand", "Redux Toolkit", "REST APIs", "Axios"],
  },
  {
    title: "Tooling and Delivery",
    description: "Frontend work shipped with collaboration, debugging, version control, and backend understanding.",
    icon: "</>",
    items: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "Git"],
  },
];

export const skillTraits = [
  "Reusable components over one-off screens",
  "Predictable loading and error states",
  "Responsive layout for real product usage",
  "Performance-minded rendering and clean code",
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
