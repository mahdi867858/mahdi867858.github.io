import type { Metadata } from "next";
import Link from "next/link";
import { config } from "@/data/config";
import { SKILL_CATEGORIES } from "@/data/constants";
import AboutSection from "@/components/sections/about";
import EducationSection from "@/components/sections/education";
import CareerGoalsSection from "@/components/sections/career-goals";
import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";
import { assetPath } from "@/lib/asset-path";

export const metadata: Metadata = {
  title: `About | ${config.author}`,
  description: `Introduction, education, CGPA, technical skills, and career goals for ${config.author}.`,
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-28 pb-20 space-y-6">
      <section className="mx-auto max-w-6xl px-4 md:px-8 space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Academic &amp; Personal Profile
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            About {config.author}
          </h1>
          {config.cvAvailable ? (
            <a href={assetPath(config.cvPath)} download>
              <Button size="sm" className="gap-1.5">
                <FileDown className="h-4 w-4" />
                Download CV
              </Button>
            </a>
          ) : (
            <Link href="/resume">
              <Button size="sm" variant="outline" className="gap-1.5">
                <FileDown className="h-4 w-4" />
                CV / Resume
              </Button>
            </Link>
          )}
        </div>
        <p className="max-w-2xl text-base text-muted-foreground leading-relaxed">
          {config.tagline}
        </p>
      </section>

      <AboutSection standalone />
      <EducationSection standalone />

      <section
        aria-labelledby="about-skills-heading"
        className="mx-auto max-w-6xl px-4 md:px-8 pt-6 space-y-6"
      >
        <h2
          id="about-skills-heading"
          className="font-display text-2xl md:text-3xl font-bold text-foreground"
        >
          Technical Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SKILL_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="rounded-xl border border-border bg-card/85 backdrop-blur-md p-5"
            >
              <h3 className="font-display text-base font-semibold text-foreground mb-1">
                {category.title}
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                {category.description}
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground">
                {category.items.map((item) => (
                  <li key={item.name}>
                    <span className="text-foreground/90">{item.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <CareerGoalsSection standalone />
    </main>
  );
}
