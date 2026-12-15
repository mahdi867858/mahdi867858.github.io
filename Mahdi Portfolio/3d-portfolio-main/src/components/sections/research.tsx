"use client";

import {
  RESEARCH_INTERESTS,
  RESEARCH_PUBLICATIONS,
  RESEARCH_PUBLICATION_NOTICE,
} from "@/data/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, ExternalLink, FileText, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { cn } from "@/lib/utils";

export default function ResearchSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <SectionWrapper
      id="research"
      className={cn(
        "w-full max-w-6xl mx-auto px-4 md:px-8 pointer-events-auto",
        standalone ? "py-12" : "py-24"
      )}
    >
      <div className="space-y-10">
        {!standalone && (
          <SectionHeader
            id="research"
            title="Research"
            desc="Core academic research interests and publication verification status."
            className="static mb-10 mt-0"
          />
        )}

        {/* Research Interests Grid */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <h3 className="font-display text-xl md:text-2xl font-bold text-foreground">
              Research Interests
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {RESEARCH_INTERESTS.map((interest) => (
              <Card
                key={interest.title}
                className="bg-card/85 backdrop-blur-md border-border hover:border-primary/35 transition-colors"
              >
                <CardHeader className="pb-2">
                  <CardTitle className="font-display text-base md:text-lg leading-snug">
                    {interest.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {interest.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Verified Publications Status */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <h3 className="font-display text-xl md:text-2xl font-bold text-foreground">
                Publications
              </h3>
            </div>
            <Badge variant="outline" className="w-fit text-xs px-3 py-1 gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {RESEARCH_PUBLICATIONS.length > 0
                ? `${RESEARCH_PUBLICATIONS.length} Verified`
                : "Details Pending Confirmation"}
            </Badge>
          </div>

          {RESEARCH_PUBLICATIONS.length === 0 ? (
            <Card className="bg-card/85 backdrop-blur-md border-dashed border-border">
              <CardContent className="p-6 md:p-8 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary/40">
                  <FileText className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-foreground">
                    Publication Record Awaiting Confirmation
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {RESEARCH_PUBLICATION_NOTICE}
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {RESEARCH_PUBLICATIONS.map((pub) => (
                <article key={pub.id}>
                  <Card className="bg-card/85 backdrop-blur-md border-border">
                    <CardHeader className="pb-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <Badge variant="secondary" className="text-xs">
                          {pub.status}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl md:text-2xl font-display leading-snug">
                        {pub.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {pub.notes}
                      </p>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-lg border border-border/70 bg-secondary/25 p-4 text-sm">
                        <div>
                          <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                            Authors
                          </dt>
                          <dd className="mt-0.5 font-medium text-foreground">
                            {pub.authors}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                            Venue
                          </dt>
                          <dd className="mt-0.5 font-medium text-foreground">
                            {pub.journal}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                            DOI
                          </dt>
                          <dd className="mt-0.5 font-medium text-foreground">
                            {pub.doi}
                          </dd>
                        </div>
                      </dl>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {pub.paperUrl && (
                          <a href={pub.paperUrl} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="sm" className="gap-2">
                              <ExternalLink className="h-4 w-4" />
                              Publication Link
                            </Button>
                          </a>
                        )}
                        {pub.pdfUrl && (
                          <a href={pub.pdfUrl} target="_blank" rel="noopener noreferrer">
                            <Button variant="secondary" size="sm" className="gap-2">
                              <FileText className="h-4 w-4" />
                              Read PDF
                            </Button>
                          </a>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}
