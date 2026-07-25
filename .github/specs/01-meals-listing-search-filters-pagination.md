**Overview**

Add full-text search, client-side filter controls, and server-backed pagination to the existing Meals listing. The feature reuses the existing `MealCard` and category badges, introduces a compact search + filter control bar (client component) and a pagination control. The page will query `publicService.getMeals` using the existing `IMealFilter` query shape and render results with server-provided `meta` for pagination.

**Depends on**

- Backend `/meals` endpoint supporting the canonical query params and returning a `meta` object. Required `meta` fields: `page` (number), `limit` (number), `total` (number), and `totalPages` (number). The frontend expects the response shape in `IMealResponse`.
- No additional backend routes are required if the API supports the canonical params below.

**Routes**

- `GET /meals` — list view. Canonical query params and defaults used by the frontend:
  - `search` (string) — full-text search; default: absent (no filtering).
  - `category` (string) — UI-friendly category name mapped to `categoryId` on the server call (optional).
  - `categoryId` (string) — backend category id (optional).
  - `providerId` (string) — filter by provider (optional).
  - `isAvailable` (boolean) — filter available meals (optional).
  - `limit` (number) — page size; frontend defaults to `12` if absent; allowed values: `12`, `24`, `48`.
  - `page` (number) — page number; default: `1`.
  - `sortBy` / `sortOrder` — optional sorting.

  Examples: `/meals?search=pasta&page=2&limit=12`, `/meals?category=Italian`.

**Templates** (reused vs. new components)

- Reuse: `components/modules/public/MealCard.tsx` (existing card layout), `components/modules/public/CategoryCard.tsx` (category badges list), `components/modules/homepage/HeroSearch.tsx` (search UI pattern).
- New (recommended):
  - `components/modules/public/MealsFilterBar.tsx` — client component that exposes search box, sort select, availability toggle, and page-size selector. Uses `useRouter` to push query params.
  - `components/ui/Pagination.tsx` — small, reusable pagination control (previous, numbered pages, next). Uses accessible buttons and updates `page` query param.
  - Implementation note: `MealsFilterBar` page-size selector should offer the explicit choices `12`, `24`, and `48` to match backend expectations.

**Files to change/create**

- Change: `src/app/(commonLayouts)/meals/page.tsx` — integrate `MealsFilterBar`, read `search` + `page` from `searchParams`, pass `limit` and `page` into `publicService.getMeals`, render `Pagination` using `mealsRes.meta`.
- Change: `src/components/modules/homepage/HeroSearch.tsx` — normalize query parameter name to `search` (currently emits `searchTerm`).
- Create: `src/components/modules/public/MealsFilterBar.tsx` (client)
- Create: `src/components/ui/Pagination.tsx`
- (Optional) Create tests: `src/components/modules/public/MealsFilterBar.test.tsx` and `src/components/ui/Pagination.test.tsx` with Vitest + React Testing Library.

**New dependencies**

- None. Use existing UI primitives in `components/ui/*` and existing `publicService`.

**Rules for implementation**

- Follow design and implementation rules in `.github/copilot-instructions.md` (color palette, card layout, skeleton usage, Zod forms for inputs where applicable). Do not duplicate those rules in code comments — reference them from the spec.
- Use `publicService.getMeals` and the `IMealFilter` shape for all API queries — do not call the backend with ad-hoc param names. Ensure the client components build `effectiveParams` identical to existing server-aware mapping in `meals/page.tsx` (e.g., map `category` -> `categoryId` using the categories cache).
- Use `components/ui/skeleton.tsx` for list loading states rather than raw spinners or blank screens.
- Accessibility: pagination must be keyboard navigable and announce current page via ARIA attributes.
- Performance: only call `publicService.getMeals` once per page render; client controls should update the URL and rely on server rendering / route navigation for results (Next.js App Router pattern). Avoid client-side double-fetching.
- Navigation: client controls (`MealsFilterBar`, category badges, `Pagination`) should update the URL using `useRouter().push()` so the App Router performs a server/edge render for the new `searchParams`. Do not perform client-only fetches that duplicate server work.

**Definition of done**

- [ ] The `/meals` page supports a `search` query param (e.g., `/meals?search=salad`) and returns filtered results.
- [ ] Category badges continue to work; selecting a category updates the UI and uses `categoryId` (or `category` mapped to `categoryId`) for the backend query.
- [ ] A search input is visible above the grid and is focusable on both desktop and mobile; submitting it updates the URL and the results.
- [ ] Pagination controls render when `meta.totalPages > 1`; clicking a page updates the `page` query param and shows the correct page of results.
- [ ] Page size (limit) is configurable via the filter bar with allowed values `[12, 24, 48]`; changing it updates the URL and triggers correct results/meta.
- [ ] Loading states use `components/ui/skeleton.tsx` and there are no layout jumps when pages change.
- [ ] Empty and error states are handled: when the API returns an error or zero results, the UI displays the empty/ error state (as designed) and no uncaught console errors occur.
- [ ] Reused `MealCard` is used for each item; grid remains 4-per-row on desktop.
- [ ] No console.log statements added; code follows repository formatting and lint rules.
- [ ] Unit tests cover the `MealsFilterBar` (URL updates) and `Pagination` (rendering and navigation) with Vitest.
- [ ] Backend `meta` must include `page`, `limit`, `total`, and `totalPages` as numbers; DoD verification will assert `mealsRes.meta.totalPages` is present when pagination is rendered.
- [ ] Implementation follows App Router navigation: filter and pagination changes use `useRouter().push()` to update `searchParams` and rely on server rendering for results.
