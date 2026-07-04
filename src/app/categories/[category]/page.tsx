import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { Icon } from "@/components/icon";
import { CalculatorCard } from "@/components/cards/calculator-card";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { getCalculatorsByCategory } from "@/lib/registry";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return { title: "Category not found" };
  const title = `${cat.title} Calculators`;
  return {
    title,
    description: cat.description,
    alternates: { canonical: `/categories/${cat.id}` },
    openGraph: {
      title: `${title} · ${siteConfig.name}`,
      description: cat.description,
      url: `${siteConfig.url}/categories/${cat.id}`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  const calcs = getCalculatorsByCategory(cat.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Breadcrumb items={[{ label: cat.title }]} />

      <div className="mt-6 flex items-start gap-4">
        <span
          className={cn(
            "flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md",
            cat.gradient,
          )}
        >
          <Icon name={cat.icon} className="size-7" />
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {cat.title} Calculators
          </h1>
          <p className="mt-1 text-muted-foreground">{cat.description}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {calcs.length} calculator{calcs.length === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {calcs.map((c, i) => (
          <CalculatorCard key={c.slug} calc={c} index={i} />
        ))}
      </div>
    </div>
  );
}
