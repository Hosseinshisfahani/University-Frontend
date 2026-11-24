# Frontend agent rules

Institute modular monolith. The architecture source of truth is `ARCHITECTURE.md` in the backend repository, §2.

## Zero-Crossing

- `(public)` and university `_components` must never import `(institutes)` or `features/institutes`.
- Institute A must never import institute B.
- Portals inside one institute import `_shared/` only — not sibling portal `_components/`.
- Allowed kernel: `@/lib/*`, `@/components/*`, `@/features/auth`, `@/features/finance`, `@/features/tenancy`, `@/modules/*`.
- Linking to `/psy` by URL is fine. Importing psy CSS/components from university or auth is not.

## Fat files

- Prefer 400–900 LOC cohesive `[feature].tsx` files in each portal `_components/`.
- Do not add `hooks/`, `ui/`, `views/`, or `lib/` folders inside an institute.
- `page.tsx` stays a thin composer.

## Shared modules

Reusable capabilities (content, reviews, forms, shop, LMS, booking) live in `modules/`. Each module ships neutral screens (`public.tsx`, `admin.tsx`, and `provider.tsx` for booking). Those screens must not import an institute. The standard template at `/i/[slug]` mounts them. Tenancy context lives in `features/tenancy`. Those folders must not import an institute or university presentation. An institute portal may import them and keep its own fat files for presentation. Shop admin order, refund, and stats calls go to `/api/v1/institutes/<slug>/shop/admin/`.

## New institute

Do not copy the psychology institute. Enable modules on an `Institute` row and mount `@/modules/*` screens. Add a custom portal, and an `instituteZones` call, only when the presentation cannot be the standard templates. Update `ROUTES.md` when URLs change.
