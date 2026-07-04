import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { CategoryCard } from "@/components/cards/category-card";
import { CalculatorCard } from "@/components/cards/calculator-card";
import { PersonalShelf } from "@/components/home/personal-shelf";
import { Icon } from "@/components/icon";
import { CATEGORIES } from "@/lib/categories";
import {
  CALCULATORS,
  getCategoryCount,
  getPopularCalculators,
} from "@/lib/registry";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const popular = getPopularCalculators();

  // JSON-LD structured data for the site + search.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />

      <div className="mx-auto max-w-6xl space-y-16 px-4 pb-8">
        {/* Categories */}
        <section id="categories" className="scroll-mt-20">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Browse by category</h2>
              <p className="mt-1 text-muted-foreground">
                {CALCULATORS.length} calculators across {CATEGORIES.length} domains
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => (
              <CategoryCard
                key={c.id}
                category={c}
                count={getCategoryCount(c.id)}
                index={i}
              />
            ))}
          </div>
        </section>

        {/* Personalized */}
        <PersonalShelf />

        {/* Popular */}
        <section>
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold sm:text-3xl">
            <Icon name="TrendingUp" className="size-6 text-primary" />
            Popular calculators
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((c, i) => (
              <CalculatorCard key={c.slug} calc={c} index={i} showCategory />
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/10 via-card to-chart-2/10 p-8 text-center glass sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Can&apos;t find what you need?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">
            Search across every calculator with{" "}
            <kbd className="rounded border bg-muted px-1.5 py-0.5 text-xs">⌘K</kbd>{" "}
            or browse all categories below.
          </p>
          <Link
            href="#categories"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 font-medium text-primary-foreground transition hover:opacity-90"
          >
            Explore calculators
            <Icon name="ArrowRight" className="size-4" />
          </Link>
        </section>
      </div>
    </>
  );
}
