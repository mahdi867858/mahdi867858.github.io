"use client";
import React, { useState } from "react";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogTrigger,
} from "../ui/responsive-dialog";
import { FloatingDock } from "../ui/floating-dock";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { ArrowUpRight, Github, Layers } from "lucide-react";
import { motion } from "motion/react";
import projects, { Project } from "@/data/projects";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import ScrollingPreview from "../scrolling-preview";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { assetPath } from "@/lib/asset-path";
import { usePerfProfile } from "@/hooks/use-perf-profile";

const ProjectsSection = ({ standalone = false }: { standalone?: boolean }) => {
  return (
    <SectionWrapper
      id="projects"
      className={
        standalone
          ? "max-w-6xl mx-auto px-4 md:px-8 py-12"
          : "max-w-6xl mx-auto px-4 md:px-8 py-24"
      }
    >
      {!standalone && (
        <SectionHeader
          id="projects"
          title="Projects"
          desc="Featured compiler, multiplayer web, frontend, and Supabase backend projects."
          className="static mb-12 mt-0"
        />
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pointer-events-auto">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export const ProjectCard = ({ project }: { project: Project }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { reducedMotion } = usePerfProfile();

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 6, y: px * 6 });
  };

  const resetTilt = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={resetTilt}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: isHovered ? "transform 0.1s ease-out" : "transform 0.35s ease-out",
      }}
      className="flex flex-col rounded-2xl border border-border bg-card/85 backdrop-blur-md overflow-hidden shadow-md hover:border-primary/40 hover:shadow-xl"
    >
      <ResponsiveDialog>
        <ResponsiveDialogTrigger asChild>
          <button
            type="button"
            className="group relative w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            style={{ aspectRatio: "3/2" }}
            onFocus={() => setIsHovered(true)}
            onBlur={resetTilt}
            aria-label={`Open details for ${project.title}`}
          >
            <ScrollingPreview
              src={assetPath(project.src)}
              alt={`${project.title} preview`}
              bg={project.bg ? assetPath(project.bg) : undefined}
              isHovered={isHovered}
            />
            <div className="absolute w-full h-24 bottom-0 left-0 bg-gradient-to-t from-background via-background/85 to-transparent pointer-events-none z-10">
              <div className="flex flex-col h-full items-start justify-end p-4">
                <Badge variant="secondary" className="mb-1 text-[11px]">
                  {project.category}
                </Badge>
                <h3 className="font-display text-lg md:text-xl font-bold text-foreground">
                  {project.title}
                </h3>
              </div>
            </div>
          </button>
        </ResponsiveDialogTrigger>

        <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.shortDescription}
            </p>
            <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} tags`}>
              {project.tags.map((tag) => (
                <li key={tag}>
                  <Badge variant="outline" className="text-[11px] font-normal">
                    {tag}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border/60">
            {project.github ? (
              <Link href={project.github} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </Button>
              </Link>
            ) : project.statusNote ? (
              <span className="text-[11px] text-muted-foreground italic">
                {project.statusNote}
              </span>
            ) : null}

            {project.live && (
              <Link href={project.live} target="_blank" rel="noopener noreferrer">
                <Button variant="default" size="sm" className="gap-1.5 text-xs">
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            )}

            <ResponsiveDialogTrigger asChild>
              <Button variant="ghost" size="sm" className="ml-auto gap-1.5 text-xs">
                <Layers className="h-3.5 w-3.5" />
                Details
              </Button>
            </ResponsiveDialogTrigger>
          </div>
        </div>

        <ResponsiveDialogContent className="md:max-w-4xl md:h-[85vh] md:!flex md:flex-col md:overflow-hidden md:p-0 md:gap-0">
          <div className="shrink-0 border-b border-border bg-background/85 backdrop-blur-sm px-6 md:px-8 py-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 min-w-0">
                <h4 className="font-display text-xl md:text-2xl font-bold text-foreground tracking-tight truncate">
                  {project.title}
                </h4>
                <span className="shrink-0 text-[11px] uppercase tracking-widest text-muted-foreground border border-border rounded-full px-3 py-0.5">
                  {project.category}
                </span>
              </div>
              <div className="shrink-0 flex items-center gap-4">
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:underline underline-offset-4"
                  >
                    <Github className="h-3.5 w-3.5" />
                    View on GitHub
                  </Link>
                )}
                {project.live && (
                  <Link href={project.live} target="_blank" rel="noopener noreferrer">
                    <button className="group flex items-center gap-2 bg-primary text-primary-foreground text-sm font-medium px-4 py-1.5 rounded-full hover:bg-primary/80 transition-colors">
                      Visit
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </Link>
                )}
              </div>
            </div>
          </div>

          <ScrollArea className="flex-1" type="always" data-lenis-prevent>
            <div className="px-6 md:px-8 py-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex flex-col md:flex-row gap-6 md:gap-10 mb-8"
              >
                {project.skills.frontend?.length > 0 && (
                  <div className="flex flex-col items-center md:items-start gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                      Frontend &amp; Design
                    </span>
                    <FloatingDock items={project.skills.frontend} />
                  </div>
                )}
                {project.skills.backend?.length > 0 && (
                  <div className="flex flex-col items-center md:items-start gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                      Core &amp; Backend
                    </span>
                    <FloatingDock items={project.skills.backend} />
                  </div>
                )}
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8" />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {project.content}
              </motion.div>
            </div>
          </ScrollArea>
        </ResponsiveDialogContent>
      </ResponsiveDialog>
    </article>
  );
};

export default ProjectsSection;
