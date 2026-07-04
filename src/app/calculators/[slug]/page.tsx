import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { Icon } from "@/components/icon";
import { FavoriteButton } from "@/components/favorite-button";
import { RecentTracker } from "@/components/calculators/recent-tracker";
import { CalculatorLoader } from "@/components/calculators/loader";
import { CalculatorCard } from "@/components/cards/calculator-card";
import {
  CALCULATORS,
  getCalculator,
  getCalculatorsByCategory,
} from "@/lib/registry";
import { CATEGORY_MAP } from "@/lib/categories";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return CALCULATORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const calc = getCalculator(slug);
  if (!calc) return { title: "Calculator not found" };

  const url = `${siteConfig.url}/calculators/${calc.slug}`;
  const title = `${calc.title} — Free Online Calculator`;
  return {
    title,
    description: calc.description,
    keywords: calc.keywords,
    alternates: { canonical: `/calculators/${calc.slug}` },
    openGraph: {
      title,
      description: calc.description,
      url,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: calc.description,
    },
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const calc = getCalculator(slug);
  if (!calc) notFound();

  const category = CATEGORY_MAP[calc.category];
  const related = getCalculatorsByCategory(calc.category)
    .filter((c) => c.slug !== calc.slug)
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: calc.title,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    description: calc.description,
    url: `${siteConfig.url}/calculators/${calc.slug}`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RecentTracker slug={calc.slug} />

      <Breadcrumb
        items={[
          { label: category.title, href: `/categories/${category.id}` },
          { label: calc.title },
        ]}
      />

      {/* Header */}
      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <span
            className={cn(
              "flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md",
              category.gradient,
            )}
          >
            <Icon name={calc.icon} className="size-7" />
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {calc.title}
            </h1>
            <p className="mt-1 max-w-2xl text-muted-foreground">
              {calc.description}
            </p>
          </div>
        </div>
        <FavoriteButton slug={calc.slug} title={calc.title} size="sm" />
      </div>

      {/* Calculator */}
      <div className="mt-8">
        <CalculatorLoader slug={calc.slug} />
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 text-xl font-bold">
            More {category.title} calculators
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((c, i) => (
              <CalculatorCard key={c.slug} calc={c} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
