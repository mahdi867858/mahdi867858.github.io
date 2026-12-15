"use client";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiGithub, SiLinkedin } from "react-icons/si";
import { Button } from "../ui/button";

const ContactSection = ({ standalone = false }: { standalone?: boolean }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(config.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in some non-HTTPS contexts
    }
  };

  return (
    <SectionWrapper
      id="contact"
      className={
        standalone
          ? "max-w-6xl mx-auto px-4 md:px-8 py-12"
          : "max-w-6xl mx-auto px-4 md:px-8 py-24"
      }
    >
      {!standalone && (
        <SectionHeader
          id="contact"
          className="static mb-12 mt-0"
          title="Contact"
          desc="Reach out via email, GitHub, or the contact form below."
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 z-[10] pointer-events-auto">
        <Card className="lg:col-span-7 bg-card/85 backdrop-blur-md rounded-xl border-border shadow-md">
          <CardHeader>
            <CardTitle className="text-2xl md:text-3xl font-display">
              Send a Message
            </CardTitle>
            <CardDescription>
              Direct email:{" "}
              <a
                href={`mailto:${config.email}`}
                className="underline underline-offset-4 text-foreground hover:opacity-80"
              >
                {config.email}
              </a>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>

        <Card className="lg:col-span-5 bg-card/85 backdrop-blur-md rounded-xl border-border shadow-md h-fit">
          <CardHeader>
            <CardTitle className="text-xl font-display">
              Contact Details
            </CardTitle>
            <CardDescription>
              Preferred: {config.contactPreference}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3.5 text-sm">
            <div className="flex items-center justify-between gap-2 rounded-lg border border-border/70 bg-secondary/25 p-3">
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Email</p>
                  <a
                    href={`mailto:${config.email}`}
                    className="font-medium text-foreground hover:underline break-all"
                  >
                    {config.email}
                  </a>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={handleCopyEmail}
                aria-label={copied ? "Email copied" : "Copy email address"}
                title={copied ? "Copied!" : "Copy email"}
                className="shrink-0 h-8 w-8"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border/70 bg-secondary/25 p-3">
              <SiGithub className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">GitHub</p>
                <a
                  href={config.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground hover:underline break-all"
                >
                  github.com/{config.githubUsername}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border/70 bg-secondary/25 p-3">
              <SiLinkedin className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">LinkedIn</p>
                {config.social.linkedin ? (
                  <a
                    href={config.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground hover:underline break-all"
                  >
                    linkedin.com/in/mumshad-chowdhury-mahdi
                  </a>
                ) : (
                  <p className="text-muted-foreground italic">
                    Placeholder — LinkedIn URL not added yet
                  </p>
                )}
              </div>
            </div>

            {config.social.facebook && (
              <div className="flex items-center gap-3 rounded-lg border border-border/70 bg-secondary/25 p-3">
                <SiFacebook className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Facebook</p>
                  <a
                    href={config.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground hover:underline break-all"
                  >
                    facebook.com/mumsad.chowdhury
                  </a>
                </div>
              </div>
            )}

            {config.phone && (
              <div className="flex items-center gap-3 rounded-lg border border-border/70 bg-secondary/25 p-3">
                <Phone className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Phone</p>
                  <a
                    href={`tel:${config.phone}`}
                    className="font-medium text-foreground hover:underline"
                  >
                    {config.phone}
                  </a>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 rounded-lg border border-border/70 bg-secondary/25 p-3">
              <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Location</p>
                <p className="font-medium text-foreground">{config.location}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
