"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Download, ArrowLeft, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import ResumeDoodle from "./resume-doodle";
import { config } from "@/data/config";
import { assetPath } from "@/lib/asset-path";

export default function ResumeView() {
  const cvHref = assetPath(config.cvPath);

  return (
    <main className="flex min-h-screen flex-col font-sans pt-20 pb-16">
      <div className="mx-auto w-full max-w-4xl shrink-0 px-4 pt-6">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>

          {config.cvAvailable ? (
            <a href={cvHref} download>
              <Button className="flex gap-2 text-sm">
                <Download className="h-4 w-4" />
                Download CV PDF
              </Button>
            </a>
          ) : (
            <Button disabled className="flex gap-2 text-sm">
              <Download className="h-4 w-4" />
              Download CV (Upload PDF First)
            </Button>
          )}
        </motion.div>
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-1 items-center justify-center px-4">
        {config.cvAvailable ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="aspect-[210/297] w-full overflow-hidden rounded-2xl bg-white shadow-xl"
          >
            <ResumeDoodle
              src={`${cvHref}#toolbar=0&navpanes=0&view=FitH`}
              title={`${config.author} — CV`}
            />
          </motion.div>
        ) : (
          <section className="w-full rounded-2xl border border-dashed border-border bg-card/85 backdrop-blur-md p-8 md:p-12 text-center space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-secondary/40">
              <FileText className="h-7 w-7 text-foreground" />
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              Curriculum Vitae Placeholder
            </h1>
            <p className="mx-auto max-w-xl text-sm md:text-base text-muted-foreground leading-relaxed">
              No fake CV was generated. When your official resume PDF is ready,
              save it to the path below and set{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                cvAvailable: true
              </code>{" "}
              in{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                src/data/config.ts
              </code>
              :
            </p>
            <div className="mx-auto max-w-xl rounded-xl border border-border bg-secondary/30 p-4 font-mono text-xs sm:text-sm text-foreground break-all">
              3d-portfolio-main/{config.expectedCvPath}
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link href="/about">
                <Button variant="outline">View Academic Profile</Button>
              </Link>
              <Link href="/contact">
                <Button variant="secondary">Contact Mahdi</Button>
              </Link>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
