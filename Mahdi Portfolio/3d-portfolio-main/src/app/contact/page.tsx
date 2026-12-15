import type { Metadata } from "next";
import { config } from "@/data/config";
import ContactSection from "@/components/sections/contact";

export const metadata: Metadata = {
  title: `Contact | ${config.author}`,
  description: `Get in touch with ${config.author} via email, phone, GitHub, or the interactive contact form.`,
};

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-28 pb-20">
      <section className="mx-auto max-w-6xl px-4 md:px-8 space-y-3 mb-2">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Get In Touch
        </p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
          Contact {config.author}
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          Preferred contact methods: {config.contactPreference}. Use the form
          below or reach out directly via email, GitHub, or phone.
        </p>
      </section>

      <ContactSection standalone />
    </main>
  );
}
