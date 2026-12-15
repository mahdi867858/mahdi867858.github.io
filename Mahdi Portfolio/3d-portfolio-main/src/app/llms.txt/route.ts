import { config } from "@/data/config";
import {
  CAREER_GOALS,
  EDUCATION,
  RESEARCH_INTERESTS,
  RESEARCH_PUBLICATIONS,
  RESEARCH_PUBLICATION_NOTICE,
} from "@/data/constants";
import projects from "@/data/projects";
import { getBlogPosts } from "@/lib/mdx";

export const dynamic = "force-static";

export function GET() {
  const projectLines = projects.map((p) => {
    const source = p.github ? ` (source: ${p.github})` : "";
    return `- ${p.title}: ${p.category} — ${p.shortDescription}${source}`;
  });

  const interestLines = RESEARCH_INTERESTS.map((r) => `- ${r.title}`);
  const goalLines = CAREER_GOALS.map((g) => `- ${g.title}: ${g.description}`);

  const posts = getBlogPosts().map(
    (post) => `- [${post.metadata.title}](${config.site}/blogs/${post.slug})`
  );

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    `Site: ${config.site}`,
    "",
    "## Education",
    "",
    `- ${EDUCATION.degree} — ${EDUCATION.institution}`,
    `- Academic Level: ${EDUCATION.academicLevel} (CGPA: ${EDUCATION.currentCgpa}, Remaining: ${EDUCATION.remainingSemesters})`,
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Research Interests",
    "",
    ...interestLines,
    "",
    "## Publications",
    "",
    RESEARCH_PUBLICATIONS.length > 0
      ? `- Verified Publications: ${RESEARCH_PUBLICATIONS.length}`
      : `- ${RESEARCH_PUBLICATION_NOTICE}`,
    "",
    "## Career Goals",
    "",
    ...goalLines,
    "",
    "## Pages",
    "",
    `- Home: ${config.site}/`,
    `- About: ${config.site}/about`,
    `- Projects: ${config.site}/projects`,
    `- Contact: ${config.site}/contact`,
    `- Resume: ${config.site}/resume`,
    ...posts,
    "",
    "## Contact",
    "",
    `- Email: ${config.email}`,
    `- Phone: ${config.phone}`,
    `- GitHub: ${config.social.github}`,
    `- LinkedIn: ${config.social.linkedin}`,
    `- Facebook: ${config.social.facebook}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
