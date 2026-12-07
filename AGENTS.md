# Project guidance

This is a standalone project maintained directly in the repository. There is no connected editor platform managing these files.

## Project-owned rules

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
- **Generated files.** Do not edit a file whose header says it is automatically generated.

## Bundle builder architecture

- Keep the home experience in TanStack's index route; preserve the platform router and SSR bootstrap.
- Product definitions live in JSON, while asset pointers are resolved in the catalog; this keeps card rendering data-driven without embedding binaries.
- Store all quantities by product ID and variant ID in one shared hook; both builder and review must use the same update function to stay synchronized.
- Use integer cents in pricing utilities and the review's initial line prices as canonical; reference camera-card prices conflict with the reference summary.
- Persist only explicitly saved configurations to browser localStorage, validating the entire payload before restoration; this assignment specifically requires local-only persistence.
