"use client";

import { useEffect } from "react";
import { useRecents } from "@/hooks/use-calculator-prefs";

/** Records the current calculator into the "recently used" list on mount. */
export function RecentTracker({ slug }: { slug: string }) {
  const { addRecent } = useRecents();
  useEffect(() => {
    addRecent(slug);
  }, [slug, addRecent]);
  return null;
}
