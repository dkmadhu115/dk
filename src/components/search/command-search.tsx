"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/icon";
import { CALCULATORS } from "@/lib/registry";
import { CATEGORY_MAP } from "@/lib/categories";
import { useFavorites, useRecents } from "@/hooks/use-calculator-prefs";

/**
 * Global ⌘K / Ctrl-K search across every calculator.
 * Also surfaces recently used and favorite calculators.
 */
export function CommandSearch({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { recents } = useRecents();
  const { favorites } = useFavorites();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
        if (e.key === "/" && isTypingTarget(e.target)) return;
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  function go(slug: string) {
    setOpen(false);
    router.push(`/calculators/${slug}`);
  }

  const recentItems = recents
    .map((s) => CALCULATORS.find((c) => c.slug === s))
    .filter(Boolean)
    .slice(0, 5);
  const favItems = favorites
    .map((s) => CALCULATORS.find((c) => c.slug === s))
    .filter(Boolean)
    .slice(0, 5);

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className={className}
        aria-label="Search calculators"
      >
        <Icon name="Search" className="size-4" />
        <span className="hidden sm:inline text-muted-foreground">Search calculators…</span>
        <kbd className="ml-auto hidden rounded border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline">
          ⌘K
        </kbd>
      </Button>

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search calculators"
        description="Find any calculator across all categories"
      >
        <CommandInput placeholder="Search 70+ calculators…" />
        <CommandList>
          <CommandEmpty>No calculators found.</CommandEmpty>

          {recentItems.length > 0 && (
            <CommandGroup heading="Recently used">
              {recentItems.map(
                (c) =>
                  c && (
                    <CommandItem
                      key={`r-${c.slug}`}
                      value={`recent ${c.title} ${c.keywords.join(" ")}`}
                      onSelect={() => go(c.slug)}
                    >
                      <Icon name={c.icon} className="size-4 text-primary" />
                      {c.title}
                      <span className="ml-auto text-xs text-muted-foreground">
                        {CATEGORY_MAP[c.category].title}
                      </span>
                    </CommandItem>
                  ),
              )}
            </CommandGroup>
          )}

          {favItems.length > 0 && (
            <CommandGroup heading="Favorites">
              {favItems.map(
                (c) =>
                  c && (
                    <CommandItem
                      key={`f-${c.slug}`}
                      value={`favorite ${c.title} ${c.keywords.join(" ")}`}
                      onSelect={() => go(c.slug)}
                    >
                      <Icon name="Star" className="size-4 text-amber-500" />
                      {c.title}
                      <span className="ml-auto text-xs text-muted-foreground">
                        {CATEGORY_MAP[c.category].title}
                      </span>
                    </CommandItem>
                  ),
              )}
            </CommandGroup>
          )}

          <CommandGroup heading="All calculators">
            {CALCULATORS.map((c) => (
              <CommandItem
                key={c.slug}
                value={`${c.title} ${c.category} ${c.keywords.join(" ")}`}
                onSelect={() => go(c.slug)}
              >
                <Icon name={c.icon} className="size-4 text-muted-foreground" />
                {c.title}
                <span className="ml-auto text-xs text-muted-foreground">
                  {CATEGORY_MAP[c.category].title}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}

function isTypingTarget(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || el.isContentEditable;
}
