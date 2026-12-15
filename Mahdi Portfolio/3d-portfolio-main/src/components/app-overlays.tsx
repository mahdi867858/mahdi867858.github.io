"use client";

import { usePathname } from "next/navigation";
import Particles from "@/components/Particles";
import RemoteCursors from "@/components/realtime/remote-cursors";
import EasterEggs from "@/components/easter-eggs";
import ElasticCursor from "@/components/ui/ElasticCursor";
import RadialMenu from "@/components/radial-menu/index";
import MotionNudge from "@/components/motion-nudge";
import PromoToast from "@/components/promo-toast";
import Analytics from "@/components/analytics";
import { usePerfProfile } from "@/hooks/use-perf-profile";

export default function AppOverlays() {
  const pathname = usePathname();
  const normalized = !pathname || pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const isHome = normalized === "/";
  const isResume = normalized.startsWith("/resume");
  const showRadial =
    normalized === "/" ||
    normalized === "/about" ||
    normalized === "/projects" ||
    normalized === "/contact";

  const { particleCount, maxDpr, disableDecorative } = usePerfProfile();

  return (
    <>
      {particleCount > 0 && (
        <Particles
          className="fixed inset-0 -z-10 animate-fade-in"
          quantity={particleCount}
          maxDpr={maxDpr}
        />
      )}
      {isHome && <RemoteCursors />}
      {!disableDecorative && <EasterEggs />}
      {!isResume && !disableDecorative && <ElasticCursor />}
      {showRadial && <RadialMenu />}
      {isHome && <MotionNudge />}
      <PromoToast />
      <Analytics />
    </>
  );
}
