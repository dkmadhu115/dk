"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/icon";
import { CalculatorCard } from "@/components/cards/calculator-card";
import { CALCULATOR_MAP } from "@/lib/registry";
import { useFavorites, useRecents } from "@/hooks/use-calculator-prefs";
import type { CalculatorMeta } from "@/types/calculator";

/** Shows the user's recently used and favorite calculators (client-only). */
export function PersonalShelf() {
  const { recents } = useRecents();
  const { favorites } = useFavorites();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const recentItems = recents
    .map((s) => CALCULATOR_MAP[s])
    .filter(Boolean) as CalculatorMeta[];
  const favItems = favorites
    .map((s) => CALCULATOR_MAP[s])
    .filter(Boolean) as CalculatorMeta[];

  if (recentItems.length === 0 && favItems.length === 0) return null;

  return (
    <div className="space-y-10">
      {favItems.length > 0 && (
        <Shelf
          title="Your favorites"
          icon="Star"
          items={favItems.slice(0, 8)}
        />
      )}
      {recentItems.length > 0 && (
        <Shelf
          title="Recently used"
          icon="Clock"
          items={recentItems.slice(0, 8)}
        />
      )}
    </div>
  );
}

function Shelf({
  title,
  icon,
  items,
}: {
  title: string;
  icon: string;
  items: CalculatorMeta[];
}) {
  return (
    <section>
      <h2 className="mb-4 flex items-center gap-2 text-xl font-bold">
        <Icon name={icon} className="size-5 text-primary" />
        {title}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((c, i) => (
          <CalculatorCard key={c.slug} calc={c} index={i} showCategory />
        ))}
      </div>
    </section>
  );
}
