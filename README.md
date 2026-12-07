# Bundle Builder

A responsive React application for configuring a personalized Wyze home security system. Users choose cameras, a monitoring plan, sensors, and accessories through four accordion steps while a live review panel shows the selected items and their calculated costs.

The implementation combines a data-driven product catalog, independent quantities for each color variant, shared React state, and explicit browser-local saving. It is a frontend assessment project: checkout displays a confirmation dialog rather than placing an order or collecting payment.

## Table of Contents

- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Installation and Setup](#installation-and-setup)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Application Architecture](#application-architecture)
- [State Management](#state-management)
- [Product Data and Assets](#product-data-and-assets)
- [Pricing Logic](#pricing-logic)
- [Local Storage](#local-storage)
- [Responsive Design and Accessibility](#responsive-design-and-accessibility)
- [Testing](#testing)
- [Design Reference and Implementation Tradeoffs](#design-reference-and-implementation-tradeoffs)
- [Future Improvements](#future-improvements)

## Key Features

- **Four-step accordion:** Cameras, Plan, Sensors, and Extra Protection. The camera step opens initially; users can open another step or collapse the current one. Only one step can be expanded at a time.
- **Step progression:** Next buttons advance through the steps. The final button collapses the builder and scrolls to the review panel.
- **Data-driven product cards:** Images, descriptions, optional discount badges, unit prices, compare-at prices, color options, and quantity controls come from the catalog.
- **Product details:** Learn More opens a dialog showing the product description, image or plan icon, and price.
- **Independent variant quantities:** Selecting a different color changes the quantity displayed in the card without overwriting quantities for other colors.
- **Shared quantity controls:** Product cards and review rows update the same state immediately. Quantities cannot go below zero through the controls; the required hub's controls are disabled.
- **Distinct-product counters:** Step headers count selected product IDs, not total units or selected variant rows.
- **Live review:** Selected variants appear as separate rows grouped under Cameras, Sensors, Accessories, and Plan. Categories without selections show an empty-state message.
- **Calculated totals:** Current total, original total, and savings are derived from selected quantities using integer-cent arithmetic.
- **Pre-populated configuration:** Cameras, sensors, the required hub, a MicroSD card, and Cam Unlimited start with the reference quantities.
- **Explicit save and restore:** Save my system for later stores the complete configuration in localStorage; a subsequent load restores quantities, displayed colors, and the expanded step.
- **Checkout demonstration:** A dialog confirms the current total and explicitly states that no payment was taken.
- **Responsive presentation:** Side-by-side desktop layout, stacked tablet/mobile layout, and a five-card camera layout with a horizontal review on very wide screens.

## Technology Stack

| Technology                                           | Role in this project                                                                                           |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| React 19 and React DOM                               | Rendering, functional components, and hook-based UI state                                                      |
| TypeScript 5                                         | Product/state interfaces and strict static checking                                                            |
| Vite 8                                               | Development server, builds, and local preview                                                                  |
| TanStack Start and TanStack Router                   | File-based routing, server-rendered application shell, and navigation infrastructure                           |
| TanStack Query                                       | Query client and provider in the platform shell; bundle selections do **not** use the query cache              |
| Tailwind CSS 4 and `@tailwindcss/vite`               | Utility styling and the global design-token layer                                                              |
| Lucide React                                         | Step, quantity, plan, shipping, and confirmation icons                                                         |
| Radix UI Dialog and Slot                             | Dialog primitives and composable buttons                                                                       |
| `class-variance-authority`, `clsx`, `tailwind-merge` | Button variants and class-name composition                                                                     |
| `tw-animate-css`                                     | Shared UI animation utilities                                                                                  |
| Vitest 4 and jsdom                                   | Automated behavioral tests and browser-like test environment                                                   |
| Testing Library and jest-dom                         | Installed test tooling and configured DOM assertions; current tests exercise pure utilities and route matching |
| ESLint and Prettier                                  | Code-quality and formatting scripts                                                                            |
| Vite and Nitro        | Platform Vite integration and deployment build configuration                                                   |

The template includes additional UI components and their dependencies. Their presence does not imply that the builder implements charts, forms, authentication, or other template capabilities. Bundle data is local; there is no connected application database or external product API.

## Installation and Setup

### Prerequisites

- A current Node.js 22 LTS release, preferably **22.12 or newer** for compatibility with the installed Vite version, and npm; or a current Bun installation.
- Git and access to this repository.

The repository includes `bun.lock` and `bunfig.toml`, so Bun is the lockfile-backed installation path. The npm commands below are also supported by the scripts in `package.json`, but the repository does not include an npm lockfile.

### 1. Clone the repository

Replace the example URL with the URL of your own repository:

```sh
git clone <repository-url> bundle-builder
cd bundle-builder
```

### 2. Install dependencies

Recommended, using the committed Bun lockfile:

```sh
bun install --frozen-lockfile
```

Alternatively, using npm:

```sh
npm install
```

No application API keys or database credentials are required for the current bundle-selection workflow. Product imagery uses hosted asset URLs; see [Product Data and Assets](#product-data-and-assets) for portability considerations.

### 3. Start the development server

```sh
npm run dev
```

Open the local URL printed by Vite and visit `/`. In the hosted environment, the development server is configured by the platform; do not assume the standalone Vite default port.

Bun equivalent:

```sh
bun run dev
```

### 4. Create a production build

```sh
npm run build
```

The build uses the existing TanStack Start/Nitro integration. This project is not configured as a separate React SPA; deployment should preserve its generated server and client outputs. The platform configuration defaults to a Cloudflare deployment target.

### 5. Preview the production build locally

```sh
npm run preview
```

Run this after building, then open the URL printed by the command. A local preview is not a deployment to the published app URL.

## Available Scripts

All scripts below are defined in `package.json`. They can also be run as `bun run <script>`.

| Command              | Script                          | Purpose                                            |
| -------------------- | ------------------------------- | -------------------------------------------------- |
| `npm run dev`        | `vite dev`                      | Start the development server                       |
| `npm run build`      | `vite build`                    | Create a production build                          |
| `npm run build:dev`  | `vite build --mode development` | Build using development mode                       |
| `npm run preview`    | `vite preview`                  | Preview an existing build locally                  |
| `npm run lint`       | `eslint .`                      | Check the repository with ESLint                   |
| `npm run format`     | `prettier --write .`            | Format files in place; this command modifies files |
| `npm test`           | `vitest run`                    | Run the automated test suite once                  |
| `npm run test:watch` | `vitest`                        | Run tests in watch mode                            |

There is no dedicated `typecheck` script in the current package manifest.

## Project Structure

The following is an abbreviated map of the actual repository. The UI directory contains additional template primitives not individually listed here. Dependency folders and generated build output are omitted.

```text
.
├── README.md
├── AGENTS.md
├── roadmap.md
├── package.json
├── bun.lock
├── bunfig.toml
├── components.json
├── vite.config.ts
├── vitest.config.ts
├── tsconfig.json
├── eslint.config.js
├── .prettierrc
├── .prettierignore
├── .gitignore
├── public/
│   ├── favicon.ico
│   └── robots.txt
└── src/
    ├── assets/
    │   └── *.png
    ├── components/
    │   ├── builder/
    │   │   ├── BuilderAccordion.tsx
    │   │   └── ProductCard.tsx
    │   ├── review/
    │   │   └── ReviewPanel.tsx
    │   └── ui/
    │       ├── QuantityStepper.tsx
    │       ├── button.tsx
    │       ├── dialog.tsx
    │       └── … additional template UI primitives
    ├── data/
    │   ├── catalog.ts
    │   └── products.json
    ├── hooks/
    │   ├── useBundle.ts
    │   └── use-mobile.tsx
    ├── lib/
    │   ├── utils.ts
    │   ├── error-capture.ts
    │   └── error-page.ts
    ├── routes/
    │   ├── __root.tsx
    │   ├── index.tsx
    │   └── README.md
    ├── test/
    │   ├── app-routing.test.tsx
    │   ├── bundle.test.ts
    │   └── setup.ts
    ├── types/
    │   └── bundle.ts
    ├── utils/
    │   ├── bundle-state.ts
    │   └── pricing.ts
    ├── router.tsx
    ├── routeTree.gen.ts
    ├── server.ts
    ├── start.ts
    └── styles.css
```

### Application files

| File or directory                             | Responsibility                                                                                                                   |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `src/routes/index.tsx`                        | Home-page composition; creates the bundle controller and manages product-detail and checkout dialog state; defines page metadata |
| `src/components/builder/BuilderAccordion.tsx` | Renders four step headers, selected-product counts, the active product grid, and progression controls                            |
| `src/components/builder/ProductCard.tsx`      | Renders a catalog product, inline variant selector, selected state, and unit-price/quantity controls                             |
| `src/components/review/ReviewPanel.tsx`       | Groups selected rows and renders line prices, shipping copy, guarantee, financing copy, totals, checkout, and saving feedback    |
| `src/components/ui/QuantityStepper.tsx`       | Reusable accessible increment/decrement control used by both columns                                                             |
| `src/components/ui/button.tsx`                | Shared Button primitive with builder-specific variants                                                                           |
| `src/components/ui/dialog.tsx`                | Shared Radix-based dialog primitives                                                                                             |
| `src/hooks/useBundle.ts`                      | Owns the single bundle state, immutable update callbacks, save operation, restoration effect, and feedback notice                |
| `src/hooks/use-mobile.tsx`                    | Template mobile-detection hook; the bundle layout itself uses CSS media queries                                                  |
| `src/data/products.json`                      | Nine product definitions, including default quantities and variants                                                              |
| `src/data/catalog.ts`                         | Exposes typed catalog data, image-key-to-URL mapping, and ordered step titles                                                    |
| `src/types/bundle.ts`                         | `Category`, `Variant`, `Product`, `BundleState`, and `BundleItem` definitions                                                    |
| `src/utils/bundle-state.ts`                   | Initial state, quantity transitions, storage key, and saved-payload validation                                                   |
| `src/utils/pricing.ts`                        | Selected-row derivation, distinct-product counts, currency formatting, and total calculations                                    |
| `src/assets/`                                 | Nine product images and the guarantee badge as local PNG binaries                                                                |
| `src/styles.css`                              | Semantic color/font tokens, component styling, and responsive breakpoints                                                        |
| `src/test/`                                   | Bundle-rule tests, route matching test, and shared test setup                                                                    |

### Platform and tooling files

- **`src/routes/__root.tsx`:** HTML shell, shared metadata/styles/font links, Query provider, nested route outlet, and error/not-found screens.
- **`src/router.tsx`:** Creates the TanStack router and a per-request Query client; configures scroll restoration.
- **`src/routeTree.gen.ts`:** Automatically generated route tree; do not edit by hand.
- **`src/start.ts` and `src/server.ts`:** Platform request middleware and server-rendering error handling. They do not implement shopping APIs.
- **`src/lib/`:** Shared class-merging helper and platform error-capture/reporting utilities.
- **`vite.config.ts`:** Uses the platform's integrated Vite configuration and points to the custom server entry.
- **`vitest.config.ts`:** React test transform, jsdom environment, setup file, and source alias.
- **`tsconfig.json`:** Strict TypeScript settings, including checked indexed access and exact optional-property types.
- **`components.json`:** Shared UI generator configuration.
- **`bun.lock` / `bunfig.toml`:** Dependency lockfile and Bun installation settings.
- **`eslint.config.js` / `.prettierrc` / `.prettierignore`:** Lint and formatting configuration.
- **`public/`:** Favicon and crawler configuration.
- **`AGENTS.md` / `roadmap.md`:** Architecture guidance and implementation task checklist.

## Application Architecture

```text
Root shell + router
        │
        ▼
Home route (index.tsx)
        │
        ├── useBundle() ── bundle state + callbacks
        │       │
        │       ├── bundle-state.ts ── defaults, updates, restoration
        │       └── localStorage ───── explicit save / load
        │
        ├── BuilderAccordion
        │       └── ProductCard × catalog products in active step
        │               ├── inline variant selector
        │               └── QuantityStepper
        │
        ├── ReviewPanel
        │       ├── grouped selected variant rows + QuantityStepper
        │       └── pricing summary derived by pricing.ts
        │
        └── product-details and checkout dialogs
```

Both the builder and review receive the same `BundleController` from the home route. They do not own duplicate selection state. A quantity interaction calls `updateQuantity`, which updates the hook's state and causes both views to derive their next display from the same values.

Step headers and product grids are implemented inside `BuilderAccordion`. The variant selector is implemented inside `ProductCard`. Review rows and the pricing summary are implemented inside `ReviewPanel`. There are no separate `StepHeader`, `VariantSelector`, `ReviewItem`, or `PriceSummary` files in this repository.

## State Management

`useBundle` uses React `useState` with the initializer `initialBundle`. State has three parts:

```ts
interface BundleState {
  quantities: Record<string, Record<string, number>>;
  variants: Record<string, string>;
  activeStep: number | null;
}
```

- **`quantities[productId][variantId]`:** Units selected for each product/variant combination. Products without variants use the key `default`.
- **`variants[productId]`:** The currently displayed color in the product card. Changing it does not change quantities.
- **`activeStep`:** Zero-based step index `0`–`3`, or `null` when all steps are collapsed.

For example, `quantities["cam-v4"] = { white: 2, black: 1 }` represents two white cameras and one black camera. Switching the displayed color from white to black shows quantity one, while preserving the two white units. The review derives two separate rows.

Quantity updates copy the affected state objects rather than mutating the current React state. `changeQuantity` rejects unknown products and invalid variant IDs and clamps decrements to zero, or a minimum of one for required products. The required hub has both UI buttons disabled; its default quantity is one. There is no general maximum quantity rule, and the plan is currently controlled by the same quantity mechanism in its card.

`selectedItems` includes only positive quantities, ordered by catalog product order and the stored variant entries. `selectedCount` counts each selected product ID once, regardless of its quantities or number of selected variants.

The hook keeps a separate feedback notice. The route keeps product-detail and checkout dialog state separately; neither is part of the saved bundle.

## Product Data and Assets

`src/data/products.json` contains the complete static catalog. Each entry defines:

| Field                  | Meaning                                                                    |
| ---------------------- | -------------------------------------------------------------------------- |
| `id`, `name`           | Stable product identifier and display name                                 |
| `category`, `step`     | Review grouping and zero-based accordion placement                         |
| `description`, `image` | Display copy and catalog image key                                         |
| `price`, `compareAt`   | Current and original USD unit prices                                       |
| `discount`             | Optional reference badge percentage; display metadata, not a pricing input |
| `variants`             | Available color IDs, names, and swatch tokens                              |
| `defaultQuantities`    | Initial units per variant or the `default` key                             |
| `required`             | Optional flag used for the hub's minimum quantity and disabled controls    |

`catalog.ts` imports this JSON and exposes it as `Product[]` through a TypeScript assertion. It is not currently runtime-validated against a schema. Product cards are created by filtering the catalog for the active step, not by hardcoding separate card instances.

The initial selection is:

| Product                   | Variant | Quantity |
| ------------------------- | ------- | -------: |
| Wyze Cam v4               | White   |        1 |
| Wyze Cam Pan v3           | White   |        2 |
| Wyze Sense Motion Sensor  | Default |        2 |
| Wyze Sense Hub (Required) | Default |        1 |
| Wyze MicroSD Card (256GB) | Default |        2 |
| Cam Unlimited             | Default |        1 |

Floodlight, doorbell, and battery cameras begin unselected. The initial distinct-product step counts are **2 / 1 / 2 / 1**.

### Image handling

The product images and guarantee badge ship locally in `src/assets/` (PNG binaries matching the names in the supplied "Bundle builder images" README). `catalog.ts` imports each product PNG directly and resolves product image keys to the served asset URL; `ReviewPanel` imports the guarantee badge the same way. The plan uses a Lucide shield rather than a product image.

Images are product-level, not variant-specific: changing colors updates the selected swatch and quantity, but does not swap the product photo. The application also loads DM Sans through Google Fonts, with a local font fallback.

**Portability:** All image binaries are committed locally under `src/assets/`, with `favicon.ico` in `public/`, so the app displays product imagery without a connected platform or hosted asset URLs. A clean clone runs the full application, images included, after a standard install.

## Pricing Logic

All bundle calculations are centralized in `src/utils/pricing.ts`:

- **`money(value)`:** Formats a USD amount with two decimal places.
- **`selectedItems(state)`:** Derives one selected row per positive product/variant quantity.
- **`selectedCount(state, step)`:** Counts distinct selected products in a step.
- **`totals(state)`:** Returns `total`, `original`, and `savings`.

For each selected row, totals convert its unit prices to integer cents before multiplication and addition:

```text
current cents = round(unit price × 100) × quantity
original cents = round(compare-at price × 100) × quantity

total = sum(current cents) / 100
original = sum(original cents) / 100
savings = (sum(original cents) − sum(current cents)) / 100
```

Product cards display unit prices. Review rows display quantity-multiplied line totals, with a crossed-out original line total when `compareAt > price`. A zero current price is labeled FREE. Plan prices have a `/mo` suffix.

The initial configuration calculates:

| Amount         |   Value |
| -------------- | ------: |
| Current total  | $187.89 |
| Original total | $238.81 |
| Savings        |  $50.92 |

### Pricing boundaries

- Discount badge percentages are stored reference copy, **not dynamically calculated discounts**. Calculated monetary savings use `compareAt - price` and quantity.
- Free shipping's crossed-out **$5.99** is informational and is not included in either calculated total.
- The **$9.99/mo** plan is included in the displayed total according to its quantity. Hardware and recurring fees are not separated into distinct checkout totals.
- The **as low as $19.19/mo** financing label is static design copy and does not recalculate when the bundle changes.
- No tax, payment fees, promotion codes, or financing eligibility calculations are implemented.

## Local Storage

The storage key is defined in `src/utils/bundle-state.ts`:

```text
wyze-security-system-v1
```

### Saving

Clicking **Save my system for later** serializes the current `BundleState` as JSON. It saves all product/variant quantities, each displayed variant, and the current expanded step. A success message confirms saving. A storage failure shows a message asking the user to allow browser storage and retry.

Saving is explicit, not automatic. Changes made after a save remain in memory until saved again; reloading restores the last saved configuration rather than the latest unsaved changes.

### Restoring

The hook reads localStorage inside a mount effect, after the initial render. This avoids reading browser-only storage during server rendering. The page initially uses catalog defaults and then applies the restored configuration.

`restoreBundle`:

1. Falls back to the default bundle when storage is missing or JSON is malformed.
2. Requires quantity and variant containers and a quantity record for every catalog product.
3. Accepts only known variant keys and nonnegative safe-integer quantities; invalid quantity data resets the bundle to defaults.
4. Ensures the required hub has at least one unit.
5. Restores valid displayed variants; invalid or missing displayed variants retain their defaults.
6. Restores a valid step index or `null`; an invalid step retains the initial camera step.

The configuration is browser- and origin-specific. There is no account-based synchronization, expiry, migration framework, or server-side storage. Clearing site data removes the saved configuration. Catalog changes can invalidate old saved payloads.

## Responsive Design and Accessibility

The layout is defined in `src/styles.css`, using semantic tokens and CSS media queries alongside Tailwind utilities:

| Width            | Presentation                                                               |
| ---------------- | -------------------------------------------------------------------------- |
| 1600px and above | Five camera cards in one row; review below with item and summary columns   |
| 901–1599px       | Builder and review side by side; camera cards in two columns               |
| 900px and below  | Builder and review stacked vertically                                      |
| 520px and below  | Mobile heading, single-column product cards, adjusted spacing and controls |
| Below 360px      | Additional compact typography and spacing adjustments                      |

Controls include accessible labels, quantity groups, disabled decrement buttons at zero, variant `aria-pressed` states, and accordion `aria-expanded`/`aria-controls` attributes. Quantity values and savings use live announcements; save feedback uses a status region. Product and checkout dialogs use shared Radix primitives. The stylesheet includes reduced-motion overrides.

These mechanisms support accessibility but do not constitute a complete accessibility audit.

## Testing

Run all committed tests:

```sh
npm test
```

Run the relevant test files with capped workers:

```sh
npm test -- src/test/bundle.test.ts src/test/app-routing.test.tsx --maxWorkers=2
```

The repository currently contains **11 tests**:

- Ten bundle-rule tests cover the initial step, seeded selections and counters, independent variants, nonnegative quantities, required-hub minimum, exact initial totals, quantity-based recalculation, saved-state restoration, collapsed-step restoration, and invalid-data fallback.
- One route test verifies that `/` matches a content route instead of falling back to not found.

These are utility and route-matching tests; they do not render the full application or automate browser interactions. During implementation, separate manual browser automation checked step progression, variant switching, review synchronization, product dialogs, save/reload, checkout confirmation, image loading, and horizontal overflow at 320px, 390px, 768px, 1440px, and 1800px. Those browser scripts are not committed as a runnable end-to-end suite.

## Design Reference and Implementation Tradeoffs

Design reference: [Frontend Test Figma](https://www.figma.com/design/JYf61etQVqeseX7oY5alGz/Frontend-Test-Figma?node-id=68-8088).

The Figma URL did not expose the design during implementation. The supplied **Frame 1735**, **Frame 1736**, and **iPhone 13 & 14 – 35** PNG exports were used as the visual reference. The application has not been audited against live Figma measurements.

- **Conflicting camera prices:** The Pan v3 card in the export shows $34.98/$39.98, while the review shows two units totaling $47.98/$57.98. The implementation uses review-derived unit prices of **$23.99/$28.99** in both views so the initial total remains $187.89 and quantity changes stay consistent.
- **Reference discount badge:** The Pan v3's 12% badge is preserved from the export, despite not matching the canonical unit-price discount. Badge percentages should be reconciled before real commerce use.
- **Limited image resolution:** Cropped screenshots preserve the reference product appearance but are less sharp than original image exports.
- **Unshown step contents:** The exports show expanded camera content. Other expanded steps reuse the same card layout and review products, with implementation-supplied descriptions.
- **Mobile initial state:** The first step opens as required by the task, even though the mobile screenshot shows collapsed product content.
- **Layout choice:** Standard desktop uses the two-column reference; very wide desktop adapts the second export's five-card and horizontal-review arrangement.
- **Infrastructure:** The existing TanStack Start application shell is retained instead of introducing `App.tsx`, `main.tsx`, or a second router.
- **Commerce scope:** Shipping, guarantee, and financing labels are presentation copy. Checkout does not integrate payments, orders, subscriptions, inventory, or fulfillment.

## Future Improvements

The following are suggestions, **not implemented features**:

1. Export original product assets and variant-specific photos, and verify precise spacing and typography against live Figma.
2. Reconcile reference price/badge inconsistencies and derive discount percentages from canonical prices.
3. Separate one-time hardware costs from recurring plan charges; define plan quantity limits and real shipping/tax rules.
4. Add runtime catalog validation and versioned saved-configuration migrations.
5. Add committed browser end-to-end tests for interactions, persistence, storage failures, and responsive layouts, plus an accessibility audit.
6. Add a real checkout service with server-verified pricing, inventory checks, and order confirmation.
7. Add optional authenticated cross-device saving and a portable asset strategy for standalone hosting.
