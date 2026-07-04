"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { Skeleton } from "@/components/ui/skeleton";

/** Shared loading placeholder shown while a calculator chunk is fetched. */
function CalculatorSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-24 w-full" />
    </div>
  );
}

const loading = () => <CalculatorSkeleton />;

/**
 * Maps every calculator slug to its lazily-loaded implementation.
 *
 * Slugs listed in `@/lib/registry` that are not present here render the
 * "coming soon" placeholder below, so every route stays buildable while
 * new calculators are still being authored.
 */
const REGISTRY: Record<string, ComponentType> = {
  "age-calculator": dynamic(() => import("./impl/age-calculator"), { loading }),
  "attendance-calculator": dynamic(() => import("./impl/attendance-calculator"), { loading }),
  "bmi-calculator": dynamic(() => import("./impl/bmi-calculator"), { loading }),
  "bmr-calculator": dynamic(() => import("./impl/bmr-calculator"), { loading }),
  "body-fat-calculator": dynamic(() => import("./impl/body-fat-calculator"), { loading }),
  "bricks-calculator": dynamic(() => import("./impl/bricks-calculator"), { loading }),
  "calories-burned-calculator": dynamic(() => import("./impl/calories-burned-calculator"), { loading }),
  "car-loan-calculator": dynamic(() => import("./impl/car-loan-calculator"), { loading }),
  "cement-calculator": dynamic(() => import("./impl/cement-calculator"), { loading }),
  "cgpa-calculator": dynamic(() => import("./impl/cgpa-calculator"), { loading }),
  "compound-interest-calculator": dynamic(() => import("./impl/compound-interest-calculator"), { loading }),
  "concrete-calculator": dynamic(() => import("./impl/concrete-calculator"), { loading }),
  "currency-converter": dynamic(() => import("./impl/currency-converter"), { loading }),
  "distance-calculator": dynamic(() => import("./impl/distance-calculator"), { loading }),
  "emi-calculator": dynamic(() => import("./impl/emi-calculator"), { loading }),
  "fuel-cost-calculator": dynamic(() => import("./impl/fuel-cost-calculator"), { loading }),
  "gpa-calculator": dynamic(() => import("./impl/gpa-calculator"), { loading }),
  "grade-calculator": dynamic(() => import("./impl/grade-calculator"), { loading }),
  "gst-calculator": dynamic(() => import("./impl/gst-calculator"), { loading }),
  "heart-rate-zones-calculator": dynamic(() => import("./impl/heart-rate-zones-calculator"), { loading }),
  "home-loan-eligibility-calculator": dynamic(() => import("./impl/home-loan-eligibility-calculator"), { loading }),
  "ideal-weight-calculator": dynamic(() => import("./impl/ideal-weight-calculator"), { loading }),
  "length-converter": dynamic(() => import("./impl/length-converter"), { loading }),
  "loan-calculator": dynamic(() => import("./impl/loan-calculator"), { loading }),
  "marks-calculator": dynamic(() => import("./impl/marks-calculator"), { loading }),
  "matrix-calculator": dynamic(() => import("./impl/matrix-calculator"), { loading }),
  "mileage-calculator": dynamic(() => import("./impl/mileage-calculator"), { loading }),
  "mortgage-calculator": dynamic(() => import("./impl/mortgage-calculator"), { loading }),
  "motor-rpm-calculator": dynamic(() => import("./impl/motor-rpm-calculator"), { loading }),
  "ohms-law-calculator": dynamic(() => import("./impl/ohms-law-calculator"), { loading }),
  "percentage-calculator": dynamic(() => import("./impl/percentage-calculator"), { loading }),
  "power-calculator": dynamic(() => import("./impl/power-calculator"), { loading }),
  "pregnancy-due-date-calculator": dynamic(() => import("./impl/pregnancy-due-date-calculator"), { loading }),
  "resistor-color-code-calculator": dynamic(() => import("./impl/resistor-color-code-calculator"), { loading }),
  "salary-calculator": dynamic(() => import("./impl/salary-calculator"), { loading }),
  "scientific-calculator": dynamic(() => import("./impl/scientific-calculator"), { loading }),
  "simple-interest-calculator": dynamic(() => import("./impl/simple-interest-calculator"), { loading }),
  "sip-calculator": dynamic(() => import("./impl/sip-calculator"), { loading }),
  "tax-calculator": dynamic(() => import("./impl/tax-calculator"), { loading }),
  "tdee-calculator": dynamic(() => import("./impl/tdee-calculator"), { loading }),
  "voltage-drop-calculator": dynamic(() => import("./impl/voltage-drop-calculator"), { loading }),
  "water-intake-calculator": dynamic(() => import("./impl/water-intake-calculator"), { loading }),
  "weight-converter": dynamic(() => import("./impl/weight-converter"), { loading }),
  "wire-size-calculator": dynamic(() => import("./impl/wire-size-calculator"), { loading }),
};

/** Placeholder for registered calculators that don't have an implementation yet. */
function ComingSoon() {
  return (
    <div className="rounded-2xl border border-dashed bg-muted/30 p-10 text-center">
      <p className="text-lg font-semibold">This calculator is coming soon</p>
      <p className="mt-1 text-sm text-muted-foreground">
        We&apos;re still building this one. Check back shortly.
      </p>
    </div>
  );
}

/** Renders the calculator implementation registered for `slug`. */
export function CalculatorLoader({ slug }: { slug: string }) {
  const Cmp = REGISTRY[slug] ?? ComingSoon;
  return <Cmp />;
}
