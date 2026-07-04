"use client";

import { motion } from "framer-motion";
import { CommandSearch } from "@/components/search/command-search";
import { Icon } from "@/components/icon";

const STATS = [
  { value: "70+", label: "Calculators" },
  { value: "10", label: "Categories" },
  { value: "100%", label: "Free & Private" },
];

export function Hero() {
  return (
    <section className="relative mx-auto max-w-3xl px-4 pb-10 pt-16 text-center sm:pt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground glass">
          <Icon name="Sparkles" className="size-3.5 text-primary" />
          Every calculation runs privately in your browser
        </span>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
          The <span className="text-gradient">everything</span> calculator
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          70+ beautifully crafted calculators for finance, health, education,
          engineering, math and more — fast, accurate and free.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mx-auto mt-8 flex max-w-md justify-center"
      >
        <CommandSearch className="h-12 w-full justify-start gap-3 rounded-xl px-4 text-base" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-10 flex items-center justify-center gap-8"
      >
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-2xl font-bold text-gradient sm:text-3xl">
              {s.value}
            </div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
