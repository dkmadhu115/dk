-- Seed the v1 roadmap. Idempotent: re-running only inserts missing rows.

-- ── Features (top-level) ────────────────────────────────────────────────
INSERT INTO roadmap_tasks (code, wave, title, description, impact, effort, sort_order) VALUES
  -- Wave 1 — quick wins
  ('W1-01', 1, 'Vercel Analytics + Speed Insights', 'Measure traffic, web vitals and per-calculator usage.', 4, 1, 1),
  ('W1-02', 1, 'Resolve the 33 stub calculators', 'Hide "coming soon" dead-ends from listings, search and sitemap; implement high-traffic ones.', 4, 1, 2),
  ('W1-03', 1, 'FAQ + HowTo + Breadcrumb JSON-LD', 'Add rich-result structured data to every calculator page.', 5, 2, 3),
  ('W1-04', 1, 'Shareable permalinks (inputs in URL)', 'Encode calculator state in the URL so shared links reproduce results.', 4, 2, 4),
  ('W1-05', 1, 'Metric / Imperial unit toggle', 'Global unit-system switch wired into health and conversion calculators.', 4, 2, 5),
  ('W1-06', 1, 'Accessibility pass (WCAG 2.2 AA)', 'Fix effect bugs, labels, focus order and colour contrast.', 4, 2, 6),
  ('W1-07', 1, 'PWA: manifest + offline', 'Installable app with manifest, icons and offline support.', 3, 2, 7),
  ('W1-08', 1, 'Per-calculator dynamic OG images', 'Slug-aware Open Graph images for better social CTR.', 3, 2, 8),
  ('W1-09', 1, 'Print / PDF export of results', 'Print stylesheet plus an export button in CalcShell.', 3, 2, 9),
  ('W1-10', 1, 'Privacy / Terms / About pages', 'Trust and compliance pages required for GDPR and AdSense.', 3, 1, 10),
  -- Wave 2 — strategic
  ('W2-11', 2, 'Amortization / repayment schedule tables', 'Year-by-year schedules for EMI, mortgage, loan and SIP.', 5, 3, 11),
  ('W2-12', 2, 'Math correctness test suite', 'Vitest on formulas + Playwright smoke tests. Wrong numbers kill trust.', 4, 3, 12),
  ('W2-13', 2, 'Rich per-calculator explanatory content', 'Intro, worked examples and related terms — the core SEO moat.', 5, 4, 13),
  ('W2-14', 2, 'Embeddable widget / iframe embed generator', 'Embed codes drive backlinks and referral traffic.', 4, 3, 14),
  ('W2-15', 2, 'Comparison / scenario mode', 'Compare two loans or investments side by side.', 4, 3, 15),
  ('W2-16', 2, 'Live currency FX rates', 'Cached exchange-rate API for the currency converter.', 4, 3, 16),
  ('W2-17', 2, 'i18n scaffolding + locale number formatting', 'next-intl plus locale-aware number/currency formatting.', 4, 4, 17),
  ('W2-18', 2, 'Saved calculation history', 'Persist a history of calculations (localStorage, then Neon).', 3, 3, 18),
  -- Wave 3 — larger bets
  ('W3-19', 3, 'Scale breadth to 150-300 calculators', 'Data-driven config so each new calculator is cheap to add.', 5, 5, 19),
  ('W3-20', 3, 'AI natural-language calculator', 'Type a question, get the right calculator (Vercel AI Gateway).', 4, 4, 20),
  ('W3-21', 3, 'Content / guides hub (blog)', 'Compounding organic traffic from long-form guides.', 4, 5, 21),
  ('W3-22', 3, 'Accounts + cross-device sync', 'User accounts syncing favourites and history via Neon + auth.', 2, 4, 22),
  ('W3-23', 3, 'Monetization (AdSense / affiliate)', 'Ad and affiliate placement once traffic justifies it.', 3, 2, 23),
  ('W3-24', 3, 'CI pipeline (build, lint, tests on PR)', 'Automated checks on every pull request.', 3, 3, 24)
ON CONFLICT (code) DO NOTHING;

-- ── Subtasks (Wave 1, fully decomposed) ─────────────────────────────────
WITH s(code, parent_code, title, sort_order) AS (
  VALUES
    ('W1-01.1','W1-01','Install @vercel/analytics and @vercel/speed-insights',1),
    ('W1-01.2','W1-01','Render <Analytics/> and <SpeedInsights/> in app/layout.tsx',2),
    ('W1-01.3','W1-01','Verify the production build succeeds',3),
    ('W1-01.4','W1-01','Confirm data flows after deploy',4),

    ('W1-02.1','W1-02','Audit registered vs implemented calculators',1),
    ('W1-02.2','W1-02','Add an implemented flag to the registry',2),
    ('W1-02.3','W1-02','Exclude stubs from listings, search, sitemap and static params',3),
    ('W1-02.4','W1-02','Shortlist high-traffic stubs to implement next',4),

    ('W1-03.1','W1-03','Extend CalculatorMeta with an faq[] field',1),
    ('W1-03.2','W1-03','Add BreadcrumbList JSON-LD',2),
    ('W1-03.3','W1-03','Derive HowTo schema from calculator steps',3),
    ('W1-03.4','W1-03','Author FAQs for the top 20 calculators',4),
    ('W1-03.5','W1-03','Validate with the Google Rich Results Test',5),

    ('W1-04.1','W1-04','Serialize calculator inputs to query params',1),
    ('W1-04.2','W1-04','Hydrate initial state from the URL',2),
    ('W1-04.3','W1-04','Include values in the Share action',3),
    ('W1-04.4','W1-04','Clear params on Reset',4),

    ('W1-05.1','W1-05','Add a unit-system context and toggle',1),
    ('W1-05.2','W1-05','Build metric/imperial conversion helpers',2),
    ('W1-05.3','W1-05','Wire into health and conversion calculators',3),
    ('W1-05.4','W1-05','Persist the user preference',4),

    ('W1-06.1','W1-06','Fix set-state-in-effect lint errors',1),
    ('W1-06.2','W1-06','Audit form labels and ARIA attributes',2),
    ('W1-06.3','W1-06','Verify keyboard focus order',3),
    ('W1-06.4','W1-06','Check colour contrast in both themes',4),
    ('W1-06.5','W1-06','Run an axe / Lighthouse accessibility audit',5),

    ('W1-07.1','W1-07','Add app/manifest.ts',1),
    ('W1-07.2','W1-07','Generate the PWA icon set',2),
    ('W1-07.3','W1-07','Add an offline service worker',3),
    ('W1-07.4','W1-07','Pass Lighthouse PWA checks',4),

    ('W1-08.1','W1-08','Make opengraph-image slug-aware',1),
    ('W1-08.2','W1-08','Design the OG template with category colours',2),
    ('W1-08.3','W1-08','Verify previews on social platforms',3),

    ('W1-09.1','W1-09','Add a print stylesheet',1),
    ('W1-09.2','W1-09','Add a Print/PDF button to CalcShell',2),
    ('W1-09.3','W1-09','Hide nav and inputs when printing',3),

    ('W1-10.1','W1-10','Create the /privacy page',1),
    ('W1-10.2','W1-10','Create the /terms page',2),
    ('W1-10.3','W1-10','Create the /about page',3),
    ('W1-10.4','W1-10','Link them in the footer',4)
)
INSERT INTO roadmap_tasks (code, parent_id, version, wave, title, sort_order)
SELECT s.code, p.id, p.version, p.wave, s.title, s.sort_order
FROM s JOIN roadmap_tasks p ON p.code = s.parent_code
ON CONFLICT (code) DO NOTHING;
