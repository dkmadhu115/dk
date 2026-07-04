"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "@/components/icon";
import { FavoriteButton } from "@/components/favorite-button";
import { CATEGORY_MAP } from "@/lib/categories";
import type { CalculatorMeta } from "@/types/calculator";
import { cn } from "@/lib/utils";

export function CalculatorCard({
  calc,
  index = 0,
  showCategory = false,
}: {
  calc: CalculatorMeta;
  index?: number;
  showCategory?: boolean;
}) {
  const category = CATEGORY_MAP[calc.category];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.3) }}
    >
      <Link
        href={`/calculators/${calc.slug}`}
        className="group relative flex h-full flex-col gap-3 rounded-2xl border bg-card/60 p-5 card-hover glass"
      >
        <div className="flex items-start justify-between">
          <span
            className={cn(
              "flex size-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm",
              category.gradient,
            )}
          >
            <Icon name={calc.icon} className="size-5" />
          </span>
          <FavoriteButton slug={calc.slug} title={calc.title} />
        </div>
        <div className="space-y-1">
          <h3 className="font-semibold leading-tight group-hover:text-primary">
            {calc.title}
          </h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {calc.description}
          </p>
        </div>
        {showCategory && (
          <span className="mt-auto inline-flex w-fit items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
            <Icon name={category.icon} className="size-3" />
            {category.title}
          </span>
        )}
      </Link>
    </motion.div>
  );
}
