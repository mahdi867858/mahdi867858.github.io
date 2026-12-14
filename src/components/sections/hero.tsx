"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { FileDown, FolderGit2, Mail, Phone } from "lucide-react";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiFacebook, SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import { assetPath } from "@/lib/asset-path";
import SectionWrapper from "../ui/section-wrapper";

const Blur = ({
  animate,
  delay,
  children,
}: {
  animate: boolean;
  delay: number;
  children: React.ReactNode;
}) => (animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>);

const Box = ({
  animate,
  delay,
  children,
}: {
  animate: boolean;
  delay: number;
  children: React.JSX.Element;
}) =>
  animate ? (
    <BoxReveal delay={delay} width="fit-content">
      {children}
    </BoxReveal>
  ) : (
    <div style={{ width: "fit-content" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full min-h-screen flex items-center")}>
      <div className="mx-auto w-full max-w-7xl px-4 md:px-10 pt-24 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left Column: Introduction & CTAs */}
          <div className="md:col-span-7 z-[2] flex flex-col items-start text-left">
            <Blur animate={!isLoading} delay={0.35}>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground mb-3">
                Hi, I am {config.preferredName}
              </p>
            </Blur>

            <Blur animate={!isLoading} delay={0.6}>
              <h1 className="font-display font-bold tracking-tight text-foreground leading-[1.08] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">
                {config.author}
              </h1>
            </Blur>

            <Blur animate={!isLoading} delay={0.85}>
              <p className="mt-4 text-base sm:text-lg md:text-xl font-semibold text-foreground/95">
                {config.professionalTitle}
              </p>
              <p className="mt-1 text-sm sm:text-base text-muted-foreground">
                {config.university} · {config.location}
              </p>
            </Blur>

            <Blur animate={!isLoading} delay={1.05}>
              <p className="mt-5 max-w-xl text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                {config.tagline}
              </p>
            </Blur>

            <div className="mt-8 flex flex-wrap items-center gap-3 pointer-events-auto">
              <Box animate={!isLoading} delay={1.2}>
                <Link href="#projects">
                  <Button className="flex items-center gap-2">
                    <FolderGit2 className="h-4 w-4" />
                    View Projects
                  </Button>
                </Link>
              </Box>

              <Link href="#contact">
                <Button variant="outline">Contact Me</Button>
              </Link>

              {config.cvAvailable ? (
                <a href={assetPath(config.cvPath)} download>
                  <Button variant="secondary" className="gap-2">
                    <FileDown className="h-4 w-4" />
                    Download CV
                  </Button>
                </a>
              ) : (
                <Link href="/resume">
                  <Button variant="secondary" className="gap-2">
                    <FileDown className="h-4 w-4" />
                    CV / Resume
                  </Button>
                </Link>
              )}

              <div className="flex items-center gap-2 ml-0 sm:ml-2">
                <Link
                  href={config.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                >
                  <Button variant="outline" size="icon" title={`GitHub: @${config.githubUsername}`}>
                    <SiGithub size={18} />
                  </Button>
                </Link>
                {config.social.linkedin && (
                  <Link
                    href={config.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                  >
                    <Button variant="outline" size="icon" title="LinkedIn Profile">
                      <SiLinkedin size={17} />
                    </Button>
                  </Link>
                )}
                {config.social.facebook && (
                  <Link
                    href={config.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook Profile"
                  >
                    <Button variant="outline" size="icon" title="Facebook Profile">
                      <SiFacebook size={17} />
                    </Button>
                  </Link>
                )}
                {config.email && (
                  <a href={`mailto:${config.email}`} aria-label="Send Email">
                    <Button variant="outline" size="icon" title={config.email}>
                      <Mail className="h-4 w-4" />
                    </Button>
                  </a>
                )}
                {config.phone && (
                  <a href={`tel:${config.phone}`} aria-label="Call Phone">
                    <Button variant="outline" size="icon" title={config.phone}>
                      <Phone className="h-4 w-4" />
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Real Profile Portrait (4:3 framing matches 478x345 natural ratio) */}
          <div className="md:col-span-5 z-[2] flex justify-center md:justify-end pointer-events-auto">
            <Blur animate={!isLoading} delay={0.8}>
              <figure className="relative w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[440px] rounded-3xl border border-border/70 bg-card/75 p-3 shadow-2xl backdrop-blur-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-secondary/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetPath(config.profileImage)}
                    alt={`Portrait of ${config.author}`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-2 px-1 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground truncate">
                    4th Year CSE · {config.university}
                  </span>
                  <span className="shrink-0 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-foreground">
                    CGPA 3.69
                  </span>
                </figcaption>
              </figure>
            </Blur>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-[50%] translate-x-[-50%] z-[2]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
