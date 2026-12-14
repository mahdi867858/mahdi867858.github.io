"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./style.module.scss";
import { opacity, background } from "./anim";
import Nav from "./nav";
import { links } from "./config";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import { Button } from "../ui/button";
import { config } from "@/data/config";
import OnlineUsers from "../realtime/online-users";
import { GameTrigger } from "../game/game-trigger";

interface HeaderProps {
  loader?: boolean;
  githubStars?: React.ReactNode;
}

const normalizePath = (p: string | null) =>
  !p || p === "/" ? "/" : p.replace(/\/+$/, "");

const Header = ({ loader, githubStars }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const pathname = normalizePath(usePathname());
  const isHome = pathname === "/";

  return (
    <motion.header
      className={cn(
        styles.header,
        "transition-colors delay-100 duration-500 ease-in z-[1000] border-b border-border/40 bg-background/70"
      )}
      style={{
        background: isActive ? "hsl(var(--background) / .9)" : undefined,
      }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{
        delay: loader ? 3.5 : 0,
        duration: 0.8,
      }}
    >
      <div className={cn(styles.bar, "mx-auto max-w-7xl gap-4")}>
        <Link
          href="/"
          className={cn(styles.brandLink, "flex items-center justify-center")}
        >
          <Button variant={"link"} className="px-0 text-sm md:text-base font-semibold tracking-tight">
            {config.shortName}
          </Button>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {links.filter((l) => l.title !== "Education" && l.title !== "Career Goals").map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname === normalizePath(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "cursor-can-hover rounded-full px-3 py-1.5 text-sm transition-colors whitespace-nowrap",
                  active
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <FunnyThemeToggle className="w-8 h-8 flex" />
          {isHome && process.env.NEXT_PUBLIC_WS_URL && (
            <div className="flex items-center">
              <GameTrigger className="mr-2" />
              <OnlineUsers />
            </div>
          )}
          {githubStars}
          <Button
            variant={"ghost"}
            onClick={() => setIsActive(!isActive)}
            aria-label={isActive ? "Close menu" : "Open menu"}
            aria-expanded={isActive}
            className={cn(
              styles.el,
              "m-0 p-0 h-8 px-2 bg-transparent flex items-center justify-center"
            )}
          >
            <div className="relative hidden sm:flex items-center">
              <motion.p
                variants={opacity}
                animate={!isActive ? "open" : "closed"}
              >
                Menu
              </motion.p>
              <motion.p variants={opacity} animate={isActive ? "open" : "closed"}>
                Close
              </motion.p>
            </div>
            <div
              className={`${styles.burger} ${isActive ? styles.burgerActive : ""}`}
            />
          </Button>
        </div>
      </div>

      <motion.div
        variants={background}
        initial="initial"
        animate={isActive ? "open" : "closed"}
        onClick={() => setIsActive(false)}
        className={styles.background}
      />
      <AnimatePresence mode="wait">
        {isActive && <Nav setIsActive={setIsActive} />}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
