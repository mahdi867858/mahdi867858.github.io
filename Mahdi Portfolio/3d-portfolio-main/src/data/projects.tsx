import React, { ReactNode } from "react";
import SlideShow from "@/components/slide-show";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { assetPath } from "@/lib/asset-path";

export type ProjectSkillTag = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const iconBadge = (title: string, glyph: string): ProjectSkillTag => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[11px] font-bold tracking-tight">{glyph}</span>,
});

const svgTag = (title: string, src: string): ProjectSkillTag => ({
  title,
  bg: "black",
  fg: "white",
  icon: (
    <span
      role="img"
      aria-label={title}
      className="block bg-current"
      style={{
        width: "1em",
        height: "1em",
        WebkitMaskImage: `url(${assetPath(src)})`,
        maskImage: `url(${assetPath(src)})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  ),
});

export const PROJECT_SKILLS = {
  java: svgTag("Java 24", "/assets/keyboard/logos/java.svg"),
  compiler: iconBadge("Compiler Design", "AST"),
  langDesign: iconBadge("Bangla Syntax", "BN"),
  html: svgTag("HTML", "/assets/keyboard/logos/html.svg"),
  css: svgTag("CSS", "/assets/keyboard/logos/css.svg"),
  js: svgTag("JavaScript", "/assets/keyboard/logos/js.svg"),
  supabase: svgTag("Supabase", "/assets/keyboard/logos/supabase.svg"),
  sql: svgTag("SQL", "/assets/keyboard/logos/sql.svg"),
  database: svgTag("Database Integration", "/assets/keyboard/logos/database.svg"),
  backend: svgTag("Backend Integration", "/assets/keyboard/logos/backend.svg"),
  responsive: svgTag("Responsive Web Design", "/assets/keyboard/logos/responsive.svg"),
  netlify: iconBadge("Netlify", "NT"),
  auth: iconBadge("Authentication", "AUTH"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  shortDescription: string;
  tags: string[];
  src: string;
  bg?: string;
  screenshots: string[];
  skills: { frontend: ProjectSkillTag[]; backend: ProjectSkillTag[] };
  content: React.ReactNode;
  github?: string;
  live?: string;
  statusNote?: string;
};

const projects: Project[] = [
  {
    id: "bornocompiler",
    category: "Compiler Development",
    title: "BornoCompiler",
    shortDescription:
      "A Java-based Bangla programming language compiler developed using Java 24, demonstrating lexical analysis, parsing, AST construction, semantic analysis, and code generation.",
    tags: ["Java 24", "Bangla Compiler", "AST", "Semantic Analysis"],
    src: "/assets/projects-screenshots/bornocompiler/landing.svg",
    screenshots: [
      "/assets/projects-screenshots/bornocompiler/landing.svg",
      "/assets/projects-screenshots/bornocompiler/pipeline.png",
    ],
    skills: {
      frontend: [PROJECT_SKILLS.langDesign, PROJECT_SKILLS.compiler],
      backend: [PROJECT_SKILLS.java],
    },
    github: "https://github.com/mahdi867858/BornoCompiler",
    live: "",
    get content() {
      return (
        <div>
          <TypographyP className="text-lg md:text-xl text-center">
            BornoCompiler is a Java-based compiler project developed using Java
            24 for a simple Bangla programming language.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <ul className="list-disc ml-6 space-y-2 text-muted-foreground mb-6">
            <li>Built with Java 24 and object-oriented compiler architecture.</li>
            <li>
              Supports Bangla keywords and programming constructs through a
              custom lexer, recursive-descent parser, and Abstract Syntax Tree
              (AST).
            </li>
            <li>
              Performs semantic analysis with symbol table tracking, type
              checking, and structured error reporting.
            </li>
            <li>
              Includes intermediate three-address code (TAC) and target code
              generation phases (Python and WebAssembly text format).
            </li>
          </ul>
          <TypographyH3 className="my-4 mt-8">
            Architecture &amp; Preview
          </TypographyH3>
          <SlideShow
            images={[
              "/assets/projects-screenshots/bornocompiler/landing.svg",
              "/assets/projects-screenshots/bornocompiler/pipeline.png",
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "imposter-game",
    category: "Multiplayer Web Game",
    title: "Imposter Game",
    shortDescription:
      "An online multiplayer social deduction game with Supabase backend integration, room creation, invitation links, player joining, and Netlify deployment.",
    tags: ["Multiplayer", "Supabase", "Netlify", "Room Invites"],
    src: "/assets/projects-screenshots/imposter/landing.svg",
    screenshots: ["/assets/projects-screenshots/imposter/landing.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.html, PROJECT_SKILLS.css],
      backend: [
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.database,
        PROJECT_SKILLS.netlify,
      ],
    },
    github: "",
    live: "",
    statusNote: "Repository & Netlify link pending confirmation",
    get content() {
      return (
        <div>
          <TypographyP className="text-lg md:text-xl text-center">
            An online multiplayer social deduction game designed around smooth
            room creation, invite links, and reliable multiplayer gameplay.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">Project Features</TypographyH3>
          <ul className="list-disc ml-6 space-y-2 text-muted-foreground mb-6">
            <li>Supabase backend and database integration for shared room state.</li>
            <li>Room creation workflow with shareable invitation links.</li>
            <li>Multiplayer player joining designed for friends to play together.</li>
            <li>Website deployment managed through Netlify.</li>
            <li>Ongoing focus on reliability and multiplayer functionality.</li>
          </ul>
          <SlideShow
            images={["/assets/projects-screenshots/imposter/landing.svg"]}
          />
        </div>
      );
    },
  },
  {
    id: "personal-profile-card",
    category: "Frontend Web Project",
    title: "Personal Profile Card",
    shortDescription:
      "A clean profile card web project built using HTML and CSS featuring a profile picture and structured personal information.",
    tags: ["HTML", "CSS", "Responsive Layout", "Profile Card"],
    src: "/assets/projects-screenshots/profile-card/landing.svg",
    screenshots: ["/assets/projects-screenshots/profile-card/landing.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.responsive,
      ],
      backend: [],
    },
    github: "https://github.com/mahdi867858/Classwork-0192320012101083",
    live: "",
    get content() {
      return (
        <div>
          <TypographyP className="text-lg md:text-xl text-center">
            A structured personal profile card built using semantic HTML and
            CSS.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">Project Focus</TypographyH3>
          <ul className="list-disc ml-6 space-y-2 text-muted-foreground mb-6">
            <li>Clean card layout authored with semantic HTML and CSS.</li>
            <li>Displays profile picture and concise personal details.</li>
            <li>Hosted on GitHub under mahdi867858.</li>
          </ul>
          <SlideShow
            images={["/assets/projects-screenshots/profile-card/landing.svg"]}
          />
        </div>
      );
    },
  },
  {
    id: "supabase-imposter-platform",
    category: "Full-Stack Backend Platform",
    title: "Supabase Imposter Platform",
    shortDescription:
      "Web application and backend integration project covering database management, authentication-related development, and web and mobile application components.",
    tags: ["Supabase", "SQL", "Authentication", "Web & Mobile"],
    src: "/assets/projects-screenshots/supabase-imposter-platform/landing.svg",
    screenshots: [
      "/assets/projects-screenshots/supabase-imposter-platform/landing.svg",
    ],
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.responsive],
      backend: [
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.sql,
        PROJECT_SKILLS.backend,
        PROJECT_SKILLS.auth,
      ],
    },
    github: "",
    live: "",
    statusNote: "Repository link pending confirmation",
    get content() {
      return (
        <div>
          <TypographyP className="text-lg md:text-xl text-center">
            Backend-focused platform supporting the Imposter ecosystem across
            database management, authentication workflows, and client apps.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">Core Components</TypographyH3>
          <ul className="list-disc ml-6 space-y-2 text-muted-foreground mb-6">
            <li>Web application and backend service integration via Supabase.</li>
            <li>Database management and structured relational storage.</li>
            <li>Authentication-related development and session workflows.</li>
            <li>Web and mobile application components connected to a shared backend.</li>
          </ul>
          <SlideShow
            images={[
              "/assets/projects-screenshots/supabase-imposter-platform/landing.svg",
            ]}
          />
        </div>
      );
    },
  },
];

export default projects;
