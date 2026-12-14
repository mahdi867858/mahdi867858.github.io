"use client";

import React from "react";
import { motion } from "motion/react";
import { GraduationCap, MapPin, School, Sparkles, User } from "lucide-react";
import { config } from "@/data/config";
import { EDUCATION } from "@/data/constants";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { usePreloader } from "../preloader";

const AboutSection = ({ standalone = false }: { standalone?: boolean }) => {
  const { isLoading } = usePreloader();

  const facts = [
    { icon: User, label: "Full Name", value: config.author },
    { icon: Sparkles, label: "Preferred Name", value: config.preferredName },
    { icon: School, label: "University", value: config.university },
    { icon: GraduationCap, label: "Academic Year", value: EDUCATION.academicLevel },
    { icon: MapPin, label: "Location", value: config.location },
  ];

  return (
    <SectionWrapper
      id="about"
      className={cn(
        "flex flex-col items-center justify-center",
        standalone ? "py-10" : "py-24"
      )}
    >
      <div className="w-full max-w-6xl px-4 md:px-8 mx-auto space-y-10 pointer-events-auto">
        {!standalone && (
          <SectionHeader
            id="about"
            title="About Me"
            desc="Personal introduction, technical curiosity, and academic background."
            className="static mb-10 mt-0"
          />
        )}

        <motion.div
          key={isLoading ? "static-about" : "reveal-about"}
          initial={isLoading ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          <Card className="lg:col-span-7 bg-card/85 backdrop-blur-md border-border shadow-md">
            <CardContent className="p-6 md:p-8 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Introduction
              </p>
              <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                {config.introParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 ? "text-foreground/95 font-medium" : undefined}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  "Artificial Intelligence",
                  "Data Science",
                  "Cybersecurity",
                  "Software Development",
                  "Scotland M.Sc. Goal",
                ].map((item) => (
                  <Badge key={item} variant="secondary" className="font-normal">
                    {item}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5 bg-card/85 backdrop-blur-md border-border shadow-md">
            <CardContent className="p-6 md:p-8 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Profile Snapshot
              </p>
              <dl className="space-y-3">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3 rounded-xl border border-border/70 bg-secondary/30 p-3.5"
                  >
                    <Icon
                      className="h-4 w-4 mt-0.5 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                        {label}
                      </dt>
                      <dd className="text-sm font-semibold text-foreground break-words">
                        {value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
