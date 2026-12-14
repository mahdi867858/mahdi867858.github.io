"use client";

import {
  ACADEMIC_RESULTS_TABLE,
  EDUCATION,
} from "@/data/constants";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { usePreloader } from "../preloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

const EducationSection = ({ standalone = false }: { standalone?: boolean }) => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper
      id="education"
      className={cn(
        "flex flex-col items-center justify-center",
        standalone ? "py-12" : "py-24"
      )}
    >
      <div className="w-full max-w-6xl px-4 md:px-8 mx-auto space-y-10 pointer-events-auto">
        {!standalone && (
          <SectionHeader
            id="education"
            title="Education"
            desc="Academic journey at Leading University, Sylhet, Bangladesh."
            className="static mb-10 mt-0"
          />
        )}

        <motion.article
          key={isLoading ? "static-edu" : "reveal-edu"}
          initial={isLoading ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <Card className="bg-card/85 backdrop-blur-md text-card-foreground border-border shadow-md hover:border-primary/30 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>{EDUCATION.department}</span>
                  </div>
                  <CardTitle className="text-xl md:text-2xl font-bold tracking-tight">
                    {EDUCATION.degree}
                  </CardTitle>
                  <p className="text-base font-medium text-muted-foreground">
                    {EDUCATION.institution}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 lg:justify-end">
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-center">
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      CGPA
                    </p>
                    <p className="font-display text-2xl font-bold text-foreground">
                      {EDUCATION.currentCgpa}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-secondary/40 px-4 py-2.5 text-center">
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      Year
                    </p>
                    <p className="font-display text-lg font-bold text-foreground">
                      4th Year
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-secondary/40 px-4 py-2.5 text-center">
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      Remaining
                    </p>
                    <p className="font-display text-sm font-bold text-foreground">
                      ~2 Sem · 30 Credits
                    </p>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <ul className="list-disc list-outside ml-5 space-y-2 text-sm md:text-base text-muted-foreground leading-relaxed">
                {EDUCATION.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">B.Sc. in CSE</Badge>
                <Badge variant="outline">Leading University</Badge>
                <Badge variant="outline">Sylhet, Bangladesh</Badge>
                <Badge variant="outline">Fourth Year</Badge>
                <Badge variant="outline">CGPA 3.69</Badge>
              </div>
            </CardContent>
          </Card>
        </motion.article>

        <article className="rounded-xl border border-border bg-card/85 backdrop-blur-md p-6 shadow-sm">
          <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-foreground">
              Academic Overview
            </h3>
            <span className="text-xs text-muted-foreground">
              Undergraduate enrollment summary
            </span>
          </div>
          <div className="w-full overflow-x-auto">
            <table className="portfolio-table w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                    Academic Field
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                    Details
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {ACADEMIC_RESULTS_TABLE.map((row) => (
                  <tr
                    key={row.record}
                    className="border-b border-border/60 last:border-b-0 transition-colors hover:bg-secondary/30"
                  >
                    <th scope="row" className="px-4 py-3 font-medium text-foreground">
                      {row.record}
                    </th>
                    <td className="px-4 py-3 text-muted-foreground">
                      {row.detail}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary" className="text-xs font-normal">
                        {row.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </div>
    </SectionWrapper>
  );
};

export default EducationSection;
