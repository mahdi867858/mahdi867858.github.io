import { SiGithub } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

export default function GitHubStars({ className }: { className?: string }) {
  if (!config.social.github) return null;

  return (
    <Link
      href={config.social.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub profile"
      className={className}
    >
      <span className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-background/50 px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary">
        <SiGithub size={14} />
        <span className="hidden lg:inline">@{config.githubUsername}</span>
      </span>
    </Link>
  );
}
