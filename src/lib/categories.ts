import type { Category, CategoryId } from "@/types/calculator";

/**
 * All calculator categories shown on the home dashboard.
 * The `icon` values are Lucide icon names resolved at render time.
 */
export const CATEGORIES: Category[] = [
  {
    id: "finance",
    title: "Finance",
    description: "Loans, investments, taxes & everyday money math.",
    icon: "Landmark",
    gradient: "from-violet-500 to-indigo-500",
  },
  {
    id: "health",
    title: "Health",
    description: "Fitness, nutrition & body metrics made simple.",
    icon: "HeartPulse",
    gradient: "from-rose-500 to-pink-500",
  },
  {
    id: "education",
    title: "Education",
    description: "Grades, GPA, attendance & academic scores.",
    icon: "GraduationCap",
    gradient: "from-sky-500 to-cyan-500",
  },
  {
    id: "engineering",
    title: "Engineering",
    description: "Electrical, mechanical & practical engineering tools.",
    icon: "Cog",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    id: "mathematics",
    title: "Mathematics",
    description: "Scientific, statistics, matrices & probability.",
    icon: "Sigma",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: "construction",
    title: "Construction",
    description: "Estimate materials for any building project.",
    icon: "HardHat",
    gradient: "from-yellow-500 to-amber-600",
  },
  {
    id: "travel",
    title: "Travel",
    description: "Fuel, mileage, distance & trip budgeting.",
    icon: "Plane",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    id: "conversion",
    title: "Unit Conversion",
    description: "Convert length, weight, temperature & more.",
    icon: "Ruler",
    gradient: "from-fuchsia-500 to-purple-500",
  },
  {
    id: "programming",
    title: "Programming",
    description: "Developer utilities: JSON, hashes, tokens & IDs.",
    icon: "Code2",
    gradient: "from-slate-600 to-slate-800",
  },
  {
    id: "ai",
    title: "AI Utilities",
    description: "Token counts, prompt costs & text analytics.",
    icon: "Sparkles",
    gradient: "from-purple-500 to-fuchsia-500",
  },
];

export const CATEGORY_MAP: Record<CategoryId, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;

export function getCategory(id: string): Category | undefined {
  return CATEGORY_MAP[id as CategoryId];
}
