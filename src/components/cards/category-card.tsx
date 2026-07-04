"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "@/components/icon";
import type { Category } from "@/types/calculator";
import { cn } from "@/lib/utils";

export function CategoryCard({
  category,
  count,
  index = 0,
}: {
  category: Category;
  count: number;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.4) }}
    >
      <Link
        href={`/categories/${category.id}`}
        className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border bg-card/60 p-6 card-hover glass"
      >
        <div
          className={cn(
            "absolute -right-8 -top-8 size-28 rounded-full bg-gradient-to-br opacity-15 blur-2xl transition-opacity group-hover:opacity-30",
            category.gradient,
          )}
        />
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md",
            category.gradient,
          )}
        >
          <Icon name={category.icon} className="size-6" />
        </span>
        <div className="space-y-1">
          <h3 className="text-lg font-semibold group-hover:text-primary">
            {category.title}
          </h3>
          <p className="text-sm text-muted-foreground">{category.description}</p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-xs font-medium text-muted-foreground">
            {count} calculator{count === 1 ? "" : "s"}
          </span>
          <Icon
            name="ArrowRight"
            className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
          />
        </div>
      </Link>
    </motion.div>
  );
}
