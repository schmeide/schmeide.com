# 0010: Inner pages, shared plan ids and the /go app bridge

**Status:** accepted. Builds on 0008.

## Context

Turning schmeide.com from a single landing page into the full site (#45) adds the remaining inner pages (`contact`, `how-it-works`, `examples`, `about`, `pricing`, `acceptable-use`), extends the early-access request form (`who` and optional `message`) to match `schmeide.app`'s access-request endpoint (#47, #53), aligns plan ids between pricing and app checkout (#51), and routes outbound app entry links through `/go` (#55).

## Decision

- **Shared plan contract (`src/lib/plans.ts`).** `PLAN_IDS` (`starter`, `business`) and `PlanId` mirror the plan ids exposed by `schmeide.app` (`GET /plans`). Both `PricingPageContent` and `appHref` type-check against `PlanId`, and `src/content/content.test.ts` fails if two plans share an id or drift from `PLAN_IDS`.
- **The `/go` bridge (`src/lib/href.ts`).** `GO_CONTRACT` defines the `/go` path, query parameters (`plan`, `intent`), intents (`describe`, `pricing`, `sign-in`), and the 2000-character limit on `idea` matching `schmeide.app`. `appHref(APP_URL, { name: "go", ... })` writes `plan` and `intent` to the query string and trims `idea` into the URL fragment (`#idea=...`), dropping any empty value or value over 2000 characters. Header "Sign in", open-mode main CTAs, and open-mode plan buttons route through `/go`.
- **Waitlist request shape (`src/lib/waitlist/`).** `WaitlistInput` and `WaitlistEntry` include `who` (`owner`, `investor`, `other`, required) and optional `message` (max 1000 chars), matching `schmeide.app`'s `POST /access-requests` schema (`name` max 100, `email` max 254, `business` max 280). `endpointAdapter` sends `credentials: "omit"` on cross-origin requests.
- **Structured data (`src/lib/structured-data.ts`).** `personJsonLd` and optional `founders` on `organizationJsonLd` emit `Person` entries on `/about/` only for founders whose fields are confirmed.
- **Inner and legal page shells.** All new inner pages and legal pages (`/privacy/`, `/terms/`, `/acceptable-use/`) use the `isReady` gate from 0008: unconfirmed pages remain `noindex` and out of `sitemap.xml`, unconfirmed home-page section links stay hidden, and unconfirmed prices/examples/founder details are omitted in production while `footer.legalLinks` always links to all three legal pages.

## Consequences

- `src/lib/plans.ts`, `GO_CONTRACT`, and `personJsonLd` join the allowed helpers in `docs/ARCHITECTURE.md`.
- Once human decisions land (contact email, screenshots, measured facts, founder details, prices, and legal texts), replacing `placeholder(...)` values in `src/content/site.ts` publishes those pages and enables their home-page links without changing components or routes.
- Pointing `NEXT_PUBLIC_WAITLIST_ENDPOINT` at the app server (#53) waits only on publishing the confirmed privacy text (#52).
