# miss-micros-hub

The front door for **miss-micros-bookclub**: login, invite redemption, profile, and a launcher for the other apps. Auth itself is handled by `miss-micros-auth`; this is only the UI.

**Stack:** Nuxt 4 · Vue 3 · Better Auth Vue client · Vercel

## Pages

- `/` — project launcher (requires sign-in)
- `/login` — Discord sign-in for existing members; honors `?next=` for allow-listed origins
- `/invite/[code]` — stages the invite with the auth service, then starts Discord sign-in
- `/profile` — name, avatar, sign out

## Run locally

```
cp .env.example .env
npm install
npm run dev -- --host hub.localhost     # http://hub.localhost:3000
```

Requires `miss-micros-auth` running. Scripts: `typecheck`.

## Decisions made

- **Nuxt (Vue)** for the hub, chosen as a framework different from the other apps (Next.js, Express+React, TanStack Start) and as a learning goal.
- **No auth logic here.** The hub uses `better-auth/vue` against the separate auth service, with `credentials: 'include'`.
- **Shared parent domain with subdomains** per app for the first iteration; hub is the apex/`hub` host.
- **Route guard** via a named `auth` middleware, applied per page.
- **`?next=` is restricted** to same-origin paths or the configured project origins to avoid open redirects.
- **Project URLs are runtime config** (`NUXT_PUBLIC_*`), not hard-coded.

## Decisions left to make

- **SSR session handling.** The guard runs client-side only (the session cookie belongs to the auth origin). Options: forward cookies in SSR, or make pages client-only.
- **Admin UI** for creating and revoking invites, and who is allowed to use it (see auth README).
- **Invite link format** and what the page shows for invalid/expired/used invites and non-members (currently a generic message; the auth service's error is not surfaced).
- **Post-login landing** and error pages when the auth callback is rejected.
- **UI kit / styling** (Nuxt UI, Tailwind, plain CSS). Currently unstyled.
- **Launcher content:** static list vs. data from the DB; per-member visibility.
- **Path-based routing** (`/wheel`, `/bookfall`, …) under one host vs. subdomains.
- **Domain and Vercel project setup**, including a staging environment.
- **Tests** (component/e2e) and CI.
