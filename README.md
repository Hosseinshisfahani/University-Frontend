# Frontend — Next.js

Feature-based App Router client for the university platform.

Institute UI is colocated with routes (modular monolith). See `ARCHITECTURE.md` §2 and `AGENTS.md`.

## Structure

```
frontend/
  app/
    (public)/                      # university marketing (/, /think-tanks/[slug])
      _components/                 # university chrome + landing sections
    (auth)/                        # cookie-based JWT login/register
    (institutes)/(psy_institute)/  # psychology institute
      _shared/                     # api, types, hooks, tokens
      (psy|patient|therapist|admin)/_components/
  modules/                         # shared content, shop, lms, forms, booking, reviews
  templates/standard/              # standard institute shell and routes (/i/<slug>)
  components/                      # generic primitives (ThemeToggle, ThemeProvider)
  features/
    auth/                          # session store, login/logout hooks
    finance/                       # platform wallet/ledger helpers
    tenancy/                       # institute context, guards, hrefs
    think-tanks/
    news/
  lib/
    api/client.ts                  # credentials: 'include', CSRF, silent refresh
    providers/                     # React Query provider
```

## Auth security

- Tokens are never stored in Zustand, LocalStorage, or SessionStorage.
- The browser attaches HttpOnly cookies via `credentials: 'include'`.
- `/api/*` is rewritten to Django so cookies stay same-origin in development.
- Zustand holds only `isAuthenticated`, profile fields from `/auth/me/`, and UI state.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run check:registry
```

`check:registry` validates the committed `module-registry.json` contract, rejects
duplicate module identifiers and route prefixes, and checks that ready modules
have a directory under `modules/`. It runs without a backend checkout. When the
backend registry changes, update this snapshot from its `dump_module_registry`
output and commit it together with the corresponding frontend modules.
