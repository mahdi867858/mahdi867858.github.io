import React from "react";
import Link from "next/link";
import { footer } from "./config";
import { Button } from "../ui/button";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";

function Footer() {
  const year = 2026;
  return (
    <footer className="relative z-10 flex w-full shrink-0 flex-col items-center gap-4 border-t border-border bg-background/60 backdrop-blur-sm px-4 py-6 sm:flex-row md:px-6 sm:justify-between">
      <div className="text-center sm:text-left space-y-1">
        <p className="text-xs text-muted-foreground">
          © {year} {config.author}. All rights reserved.
        </p>
        <p className="text-[11px] text-muted-foreground/80">
          {config.professionalTitle} · {config.university}, {config.location}
        </p>
      </div>
      <SocialMediaButtons />
      <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-2 sm:gap-3 z-10">
        {footer.map((link) => (
          <Link
            className="text-xs underline-offset-4 hover:underline"
            href={link.href}
            key={link.href}
          >
            <Button variant={"link"} className="h-8 px-2 text-xs">
              {link.title}
            </Button>
          </Link>
        ))}
      </nav>
    </footer>
  );
}

export default Footer;
