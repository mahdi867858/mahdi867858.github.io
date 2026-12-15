"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import HeroSection from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import EducationSection from "@/components/sections/education";
import SkillsSection from "@/components/sections/skills";
import SkillsCategoriesGrid from "@/components/sections/skills-categories";
import ProjectsSection from "@/components/sections/projects";
import ResearchSection from "@/components/sections/research";
import CareerGoalsSection from "@/components/sections/career-goals";
import ContactSection from "@/components/sections/contact";

function MainPage() {
  return (
    <SmoothScroll>
      <AnimatedBackground />
      <main className={cn("bg-transparent canvas-overlay-mode")}>
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <section className="pb-20 pt-6">
          <SkillsCategoriesGrid />
        </section>
        <ProjectsSection />
        <ResearchSection />
        <CareerGoalsSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}

export default MainPage;
