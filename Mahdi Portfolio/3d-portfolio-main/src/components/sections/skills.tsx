"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { SKILLS } from "@/data/constants";
import { enableMotion, usePerfProfile } from "@/hooks/use-perf-profile";
import { cn } from "@/lib/utils";
import { useSceneStatus } from "@/lib/scene-health";
import { assetPath } from "@/lib/asset-path";
import { useKeyboardSounds } from "../keyboard/use-keyboard-sounds";
import { Button } from "../ui/button";
import { Sparkles, Volume2 } from "lucide-react";

/**
 * Skills are visible HTML until the 3D keyboard scene is ready, and remain
 * available to assistive technology while the 3D keyboard is displayed.
 * Reduced motion, unavailable WebGL, and scene failures keep the grid visible.
 */
const SkillsSection = () => {
  const { disable3D, ready, rawReducedMotion, motionEnabled, lowEnd } = usePerfProfile();
  const sceneStatus = useSceneStatus();
  const showGrid = !ready || disable3D || sceneStatus !== "ready";
  const playSound = useKeyboardSounds();
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const canEnable3D = ready && !lowEnd && rawReducedMotion && !motionEnabled;

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [showGrid]);

  return (
    <SectionWrapper
      id="skills"
      className={
        showGrid
          ? "flex w-full flex-col justify-center py-24"
          : "w-full h-screen md:h-[135dvh] pointer-events-none"
      }
    >
      <SectionHeader
        id="skills"
        title="Skills"
        desc={
          showGrid
            ? "Click or press any skill key below for interactive sound and details."
            : "(hint: hover, click, or press Q–T, A–G, Z–B keys on the 3D keyboard for sound)"
        }
        className={showGrid ? "static mb-8" : undefined}
      />

      {showGrid && canEnable3D && (
        <div className="mx-auto mb-8 flex justify-center px-4 pointer-events-auto">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={enableMotion}
            className="gap-2 rounded-full"
          >
            <Sparkles className="h-4 w-4" />
            Enable Interactive 3D Keyboard
          </Button>
        </div>
      )}

      {showGrid && (
        <p className="mx-auto mb-6 flex items-center justify-center gap-2 px-4 text-xs text-muted-foreground">
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {activeSkill
              ? activeSkill
              : "Tap any keycap to play mechanical switch sound"}
          </span>
        </p>
      )}

      <ul
        className={
          showGrid
            ? "mx-auto grid w-full max-w-5xl grid-cols-2 gap-3 px-4 sm:grid-cols-3 sm:gap-4 md:grid-cols-5"
            : "sr-only"
        }
      >
        {Object.values(SKILLS).map((skill) => (
          <li key={skill.name} className="pointer-events-auto">
            <button
              type="button"
              style={{ "--skill": skill.color } as CSSProperties}
              onPointerDown={() => {
                playSound(true);
                setActiveSkill(`${skill.label} — ${skill.shortDescription}`);
              }}
              onPointerUp={() => playSound(false)}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
                  playSound(true);
                  setActiveSkill(`${skill.label} — ${skill.shortDescription}`);
                }
              }}
              onKeyUp={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  playSound(false);
                }
              }}
              className={cn(
                "w-full h-full cursor-pointer",
                "group relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl p-4",
                "border border-border/70 bg-card/75 backdrop-blur-sm",
                "transition-[transform,border-color,background-color,box-shadow] duration-200",
                "hover:-translate-y-1 hover:border-[var(--skill)] hover:bg-card active:translate-y-0.5",
                "hover:shadow-[0_10px_40px_-12px_var(--skill)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              )}
            >
              <span
                aria-hidden
                style={{ background: "var(--skill)" }}
                className="pointer-events-none absolute -top-6 h-16 w-16 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-60"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath(skill.icon)}
                alt=""
                aria-hidden="true"
                width={40}
                height={40}
                loading="lazy"
                className="relative size-9 object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-110 md:size-10 invert dark:invert-0"
              />
              <span className="relative text-center text-xs font-medium text-foreground/85 transition-colors group-hover:text-foreground">
                {skill.label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
};

export default SkillsSection;
