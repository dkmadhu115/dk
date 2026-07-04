import Link from "next/link";
import { Icon } from "@/components/icon";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-chart-2 text-white">
        <Icon name="Calculator" className="size-8" />
      </span>
      <h1 className="mt-6 text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">
        We couldn&apos;t find that calculator. Try searching or head back home.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 font-medium text-primary-foreground transition hover:opacity-90"
        >
          <Icon name="Home" className="size-4" />
          Go home
        </Link>
        <Link
          href="/search"
          className="inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 font-medium transition hover:bg-muted"
        >
          <Icon name="Search" className="size-4" />
          Search
        </Link>
      </div>
    </div>
  );
}
