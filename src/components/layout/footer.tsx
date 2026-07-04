import Link from "next/link";
import { Icon } from "@/components/icon";
import { CATEGORIES } from "@/lib/categories";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-chart-2 text-primary-foreground">
                <Icon name="Calculator" className="size-5" />
              </span>
              Calc<span className="text-gradient">verse</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              70+ free, fast and beautiful calculators for finance, health,
              education and more — all in one place.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-3 text-sm font-semibold">Categories</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
              {CATEGORIES.map((c) => (
                <Link
                  key={c.id}
                  href={`/categories/${c.id}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {c.title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Calcverse. All calculations run in your browser.</p>
          <p className="flex items-center gap-1">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
