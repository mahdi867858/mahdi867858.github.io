"use client";

import { useInView } from "motion/react";
import React, { useRef } from "react";
import { Button } from "../ui/button";
import { Mail, Phone } from "lucide-react";
import { SiFacebook, SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });

  return (
    <div ref={ref} className="z-10 flex flex-wrap items-center justify-center gap-1">
      {show && (
        <>
          <Link
            href={config.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title={`GitHub: ${config.githubUsername}`}
          >
            <Button variant={"ghost"} size="sm" className="gap-1.5">
              <SiGithub size={17} />
              <span className="hidden lg:inline text-xs">GitHub</span>
            </Button>
          </Link>
          {config.social.linkedin && (
            <Link
              href={config.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <Button variant={"ghost"} size="sm" className="gap-1.5">
                <SiLinkedin size={16} />
                <span className="hidden lg:inline text-xs">LinkedIn</span>
              </Button>
            </Link>
          )}
          {config.social.facebook && (
            <Link
              href={config.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Profile"
              title="Facebook"
            >
              <Button variant={"ghost"} size="sm" className="gap-1.5">
                <SiFacebook size={16} />
                <span className="hidden lg:inline text-xs">Facebook</span>
              </Button>
            </Link>
          )}
          <a
            href={`mailto:${config.email}`}
            aria-label={`Email ${config.email}`}
            title={`Email: ${config.email}`}
          >
            <Button variant={"ghost"} size="sm" className="gap-1.5">
              <Mail className="h-4 w-4" />
              <span className="hidden lg:inline text-xs">Email</span>
            </Button>
          </a>
          <a
            href={`tel:${config.phone}`}
            aria-label={`Call ${config.phone}`}
            title={`Phone: ${config.phone}`}
          >
            <Button variant={"ghost"} size="sm" className="gap-1.5">
              <Phone className="h-4 w-4" />
              <span className="hidden lg:inline text-xs">Call</span>
            </Button>
          </a>
        </>
      )}
    </div>
  );
};

export default SocialMediaButtons;
