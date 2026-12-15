"use client";

import React from "react";
import { CheckCircle2, Mail, RotateCcw, Send } from "lucide-react";
import { Label } from "./ui/label";
import { Input } from "./ui/ace-input";
import { Textarea } from "./ui/ace-textarea";
import { cn } from "@/lib/utils";
import { useToast } from "./ui/use-toast";
import { Button } from "./ui/button";
import { config } from "@/data/config";
import { z } from "zod";

const TOPIC_OPTIONS = [
  "Software / Web Project",
  "Research & Academic Collaboration",
  "AI / Data Science / Cybersecurity",
  "Postgraduate / Study Opportunity",
  "General Inquiry",
] as const;

const formSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  topic: z.string().min(1, "Please select a topic."),
  message: z.string().trim().min(10, "Message must be at least 10 characters."),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof formSchema>, string>>;

const ContactForm = () => {
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [topic, setTopic] = React.useState<string>(TOPIC_OPTIONS[0]);
  const [message, setMessage] = React.useState("");
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [validatedDraft, setValidatedDraft] = React.useState<string | null>(null);

  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setValidatedDraft(null);

    const result = formSchema.safeParse({
      fullName,
      email,
      topic,
      message,
    });

    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof FieldErrors;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry: ${result.data.topic} — ${result.data.fullName}`
    );
    const body = encodeURIComponent(
      `Name: ${result.data.fullName}\nEmail: ${result.data.email}\nTopic: ${result.data.topic}\n\nMessage:\n${result.data.message}`
    );
    const mailtoHref = `mailto:${config.email}?subject=${subject}&body=${body}`;

    setValidatedDraft(mailtoHref);
    toast({
      title: "Message draft ready",
      description:
        "This static portfolio prepares an email draft directly in your email app.",
    });
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setTopic(TOPIC_OPTIONS[0]);
    setMessage("");
    setErrors({});
    setValidatedDraft(null);
  };

  return (
    <form
      className="mx-auto space-y-5 pointer-events-auto"
      onSubmit={handleSubmit}
      onReset={handleReset}
      noValidate
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <LabelInputContainer>
          <Label htmlFor="fullname">Full Name</Label>
          <Input
            id="fullname"
            name="fullName"
            placeholder="Your Name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "err-fullname" : undefined}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              setErrors((p) => ({ ...p, fullName: undefined }));
            }}
          />
          {errors.fullName && (
            <p id="err-fullname" className="text-xs text-red-500">
              {errors.fullName}
            </p>
          )}
        </LabelInputContainer>

        <LabelInputContainer>
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            name="email"
            placeholder="you@example.com"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((p) => ({ ...p, email: undefined }));
            }}
          />
          {errors.email && (
            <p id="err-email" className="text-xs text-red-500">
              {errors.email}
            </p>
          )}
        </LabelInputContainer>
      </div>

      <LabelInputContainer>
        <Label htmlFor="topic">Subject / Topic</Label>
        <select
          id="topic"
          name="topic"
          value={topic}
          aria-invalid={Boolean(errors.topic)}
          aria-describedby={errors.topic ? "err-topic" : undefined}
          onChange={(e) => {
            setTopic(e.target.value);
            setErrors((p) => ({ ...p, topic: undefined }));
          }}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {TOPIC_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.topic && (
          <p id="err-topic" className="text-xs text-red-500">
            {errors.topic}
          </p>
        )}
      </LabelInputContainer>

      <div className="grid w-full gap-1.5">
        <Label htmlFor="content">Message</Label>
        <Textarea
          id="content"
          name="message"
          placeholder="Write your message here (minimum 10 characters)..."
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-message" : undefined}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setErrors((p) => ({ ...p, message: undefined }));
          }}
        />
        {errors.message && (
          <p id="err-message" className="text-xs text-red-500">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button type="submit" className="gap-2">
          <Send className="h-4 w-4" />
          Prepare Email Draft
        </Button>

        <Button type="reset" variant="outline" className="gap-2">
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>
      </div>

      {validatedDraft && (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 space-y-3 text-sm"
        >
          <div className="flex items-start gap-2 text-foreground font-medium">
            <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
            <span>
              Validation passed. Because this portfolio runs as a static site
              without a backend mail server, click below to open your pre-filled
              message in your email app.
            </span>
          </div>
          <a href={validatedDraft} className="inline-block">
            <Button type="button" size="sm" className="gap-2">
              <Mail className="h-4 w-4" />
              Open Email App ({config.email})
            </Button>
          </a>
        </div>
      )}
    </form>
  );
};

export default ContactForm;

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex flex-col space-y-2 w-full", className)}>
      {children}
    </div>
  );
};
