# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn start          # dev server on http://localhost:3000
yarn build          # production build → dist/
yarn lint           # ESLint on src/**/*.{js,jsx,ts,tsx}
yarn format         # Prettier write
yarn check-ts       # TypeScript type check (no emit)
yarn check-format   # Prettier check
yarn storybook      # Storybook dev on port 6006
```

No test suite — Storybook (`src/stories/`) is used for component development only.

## Environment

Copy `.env.example` to `.env`. Key variables:

- `VITE_APP_ENV` — controls API base URL: `production` → `https://api.spryplan.com`, `dev` → `https://dev-api.spryplan.com`, anything else → `http://localhost:8000`
- `VITE_MOCK_AUTH=true` — disables 401 redirect (useful for local dev without a backend)
- `VITE_AMPLITUDE_API_KEY` — analytics (can be left empty)

## Architecture

### Module resolution

`tsconfig.json` sets `baseUrl: ./src`, so all imports resolve from `src/`. E.g. `import X from 'globals/hooks/useProfile'` — no `../../` needed.

### Data layer (`src/globals/`)

The entire shared layer lives here:

- **`globals/apiClient.ts`** — Axios instance with `withCredentials: true` (cookie auth). Interceptors handle: 401 → redirect to `/login` (skipped if `VITE_MOCK_AUTH=true`), 422 → reshapes FastAPI validation errors into `Record<string, string>`. The selected organization ID is stored here as a module-level variable and kept in sync with `sessionStorage`.
- **`globals/services/`** — one file per domain (auth, profile, user, members, teams, agenda, home, feedback, organization, team/personal charts). Each exports a plain object of async functions calling `apiClient`.
- **`globals/hooks/`** — TanStack Query wrappers over services. The hook is the preferred way to access any server state from components.
- **`globals/context/InsightsContext.tsx`** — single React context managing the open/count state of the AI Insights panel.
- **`globals/constants/`** — `PROFILE_TYPES` (admin/manager/member), `PERMISSIONS` enum, `QUERY_STALE_TIME` (5 min).

### Multi-organization

A user can belong to multiple organizations. The active org ID is managed by `useSelectedOrganizationId` — it syncs three places: the TanStack Query cache (`SELECTED_ORG_KEY`), a module-level variable in `apiClient.ts` (read by every service call), and `sessionStorage` (persistence across page reloads). Switching org via `setSelectedOrgId` invalidates all queries except `selectedOrganizationId` itself, triggering a full data refresh.

### Auth & routing (`src/App.tsx`)

React Router v7 with two loader-guarded route trees:

- `/login`, `/signup` — `loginLoader` checks existing session and redirects authenticated users away
- All other routes — `protectedLoader` authenticates via `/auth/`, loads user data, seeds the org ID, then falls through; unauthenticated users are redirected to `/login`

Route layout hierarchy: `ProtectedLayout` (sidebar + error boundary + toasts) wraps all authenticated pages. `OnboardingLayout` wraps the onboarding flow. `InsightsProvider` wraps the entire authenticated session.

### Access control

`<CheckAccess>` component (wraps any route element) checks `organization.role` against `allowedProfileTypes` and `organization.permissions` against `requiredPermissions`. The `usePermissions()` hook provides the same checks imperatively. Roles cascade: admin ⊇ manager ⊇ member.

### Component organization (`src/components/`)

- **`ui/`** — shadcn-style primitives (button, input, dialog, dropdown-menu, table, etc.)
- **`layout/`** — page shell components (ProtectedLayout, LogInLayout, OnboardingLayout, PageContainer, PageHeader)
- **`navigation/`** — Sidebar
- **`features/`** — cross-cutting feature components (CheckAccess, FeedbackDialog, KPICard, etc.)
- **`forms/`** — form-specific components
- Top-level named folders (Avatar, DataTable, DatePicker, Pill, etc.) — standalone reusable components

### Styling

Tailwind CSS v4 via `@tailwindcss/vite` plugin (no `tailwind.config` classes needed for v4 features). SCSS modules (`.module.scss`) are used extensively for component-scoped styles — 75 files across the codebase. CSS module class names use `camelCase` (configured in `vite.config.ts`). SVGs are imported as React components via `vite-plugin-svgr`.

### Pages (`src/pages/`)

| Route | Page |
|---|---|
| `/home` | `HomePage` — dashboard widgets |
| `/team-view/analytics` | `AnalyticsPage` — team-level charts |
| `/team-view/insights` | `Insights` — AI insights panel |
| `/personal-analytics` | `PersonalAnalyticsPage` |
| `/organization` | `OrganizationPage` |
| `/settings/members` | `MembersPage` |
| `/settings/teams` | `TeamsPage` |
| `/settings/meetings-costs` | `MeetingsCostsPage` (admin only) |
| `/settings/profile` | `ProfilePage` |
| `/onboarding/profile` + `/onboarding/invite-members` | Two-step onboarding |

## Design System & Figma

- Before any UI task: check the Figma design system first (via MCP tools `get_design_context` / `search_design_system`) for an existing component or variant.
- NEVER create new base components (button, input, card, drawer, icon-button, etc.) in `src/components/ui/` if a similar one already exists — always reuse and extend the existing one.
- Colors, spacing, padding, border-radius, typography, shadows, sizes — take exclusively from Figma variables/design tokens; do not hardcode new values in SCSS modules.
- Icons come from the project's existing SVG icon set (via `vite-plugin-svgr`); do not generate new SVGs if the design system already has a matching icon in Figma.
- If a Figma frame contains a component that does not exist in code — ask the user first whether to create a new component or whether it is a variant of an existing one.
- When the user provides a Figma link to a specific frame — fetch the design context of that frame before writing any code.
- When working from a specific Figma frame/screen link: first inspect the actual frame contents via `get_design_context` to identify which elements are instances of design system components (and which library/variant they belong to). For each such element, cross-reference it against the project's design system in `src/components/ui/` (and Code Connect mappings if present) to find the matching existing component, and reuse that component with the correct props/variant — rather than rebuilding the element from scratch as custom markup.
