// Order defines the 3D keycap layout (5 columns x 3 rows = 15 confirmed skills)
export const KEYBOARD_COLUMNS = 5;

export enum SkillNames {
  JAVA = "java",
  JS = "js",
  HTML = "html",
  CSS = "css",
  BASH = "bash",
  FRONTEND = "frontend",
  RESPONSIVE = "responsive",
  BACKEND = "backend",
  SUPABASE = "supabase",
  SQL = "sql",
  DATABASE = "database",
  OS = "os",
  LINUX = "linux",
  ML = "ml",
  AI = "ai",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyC. Defaults to the displayed key order. */
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JAVA]: {
    id: 1,
    name: "java",
    label: "Java",
    shortDescription: "Used for BornoCompiler with Java 24.",
    color: "#f97316",
    icon: "/assets/keyboard/logos/java.svg",
    keyboardIcon: "/assets/keyboard/logos/java.svg",
    keyboardColor: "#ea580c",
  },
  [SkillNames.JS]: {
    id: 2,
    name: "js",
    label: "JavaScript",
    shortDescription: "Client-side scripting and web interactivity.",
    color: "#f0db4f",
    icon: "/assets/keyboard/logos/js.svg",
    keyboardIcon: "/assets/keyboard/logos/js.svg",
    keyboardColor: "#d97706",
  },
  [SkillNames.HTML]: {
    id: 3,
    name: "html",
    label: "HTML",
    shortDescription: "Semantic page structure and accessible markup.",
    color: "#e34f26",
    icon: "/assets/keyboard/logos/html.svg",
    keyboardIcon: "/assets/keyboard/logos/html.svg",
    keyboardColor: "#dc2626",
  },
  [SkillNames.CSS]: {
    id: 4,
    name: "css",
    label: "CSS",
    shortDescription: "Layout, styling, and responsive visual polish.",
    color: "#264de4",
    icon: "/assets/keyboard/logos/css.svg",
    keyboardIcon: "/assets/keyboard/logos/css.svg",
    keyboardColor: "#2563eb",
  },
  [SkillNames.BASH]: {
    id: 5,
    name: "bash",
    label: "Bash",
    shortDescription: "Shell scripting and command-line workflows.",
    color: "#22c55e",
    icon: "/assets/keyboard/logos/bash.svg",
    keyboardIcon: "/assets/keyboard/logos/bash.svg",
    keyboardColor: "#15803d",
  },
  [SkillNames.FRONTEND]: {
    id: 6,
    name: "frontend",
    label: "Frontend Dev",
    shortDescription: "Building clean, interactive user interfaces.",
    color: "#38bdf8",
    icon: "/assets/keyboard/logos/frontend.svg",
    keyboardIcon: "/assets/keyboard/logos/frontend.svg",
    keyboardColor: "#0284c7",
  },
  [SkillNames.RESPONSIVE]: {
    id: 7,
    name: "responsive",
    label: "Responsive UI",
    shortDescription: "Layouts tuned for desktop, tablet, and mobile.",
    color: "#06b6d4",
    icon: "/assets/keyboard/logos/responsive.svg",
    keyboardIcon: "/assets/keyboard/logos/responsive.svg",
    keyboardColor: "#0e7490",
  },
  [SkillNames.BACKEND]: {
    id: 8,
    name: "backend",
    label: "Backend Integr.",
    shortDescription: "Connecting web and mobile apps with backend services.",
    color: "#6366f1",
    icon: "/assets/keyboard/logos/backend.svg",
    keyboardIcon: "/assets/keyboard/logos/backend.svg",
    keyboardColor: "#4338ca",
  },
  [SkillNames.SUPABASE]: {
    id: 9,
    name: "supabase",
    label: "Supabase",
    shortDescription: "Database, auth, and multiplayer room backends.",
    color: "#3ecf8e",
    icon: "/assets/keyboard/logos/supabase.svg",
    keyboardIcon: "/assets/keyboard/logos/supabase.svg",
    keyboardColor: "#059669",
  },
  [SkillNames.SQL]: {
    id: 10,
    name: "sql",
    label: "SQL",
    shortDescription: "Structured queries and relational data handling.",
    color: "#0ea5e9",
    icon: "/assets/keyboard/logos/sql.svg",
    keyboardIcon: "/assets/keyboard/logos/sql.svg",
    keyboardColor: "#0369a1",
  },
  [SkillNames.DATABASE]: {
    id: 11,
    name: "database",
    label: "DB Integration",
    shortDescription: "Integrating persistent storage into applications.",
    color: "#14b8a6",
    icon: "/assets/keyboard/logos/database.svg",
    keyboardIcon: "/assets/keyboard/logos/database.svg",
    keyboardColor: "#0f766e",
  },
  [SkillNames.OS]: {
    id: 12,
    name: "os",
    label: "Operating Sys",
    shortDescription: "Core operating system concepts and processes.",
    color: "#64748b",
    icon: "/assets/keyboard/logos/os.svg",
    keyboardIcon: "/assets/keyboard/logos/os.svg",
    keyboardColor: "#334155",
  },
  [SkillNames.LINUX]: {
    id: 13,
    name: "linux",
    label: "Linux",
    shortDescription: "Unix-like environment and terminal workflows.",
    color: "#94a3b8",
    icon: "/assets/keyboard/logos/linux.svg",
    keyboardIcon: "/assets/keyboard/logos/linux.svg",
    keyboardColor: "#27272a",
  },
  [SkillNames.ML]: {
    id: 14,
    name: "ml",
    label: "Machine Learn",
    shortDescription: "Foundations of machine learning models and workflows.",
    color: "#a855f7",
    icon: "/assets/keyboard/logos/ml.svg",
    keyboardIcon: "/assets/keyboard/logos/ml.svg",
    keyboardColor: "#7e22ce",
  },
  [SkillNames.AI]: {
    id: 15,
    name: "ai",
    label: "AI",
    shortDescription: "Artificial Intelligence theory and applications.",
    color: "#ec4899",
    icon: "/assets/keyboard/logos/ai.svg",
    keyboardIcon: "/assets/keyboard/logos/ai.svg",
    keyboardColor: "#be185d",
  },
};

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  items: { name: string; icon: string }[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages and scripting used across coursework and projects.",
    items: [
      { name: "Java", icon: "/assets/keyboard/logos/java.svg" },
      { name: "JavaScript", icon: "/assets/keyboard/logos/js.svg" },
      { name: "HTML", icon: "/assets/keyboard/logos/html.svg" },
      { name: "CSS", icon: "/assets/keyboard/logos/css.svg" },
      { name: "Bash", icon: "/assets/keyboard/logos/bash.svg" },
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    description: "Responsive interfaces and connected web application workflows.",
    items: [
      { name: "Frontend Development", icon: "/assets/keyboard/logos/frontend.svg" },
      { name: "Responsive Web Design", icon: "/assets/keyboard/logos/responsive.svg" },
      { name: "Backend Integration", icon: "/assets/keyboard/logos/backend.svg" },
    ],
  },
  {
    id: "database-backend",
    title: "Database & Backend",
    description: "Relational modeling, persistence, and backend platform integration.",
    items: [
      { name: "Supabase", icon: "/assets/keyboard/logos/supabase.svg" },
      { name: "SQL", icon: "/assets/keyboard/logos/sql.svg" },
      { name: "Database Integration", icon: "/assets/keyboard/logos/database.svg" },
    ],
  },
  {
    id: "computer-science",
    title: "Computer Science",
    description: "Systems fundamentals and intelligent computing areas.",
    items: [
      { name: "Operating Systems", icon: "/assets/keyboard/logos/os.svg" },
      { name: "Linux", icon: "/assets/keyboard/logos/linux.svg" },
      { name: "Machine Learning", icon: "/assets/keyboard/logos/ml.svg" },
      { name: "Artificial Intelligence", icon: "/assets/keyboard/logos/ai.svg" },
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Science in Computer Science & Engineering",
  shortDegree: "B.Sc. in Computer Science & Engineering",
  department: "Department of Computer Science & Engineering",
  institution: "Leading University, Sylhet, Bangladesh",
  academicLevel: "Fourth Year (4th Year)",
  currentCgpa: "3.69",
  remainingSemesters: "Approx. 2 semesters & 30 credits",
  highlights: [
    "Completing undergraduate studies in Computer Science & Engineering at Leading University, Sylhet, Bangladesh.",
    "Currently in the fourth year with a CGPA of 3.69 and approximately 2 semesters (30 credits) remaining.",
    "Focused on practical software development alongside Artificial Intelligence, Data Science, and Cybersecurity.",
  ],
};

export const ACADEMIC_RESULTS_TABLE = [
  {
    record: "Degree Program",
    detail: "B.Sc. in Computer Science & Engineering",
    status: "In Progress",
  },
  {
    record: "Institution",
    detail: "Leading University, Sylhet, Bangladesh",
    status: "Enrolled",
  },
  {
    record: "Department",
    detail: "Computer Science & Engineering",
    status: "Active",
  },
  {
    record: "Academic Level",
    detail: "4th Year (Fourth Year)",
    status: "Current Year",
  },
  {
    record: "Current CGPA",
    detail: "3.69",
    status: "Current Record",
  },
  {
    record: "Remaining",
    detail: "Approximately 2 semesters and 30 credits",
    status: "Ongoing",
  },
];

export const RESEARCH_INTERESTS = [
  {
    title: "Artificial Intelligence",
    description:
      "Exploring intelligent systems, reasoning, and practical AI applications that solve real-world problems.",
  },
  {
    title: "Machine Learning",
    description:
      "Studying data-driven modeling, learning algorithms, and dependable evaluation methodologies.",
  },
  {
    title: "Data Science",
    description:
      "Extracting structured insights from real datasets through statistical reasoning and analytical workflows.",
  },
  {
    title: "Cybersecurity",
    description:
      "Understanding system security fundamentals, defensive thinking, and resilient software practices.",
  },
  {
    title: "AI-Powered Creative Applications",
    description:
      "Investigating how modern AI tools can assist creativity, content workflows, and interactive software.",
  },
  {
    title: "Human-AI Collaboration",
    description:
      "Examining how people and intelligent systems work together effectively, safely, and transparently.",
  },
];

export type ResearchPublication = {
  id: number;
  title: string;
  authors: string;
  journal: string;
  status: string;
  doi: string;
  paperUrl: string;
  pdfUrl: string;
  notes: string;
};

// Keep empty until publication count and bibliographic details are confirmed.
// Do not add fabricated titles, citations, or counts.
export const RESEARCH_PUBLICATIONS: ResearchPublication[] = [];

export const RESEARCH_PUBLICATION_NOTICE =
  "Publication count and bibliographic details require confirmation. Verified paper titles, venues, co-authors, and DOIs will be listed here once finalized.";

export const CAREER_GOALS = [
  {
    title: "Postgraduate Study in Scotland",
    description:
      "Pursue a Master's degree in Scotland to deepen academic training and gain international research exposure.",
  },
  {
    title: "Specialization Track",
    description:
      "Specialize in Artificial Intelligence, Data Science, or Cybersecurity at the graduate level.",
  },
  {
    title: "Practical Software Engineering",
    description:
      "Continuously strengthen practical software engineering, architecture, and problem-solving skills.",
  },
  {
    title: "Research & Innovation",
    description:
      "Contribute to academic research and technological innovation with rigorous, verifiable work.",
  },
  {
    title: "Impactful Software Products",
    description:
      "Build reliable, user-focused software products that deliver practical value to real-world users.",
  },
];

export const themeDisclaimers = {
  light: [
    "Switching to light mode — clean, bright, and high-contrast!",
    "Entering daylight view for effortless reading.",
    "Light theme enabled. Easy to switch back anytime!",
  ],
  dark: [
    "Welcome back to dark mode.",
    "Dark theme restored — low glare, crisp focus.",
    "Back to the cosmic dark palette.",
  ],
};
