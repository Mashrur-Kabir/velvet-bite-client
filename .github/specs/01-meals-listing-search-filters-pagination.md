**Overview**

Add full-text search, client-side filter controls, and server-backed pagination to the existing Meals listing. The feature reuses the existing `MealCard` and category badges, introduces a compact search + filter control bar (client component) and a pagination control. The page will query `publicService.getMeals` using the existing `IMealFilter` query shape and render results with server-provided `meta` for pagination.

**Depends on**

- Backend `/meals` endpoint supporting query params and returning `meta` (page, limit, total, totalPages). (The frontend already expects this via `IMealResponse`.)
- None otherwise — no new backend routes are required if the API already supports `search`, `categoryId`, `page`, and `limit`.

**Routes**

- `GET /meals` — list view, accepts query params: `search`, `category` (presently used in UI), `categoryId`, `providerId`, `isAvailable`, `limit`, `page`, `sortBy`, `sortOrder`.
- Query examples: `/meals?search=pasta&page=2&limit=12`, `/meals?category=Italian`.

**Templates** (reused vs. new components)

- Reuse: `components/modules/public/MealCard.tsx` (existing card layout), `components/modules/public/CategoryCard.tsx` (category badges list), `components/modules/homepage/HeroSearch.tsx` (search UI pattern).
- New (recommended):
  - `components/modules/public/MealsFilterBar.tsx` — client component that exposes search box, sort select, availability toggle, and page-size selector. Uses `useRouter` to push query params.
  - `components/ui/Pagination.tsx` — small, reusable pagination control (previous, numbered pages, next). Uses accessible buttons and updates `page` query param.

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

**Definition of done**

- [ ] The `/meals` page supports a `search` query param (e.g., `/meals?search=salad`) and returns filtered results.
- [ ] Category badges continue to work; selecting a category updates the UI and uses `categoryId` (or `category` mapped to `categoryId`) for the backend query.
- [ ] A search input is visible (above the grid) on desktop and mobile; submitting it updates the URL and the results.
- [ ] Pagination controls render when `meta.totalPages > 1`; clicking a page updates the `page` query param and shows the correct page of results.
- [ ] Page size (limit) is configurable via the filter bar; changing it updates the URL and triggers correct results/meta.
- [ ] Loading states use `components/ui/skeleton.tsx` and there are no layout jumps when pages change.
- [ ] Reused `MealCard` is used for each item; grid remains 4-per-row on desktop.
- [ ] No console.log statements added; code follows repository formatting and lint rules.
- [ ] Unit tests cover the `MealsFilterBar` (URL updates) and `Pagination` (rendering and navigation) with Vitest.
- [ ] Implementation does not require backend changes beyond the documented query params and meta (if the backend is missing any part, the spec calls it out under "Depends on").
