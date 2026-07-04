/**
 * Core domain types shared across the multi-calculator application.
 */

/** Category identifiers — used in URLs and the registry. */
export type CategoryId =
  | "finance"
  | "health"
  | "education"
  | "engineering"
  | "mathematics"
  | "construction"
  | "travel"
  | "conversion"
  | "programming"
  | "ai";

/** Metadata describing a calculator category (a dashboard tile). */
export interface Category {
  id: CategoryId;
  title: string;
  description: string;
  /** Lucide icon name (rendered dynamically). */
  icon: string;
  /** Tailwind gradient stops used for the card accent. */
  gradient: string;
}

/** Metadata describing a single calculator. */
export interface CalculatorMeta {
  /** URL slug, unique across the whole app. */
  slug: string;
  title: string;
  description: string;
  category: CategoryId;
  /** Lucide icon name. */
  icon: string;
  /** Search keywords / synonyms. */
  keywords: string[];
  /** Optional: mark as popular for surfacing on the home page. */
  popular?: boolean;
}
