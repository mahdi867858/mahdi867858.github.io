"use client";

import React from "react";
import { motion } from "motion/react";
import { Compass, FlaskConical, GraduationCap, Layers, Rocket } from "lucide-react";
import { CAREER_GOALS } from "@/data/constants";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { usePreloader } from "../preloader";

const ICONS = [GraduationCap, Compass, Layers, FlaskConical, Rocket];

const CareerGoalsSection = ({ standalone = false }: { standalone?: boolean }) => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper
      id="career-goals"
      className={cn(
        "flex flex-col items-center justify-center",
        standalone ? "py-12" : "py-24"
      )}
    >
      <div className="w-full max-w-6xl px-4 md:px-8 mx-auto space-y-10 pointer-events-auto">
        {!standalone && (
          <SectionHeader
            id="career-goals"
            title="Career Goals"
            desc="Academic ambitions and long-term direction in computing and research."
            className="static mb-10 mt-0"
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAREER_GOALS.map((goal, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const isFeatured = idx === 0;
            return (
              <motion.article
                key={goal.title}
                className={isFeatured ? "md:col-span-2 lg:col-span-2" : undefined}
                initial={isLoading ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
                viewport={{ once: true, margin: "-40px" }}
              >
                <Card
                  className={cn(
                    "h-full bg-card/85 backdrop-blur-md border-border shadow-sm hover:border-primary/40 transition-colors",
                    isFeatured && "border-emerald-500/35 bg-gradient-to-br from-emerald-500/10 via-card/90 to-card/90"
                  )}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary/50 text-foreground">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        0{idx + 1}
                      </span>
                    </div>
                    <CardTitle className="font-display text-lg md:text-xl leading-snug">
                      {goal.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed">
                      {goal.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.article>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default CareerGoalsSection;
