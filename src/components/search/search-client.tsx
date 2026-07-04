"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/icon";
import { CalculatorCard } from "@/components/cards/calculator-card";
import { CATEGORIES } from "@/lib/categories";
import { CALCULATORS, searchCalculators } from "@/lib/registry";
import type { CategoryId } from "@/types/calculator";
import { cn } from "@/lib/utils";

export function SearchClient() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [activeCat, setActiveCat] = useState<CategoryId | "all">("all");

  const results = useMemo(() => {
    let list = query.trim() ? searchCalculators(query) : CALCULATORS;
    if (activeCat !== "all") list = list.filter((c) => c.category === activeCat);
    return list;
  }, [query, activeCat]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Icon
          name="Search"
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search calculators…"
          className="h-12 pl-12 text-base"
        />
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2">
        <FilterChip
          active={activeCat === "all"}
          onClick={() => setActiveCat("all")}
        >
          All
        </FilterChip>
        {CATEGORIES.map((c) => (
          <FilterChip
            key={c.id}
            active={activeCat === c.id}
            onClick={() => setActiveCat(c.id)}
          >
            <Icon name={c.icon} className="size-3.5" />
            {c.title}
          </FilterChip>
        ))}
      </div>

      <p className="text-sm text-muted-foreground">
        {results.length} calculator{results.length === 1 ? "" : "s"}
        {query.trim() && ` for “${query.trim()}”`}
      </p>

      {results.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((c, i) => (
            <CalculatorCard key={c.slug} calc={c} index={i} showCategory />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed p-12 text-center text-muted-foreground">
          No calculators match your search.
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Badge
      render={<button type="button" onClick={onClick} />}
      variant={active ? "default" : "outline"}
      className={cn(
        "cursor-pointer gap-1 px-3 py-1.5 text-sm transition-colors",
        !active && "hover:bg-muted",
      )}
    >
      {children}
    </Badge>
  );
}
