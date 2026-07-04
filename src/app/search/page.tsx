import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchClient } from "@/components/search/search-client";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Search Calculators",
  description: "Search across 70+ free online calculators.",
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">
        Search calculators
      </h1>
      <Suspense fallback={<Skeleton className="h-12 w-full" />}>
        <SearchClient />
      </Suspense>
    </div>
  );
}
