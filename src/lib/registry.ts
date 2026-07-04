import type { CalculatorMeta, CategoryId } from "@/types/calculator";

/**
 * The single source of truth for every calculator in the app.
 * Each entry is plain, serializable data so it can be used in both
 * server and client components (routing, metadata, search, related lists).
 *
 * The actual UI component for each slug is registered in
 * `src/components/calculators/loader.tsx`.
 */
export const CALCULATORS: CalculatorMeta[] = [
  // ─────────────────────────────── Finance ───────────────────────────────
  {
    slug: "emi-calculator",
    title: "EMI Calculator",
    description: "Calculate monthly loan installments with interest & principal breakdown.",
    category: "finance",
    icon: "Landmark",
    keywords: ["emi", "loan", "installment", "monthly payment", "amortization"],
    popular: true,
  },
  {
    slug: "sip-calculator",
    title: "SIP Calculator",
    description: "Project returns on your systematic investment plan over time.",
    category: "finance",
    icon: "TrendingUp",
    keywords: ["sip", "mutual fund", "investment", "returns", "wealth"],
    popular: true,
  },
  {
    slug: "compound-interest-calculator",
    title: "Compound Interest",
    description: "See how your money grows with compounding over time.",
    category: "finance",
    icon: "LineChart",
    keywords: ["compound", "interest", "growth", "savings"],
  },
  {
    slug: "simple-interest-calculator",
    title: "Simple Interest",
    description: "Compute simple interest on a principal amount.",
    category: "finance",
    icon: "Percent",
    keywords: ["simple", "interest", "principal", "rate"],
  },
  {
    slug: "loan-calculator",
    title: "Loan Calculator",
    description: "Estimate payments, total interest and cost of any loan.",
    category: "finance",
    icon: "HandCoins",
    keywords: ["loan", "personal loan", "repayment", "interest"],
  },
  {
    slug: "home-loan-eligibility-calculator",
    title: "Home Loan Eligibility",
    description: "Find out how much home loan you qualify for based on income.",
    category: "finance",
    icon: "House",
    keywords: ["home loan", "eligibility", "housing", "mortgage", "income"],
  },
  {
    slug: "car-loan-calculator",
    title: "Car Loan Calculator",
    description: "Plan your auto loan EMI, down payment and total cost.",
    category: "finance",
    icon: "Car",
    keywords: ["car loan", "auto", "vehicle", "emi", "down payment"],
  },
  {
    slug: "mortgage-calculator",
    title: "Mortgage Calculator",
    description: "Estimate monthly mortgage payments with taxes & insurance.",
    category: "finance",
    icon: "Building2",
    keywords: ["mortgage", "home", "property", "amortization"],
  },
  {
    slug: "tax-calculator",
    title: "Income Tax Calculator",
    description: "Estimate income tax across slabs for the financial year.",
    category: "finance",
    icon: "ReceiptText",
    keywords: ["tax", "income tax", "slab", "deduction"],
  },
  {
    slug: "gst-calculator",
    title: "GST Calculator",
    description: "Add or remove GST and view the tax breakdown instantly.",
    category: "finance",
    icon: "Receipt",
    keywords: ["gst", "vat", "tax", "inclusive", "exclusive"],
  },
  {
    slug: "salary-calculator",
    title: "Salary Calculator",
    description: "Break down CTC into take-home, deductions and net pay.",
    category: "finance",
    icon: "Wallet",
    keywords: ["salary", "ctc", "take home", "in hand", "net pay"],
  },
  {
    slug: "currency-converter",
    title: "Currency Converter",
    description: "Convert between currencies with editable exchange rates.",
    category: "finance",
    icon: "ArrowLeftRight",
    keywords: ["currency", "exchange", "forex", "convert", "money"],
  },

  // ─────────────────────────────── Health ────────────────────────────────
  {
    slug: "bmi-calculator",
    title: "BMI Calculator",
    description: "Check your Body Mass Index and healthy weight range.",
    category: "health",
    icon: "Scale",
    keywords: ["bmi", "body mass index", "weight", "obesity"],
    popular: true,
  },
  {
    slug: "body-fat-calculator",
    title: "Body Fat Calculator",
    description: "Estimate body fat percentage using the US Navy method.",
    category: "health",
    icon: "PersonStanding",
    keywords: ["body fat", "percentage", "navy", "fitness"],
  },
  {
    slug: "bmr-calculator",
    title: "BMR Calculator",
    description: "Calculate your Basal Metabolic Rate — calories at rest.",
    category: "health",
    icon: "Flame",
    keywords: ["bmr", "basal metabolic rate", "calories", "metabolism"],
  },
  {
    slug: "tdee-calculator",
    title: "TDEE Calculator",
    description: "Total Daily Energy Expenditure based on activity level.",
    category: "health",
    icon: "Activity",
    keywords: ["tdee", "energy", "calories", "maintenance"],
  },
  {
    slug: "calories-burned-calculator",
    title: "Calories Burned",
    description: "Estimate calories burned for activities using MET values.",
    category: "health",
    icon: "Dumbbell",
    keywords: ["calories burned", "exercise", "met", "workout"],
  },
  {
    slug: "water-intake-calculator",
    title: "Water Intake",
    description: "Find your recommended daily water intake.",
    category: "health",
    icon: "GlassWater",
    keywords: ["water", "hydration", "intake", "drink"],
  },
  {
    slug: "ideal-weight-calculator",
    title: "Ideal Weight",
    description: "Calculate ideal body weight with proven formulas.",
    category: "health",
    icon: "Scale",
    keywords: ["ideal weight", "healthy weight", "devine", "robinson"],
  },
  {
    slug: "pregnancy-due-date-calculator",
    title: "Pregnancy Due Date",
    description: "Estimate your due date and current pregnancy week.",
    category: "health",
    icon: "Baby",
    keywords: ["pregnancy", "due date", "gestation", "conception"],
  },
  {
    slug: "age-calculator",
    title: "Age Calculator",
    description: "Calculate exact age in years, months, days and more.",
    category: "health",
    icon: "CalendarDays",
    keywords: ["age", "birthday", "date of birth", "years"],
    popular: true,
  },
  {
    slug: "heart-rate-zones-calculator",
    title: "Heart Rate Zones",
    description: "Find your target heart rate training zones.",
    category: "health",
    icon: "HeartPulse",
    keywords: ["heart rate", "zones", "cardio", "training", "bpm"],
  },

  // ────────────────────────────── Education ──────────────────────────────
  {
    slug: "percentage-calculator",
    title: "Percentage Calculator",
    description: "Solve percentage, increase/decrease and of-value problems.",
    category: "education",
    icon: "Percent",
    keywords: ["percentage", "percent", "increase", "decrease"],
    popular: true,
  },
  {
    slug: "gpa-calculator",
    title: "GPA Calculator",
    description: "Compute your grade point average from course grades.",
    category: "education",
    icon: "GraduationCap",
    keywords: ["gpa", "grade point", "average", "college"],
  },
  {
    slug: "cgpa-calculator",
    title: "CGPA Calculator",
    description: "Combine semester GPAs into a cumulative CGPA.",
    category: "education",
    icon: "BookOpen",
    keywords: ["cgpa", "cumulative", "semester", "gpa"],
  },
  {
    slug: "attendance-calculator",
    title: "Attendance Calculator",
    description: "Track attendance % and bunkable/needed classes.",
    category: "education",
    icon: "CalendarCheck",
    keywords: ["attendance", "classes", "percentage", "bunk"],
  },
  {
    slug: "marks-calculator",
    title: "Marks Calculator",
    description: "Total marks and percentage across subjects.",
    category: "education",
    icon: "PenLine",
    keywords: ["marks", "score", "total", "subjects"],
  },
  {
    slug: "grade-calculator",
    title: "Grade Calculator",
    description: "Convert scores into letter grades and weighted totals.",
    category: "education",
    icon: "Award",
    keywords: ["grade", "letter grade", "weighted", "gpa"],
  },

  // ───────────────────────────── Engineering ─────────────────────────────
  {
    slug: "ohms-law-calculator",
    title: "Ohm's Law Calculator",
    description: "Solve for voltage, current, resistance and power.",
    category: "engineering",
    icon: "Zap",
    keywords: ["ohms law", "voltage", "current", "resistance", "power"],
    popular: true,
  },
  {
    slug: "voltage-drop-calculator",
    title: "Voltage Drop",
    description: "Calculate voltage drop over a conductor length.",
    category: "engineering",
    icon: "TrendingDown",
    keywords: ["voltage drop", "wire", "cable", "conductor"],
  },
  {
    slug: "power-calculator",
    title: "Power Calculator",
    description: "Electrical power from voltage, current & resistance.",
    category: "engineering",
    icon: "Zap",
    keywords: ["power", "watts", "electrical", "energy"],
  },
  {
    slug: "resistor-color-code-calculator",
    title: "Resistor Color Code",
    description: "Decode resistor bands into resistance & tolerance.",
    category: "engineering",
    icon: "CircuitBoard",
    keywords: ["resistor", "color code", "bands", "ohms"],
  },
  {
    slug: "wire-size-calculator",
    title: "Wire Size Calculator",
    description: "Find recommended wire gauge for a given load.",
    category: "engineering",
    icon: "Cable",
    keywords: ["wire size", "gauge", "awg", "ampacity"],
  },
  {
    slug: "motor-rpm-calculator",
    title: "Motor RPM Calculator",
    description: "Compute motor speed from frequency and poles.",
    category: "engineering",
    icon: "RotateCw",
    keywords: ["motor", "rpm", "speed", "frequency", "poles"],
  },
  {
    slug: "pipe-flow-calculator",
    title: "Pipe Flow Calculator",
    description: "Estimate flow rate and velocity through a pipe.",
    category: "engineering",
    icon: "Waves",
    keywords: ["pipe", "flow", "velocity", "fluid", "discharge"],
  },

  // ──────────────────────────── Mathematics ──────────────────────────────
  {
    slug: "scientific-calculator",
    title: "Scientific Calculator",
    description: "Full scientific calculator with trig, logs & more.",
    category: "mathematics",
    icon: "Calculator",
    keywords: ["scientific", "calculator", "trigonometry", "log"],
    popular: true,
  },
  {
    slug: "matrix-calculator",
    title: "Matrix Calculator",
    description: "Add, multiply and transpose matrices.",
    category: "mathematics",
    icon: "Grid3x3",
    keywords: ["matrix", "multiply", "transpose", "linear algebra"],
  },
  {
    slug: "determinant-calculator",
    title: "Determinant Calculator",
    description: "Compute the determinant of a square matrix.",
    category: "mathematics",
    icon: "Grid2x2",
    keywords: ["determinant", "matrix", "linear algebra"],
  },
  {
    slug: "derivative-calculator",
    title: "Derivative Calculator",
    description: "Differentiate polynomial expressions symbolically.",
    category: "mathematics",
    icon: "FunctionSquare",
    keywords: ["derivative", "differentiation", "calculus"],
  },
  {
    slug: "integration-calculator",
    title: "Integration Calculator",
    description: "Definite & indefinite integrals of polynomials.",
    category: "mathematics",
    icon: "Sigma",
    keywords: ["integration", "integral", "calculus", "area"],
  },
  {
    slug: "statistics-calculator",
    title: "Statistics Calculator",
    description: "Full descriptive statistics for a data set.",
    category: "mathematics",
    icon: "ChartColumn",
    keywords: ["statistics", "variance", "range", "quartile"],
  },
  {
    slug: "standard-deviation-calculator",
    title: "Standard Deviation",
    description: "Population & sample standard deviation and variance.",
    category: "mathematics",
    icon: "ChartSpline",
    keywords: ["standard deviation", "variance", "sigma", "spread"],
  },
  {
    slug: "mean-median-mode-calculator",
    title: "Mean, Median, Mode",
    description: "Central tendency measures for any data set.",
    category: "mathematics",
    icon: "AlignCenter",
    keywords: ["mean", "median", "mode", "average"],
  },
  {
    slug: "probability-calculator",
    title: "Probability Calculator",
    description: "Single & combined event probability.",
    category: "mathematics",
    icon: "Dices",
    keywords: ["probability", "odds", "chance", "events"],
  },
  {
    slug: "permutation-calculator",
    title: "Permutations (nPr)",
    description: "Calculate permutations of n items taken r at a time.",
    category: "mathematics",
    icon: "Shuffle",
    keywords: ["permutation", "npr", "arrangement", "combinatorics"],
  },
  {
    slug: "combination-calculator",
    title: "Combinations (nCr)",
    description: "Calculate combinations of n items taken r at a time.",
    category: "mathematics",
    icon: "Combine",
    keywords: ["combination", "ncr", "choose", "combinatorics"],
  },

  // ──────────────────────────── Construction ─────────────────────────────
  {
    slug: "cement-calculator",
    title: "Cement Calculator",
    description: "Estimate cement bags needed for concrete work.",
    category: "construction",
    icon: "Package",
    keywords: ["cement", "bags", "concrete", "mortar"],
  },
  {
    slug: "bricks-calculator",
    title: "Bricks Calculator",
    description: "Number of bricks required for a wall.",
    category: "construction",
    icon: "Brick",
    keywords: ["bricks", "wall", "masonry", "count"],
  },
  {
    slug: "paint-calculator",
    title: "Paint Calculator",
    description: "Litres of paint needed for your walls.",
    category: "construction",
    icon: "PaintRoller",
    keywords: ["paint", "coverage", "walls", "litres"],
  },
  {
    slug: "flooring-calculator",
    title: "Flooring Calculator",
    description: "Flooring material and cost for an area.",
    category: "construction",
    icon: "Grid3x3",
    keywords: ["flooring", "area", "material", "cost"],
  },
  {
    slug: "tiles-calculator",
    title: "Tiles Calculator",
    description: "Number of tiles required with wastage.",
    category: "construction",
    icon: "LayoutGrid",
    keywords: ["tiles", "area", "wastage", "count"],
  },
  {
    slug: "concrete-calculator",
    title: "Concrete Calculator",
    description: "Volume of concrete and material ratios.",
    category: "construction",
    icon: "Box",
    keywords: ["concrete", "volume", "cement", "sand", "aggregate"],
  },

  // ─────────────────────────────── Travel ────────────────────────────────
  {
    slug: "fuel-cost-calculator",
    title: "Fuel Cost Calculator",
    description: "Estimate fuel cost for a trip by distance & mileage.",
    category: "travel",
    icon: "Fuel",
    keywords: ["fuel", "cost", "trip", "petrol", "diesel"],
    popular: true,
  },
  {
    slug: "mileage-calculator",
    title: "Mileage Calculator",
    description: "Compute fuel efficiency (km/l or mpg).",
    category: "travel",
    icon: "Gauge",
    keywords: ["mileage", "efficiency", "mpg", "km/l"],
  },
  {
    slug: "distance-calculator",
    title: "Distance Calculator",
    description: "Distance between two coordinates (Haversine).",
    category: "travel",
    icon: "MapPin",
    keywords: ["distance", "coordinates", "haversine", "gps"],
  },
  {
    slug: "travel-budget-calculator",
    title: "Travel Budget",
    description: "Plan total trip cost across all expenses.",
    category: "travel",
    icon: "Luggage",
    keywords: ["travel", "budget", "trip", "expenses", "cost"],
  },

  // ──────────────────────────── Unit Conversion ──────────────────────────
  {
    slug: "length-converter",
    title: "Length Converter",
    description: "Convert metres, feet, miles, inches and more.",
    category: "conversion",
    icon: "Ruler",
    keywords: ["length", "distance", "metre", "feet", "mile"],
  },
  {
    slug: "weight-converter",
    title: "Weight Converter",
    description: "Convert kilograms, pounds, ounces, tonnes.",
    category: "conversion",
    icon: "Weight",
    keywords: ["weight", "mass", "kg", "pound", "ounce"],
  },
  {
    slug: "temperature-converter",
    title: "Temperature Converter",
    description: "Convert Celsius, Fahrenheit and Kelvin.",
    category: "conversion",
    icon: "Thermometer",
    keywords: ["temperature", "celsius", "fahrenheit", "kelvin"],
  },
  {
    slug: "area-converter",
    title: "Area Converter",
    description: "Convert square metres, acres, hectares & more.",
    category: "conversion",
    icon: "Square",
    keywords: ["area", "acre", "hectare", "square"],
  },
  {
    slug: "volume-converter",
    title: "Volume Converter",
    description: "Convert litres, gallons, cups and cubic units.",
    category: "conversion",
    icon: "Beaker",
    keywords: ["volume", "litre", "gallon", "cup"],
  },
  {
    slug: "speed-converter",
    title: "Speed Converter",
    description: "Convert km/h, mph, m/s and knots.",
    category: "conversion",
    icon: "Gauge",
    keywords: ["speed", "velocity", "kmh", "mph", "knot"],
  },
  {
    slug: "data-storage-converter",
    title: "Data Storage Converter",
    description: "Convert bytes, KB, MB, GB, TB and bits.",
    category: "conversion",
    icon: "HardDrive",
    keywords: ["data", "storage", "bytes", "megabyte", "gigabyte"],
  },
  {
    slug: "time-converter",
    title: "Time Converter",
    description: "Convert seconds, minutes, hours, days & weeks.",
    category: "conversion",
    icon: "Clock",
    keywords: ["time", "seconds", "minutes", "hours", "days"],
  },

  // ──────────────────────────── Programming ──────────────────────────────
  {
    slug: "json-formatter",
    title: "JSON Formatter",
    description: "Beautify, minify and validate JSON instantly.",
    category: "programming",
    icon: "Braces",
    keywords: ["json", "format", "beautify", "minify", "pretty"],
    popular: true,
  },
  {
    slug: "json-validator",
    title: "JSON Validator",
    description: "Validate JSON with precise error messages.",
    category: "programming",
    icon: "CircleCheck",
    keywords: ["json", "validate", "lint", "error"],
  },
  {
    slug: "base64-encoder-decoder",
    title: "Base64 Encoder/Decoder",
    description: "Encode and decode Base64 text quickly.",
    category: "programming",
    icon: "Binary",
    keywords: ["base64", "encode", "decode", "atob", "btoa"],
  },
  {
    slug: "uuid-generator",
    title: "UUID Generator",
    description: "Generate v4 UUIDs in bulk.",
    category: "programming",
    icon: "Fingerprint",
    keywords: ["uuid", "guid", "identifier", "random"],
  },
  {
    slug: "jwt-decoder",
    title: "JWT Decoder",
    description: "Decode JWT header and payload (no verification).",
    category: "programming",
    icon: "KeyRound",
    keywords: ["jwt", "token", "decode", "json web token"],
  },
  {
    slug: "regex-tester",
    title: "Regex Tester",
    description: "Test regular expressions with live matches.",
    category: "programming",
    icon: "Regex",
    keywords: ["regex", "regular expression", "match", "pattern"],
  },
  {
    slug: "hash-generator",
    title: "Hash Generator",
    description: "Generate SHA-1/256/384/512 hashes.",
    category: "programming",
    icon: "Hash",
    keywords: ["hash", "sha256", "sha512", "checksum", "digest"],
  },
  {
    slug: "unix-timestamp-converter",
    title: "Unix Timestamp Converter",
    description: "Convert between Unix time and human dates.",
    category: "programming",
    icon: "Clock",
    keywords: ["unix", "timestamp", "epoch", "date", "time"],
  },

  // ──────────────────────────── AI Utilities ─────────────────────────────
  {
    slug: "token-counter",
    title: "Token Counter",
    description: "Estimate LLM tokens for any text.",
    category: "ai",
    icon: "Hash",
    keywords: ["token", "llm", "gpt", "count", "context"],
    popular: true,
  },
  {
    slug: "prompt-cost-estimator",
    title: "Prompt Cost Estimator",
    description: "Estimate API cost from input/output tokens.",
    category: "ai",
    icon: "DollarSign",
    keywords: ["prompt", "cost", "api", "pricing", "tokens"],
  },
  {
    slug: "text-statistics",
    title: "Text Statistics",
    description: "Words, sentences, paragraphs and readability.",
    category: "ai",
    icon: "FileText",
    keywords: ["text", "statistics", "words", "readability"],
  },
  {
    slug: "character-counter",
    title: "Character Counter",
    description: "Count characters, words and lines live.",
    category: "ai",
    icon: "Type",
    keywords: ["character", "count", "words", "length"],
  },
  {
    slug: "reading-time-calculator",
    title: "Reading Time",
    description: "Estimate reading & speaking time for text.",
    category: "ai",
    icon: "BookOpenCheck",
    keywords: ["reading time", "wpm", "speaking", "estimate"],
  },
];

// ─────────────────────────────── Lookups ──────────────────────────────────

export const CALCULATOR_MAP: Record<string, CalculatorMeta> = Object.fromEntries(
  CALCULATORS.map((c) => [c.slug, c]),
);

export function getCalculator(slug: string): CalculatorMeta | undefined {
  return CALCULATOR_MAP[slug];
}

export function getCalculatorsByCategory(category: CategoryId): CalculatorMeta[] {
  return CALCULATORS.filter((c) => c.category === category);
}

export function getPopularCalculators(): CalculatorMeta[] {
  return CALCULATORS.filter((c) => c.popular);
}

export function getCategoryCount(category: CategoryId): number {
  return getCalculatorsByCategory(category).length;
}

/** Lightweight fuzzy search across title, description and keywords. */
export function searchCalculators(query: string): CalculatorMeta[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  return CALCULATORS.map((c) => {
    const haystack = [
      c.title.toLowerCase(),
      c.description.toLowerCase(),
      c.category,
      ...c.keywords,
    ].join(" ");
    let score = 0;
    for (const t of terms) {
      if (c.title.toLowerCase().includes(t)) score += 5;
      if (c.keywords.some((k) => k.includes(t))) score += 3;
      if (haystack.includes(t)) score += 1;
    }
    return { c, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.c);
}
