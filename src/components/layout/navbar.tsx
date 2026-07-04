import Link from "next/link";
import { Icon } from "@/components/icon";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandSearch } from "@/components/search/command-search";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 glass">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-chart-2 text-primary-foreground">
            <Icon name="Calculator" className="size-5" />
          </span>
          <span className="hidden text-lg tracking-tight sm:inline">
            Calc<span className="text-gradient">verse</span>
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-2">
          <CommandSearch className="w-9 justify-center gap-2 px-0 sm:w-64 sm:justify-start sm:px-3" />
          <Button
            render={<Link href="/#categories" />}
            variant="ghost"
            size="sm"
            className="hidden md:inline-flex"
          >
            Categories
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
