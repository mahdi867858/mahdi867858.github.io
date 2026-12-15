import type { Metadata } from "next";
import { config } from "@/data/config";
import ProjectsSection from "@/components/sections/projects";
import ResearchSection from "@/components/sections/research";

export const metadata: Metadata = {
  title: `Projects & Research | ${config.author}`,
  description: `Featured projects (BornoCompiler, Imposter Game, Personal Profile Card, Supabase Imposter Platform) and research interests of ${config.author}.`,
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen pt-28 pb-20">
      <section className="mx-auto max-w-6xl px-4 md:px-8 space-y-3 mb-4">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Portfolio Showcase
        </p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
          Projects &amp; Research
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          Featuring BornoCompiler, Imposter Game, Personal Profile Card,
          Supabase Imposter Platform, and academic research interests.
        </p>
      </section>

      <ProjectsSection standalone />
      <ResearchSection standalone />
    </main>
  );
}
