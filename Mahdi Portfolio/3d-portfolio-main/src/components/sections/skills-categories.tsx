"use client";

import { SKILL_CATEGORIES } from "@/data/constants";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { assetPath } from "@/lib/asset-path";

export default function SkillsCategoriesGrid() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-8 space-y-6 pointer-events-auto">
      <div className="rounded-xl border border-border bg-card/85 backdrop-blur-md px-5 py-4">
        <h3 className="font-display text-lg font-semibold text-foreground">
          Categorized Technical Skills
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Only technologies and computer science topics with hands-on coursework or project experience are listed.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SKILL_CATEGORIES.map((category) => (
          <Card
            key={category.id}
            className="bg-card/85 backdrop-blur-md border-border hover:border-primary/35 transition-colors"
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-display font-semibold">
                {category.title}
              </CardTitle>
              <CardDescription>{category.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-3 rounded-lg border border-border/70 bg-secondary/35 px-3 py-2.5 text-sm font-medium text-foreground"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={assetPath(item.icon)}
                      alt=""
                      aria-hidden="true"
                      width={20}
                      height={20}
                      loading="lazy"
                      className="size-5 shrink-0 object-contain invert dark:invert-0 opacity-90"
                    />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
