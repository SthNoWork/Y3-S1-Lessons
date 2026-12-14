# Internet Programming — Course Overview

> **Course Definition:** This course guides you to build **any web-related application**—a Website, a Single-Page Web App (SPA), or a Server-Side API for web and mobile clients—covering the full stack from **JavaScript/TypeScript and Vue 3** on the frontend to **NestJS, PostgreSQL/Prisma, and JWT Authentication** on the backend.

---

## The 6 Core Ideas

1. **HTTP Is Stateless & Declarative Contracts Come First:** Every HTTP request must carry its own context (method, path, query, body, `Authorization` header). Choose accurate methods (`GET` safe & idempotent, `POST` neither, `PUT`/`DELETE` idempotent) and status codes (`200`, `201`, `204`, `400`, `401`, `403`, `404`, `409`).
2. **Single-Threaded Event Loop & Non-Blocking Async:** JavaScript runs synchronous code to completion, drains the **microtask queue** (Promise `.then`/`.catch` and code after `await`), then runs one **task queue** callback (`setTimeout`, DOM/network events). Always `await` promises, check `res.ok` on `fetch`, and avoid blocking the call stack.
3. **TypeScript Erases Types at Build Time:** Types (`interface`, `type`, discriminated unions, `Partial<T>`, `Omit<T, K>`, `unknown`) catch bugs in the editor, **not at runtime**. The backend must validate every untyped JSON request with `ValidationPipe` and class DTOs (`class-validator`).
4. **Declarative UI = Function of State (Vue 3 & Pinia):** Never mutate the DOM by hand or mutate props in child components. Keep **props down, events up**, use `ref()`/`.value` and `computed()` for derived state, `watch()` for side effects, stable `:key="item.id"` in `v-for`, and `storeToRefs(store)` for shared Pinia state.
5. **Relational Integrity, Transactions & Concurrency Safety:** Store one fact in one place (`1-N` FK on the `N` side; `N-N` via join table). A `$transaction` gives **atomicity** (all-or-nothing), **not** automatic row locking on plain reads—prevent lost updates with a single conditional `UPDATE` (`updateMany` with `where: { booked: { lte: capacity - seats } }`) and avoid `N+1` queries with `include`.
6. **Authentication (401) vs Authorisation (403) & Defense in Depth:** Frontend route guards and validation are **UX only**; the NestJS API enforces security. Hash passwords with slow, salted `argon2id` (never plain/AES/MD5/SHA-256), sign JWTs with `JWT_SECRET` (payload is base64url-encoded, not encrypted), check roles in `RolesGuard`, and check record ownership in the service.

---

## Full-Stack Request Path

![Web Request Lifecycle](_components/web-request-flow.md)

---

## Essential Status Codes & Commands

| Code | Meaning | When to Use |
| :--- | :--- | :--- |
| `200` | OK | Successful read (`GET`) or update (`PATCH`) |
| `201` | Created | `POST` created a new resource |
| `204` | No Content | Successful `DELETE` with no response body |
| `400` | Bad Request | Validation error, bad type, unknown field, invalid `ParseIntPipe` id |
| `401` | Unauthorized | Missing, invalid, or expired JWT; wrong login credentials |
| `403` | Forbidden | Valid user, but wrong role (`RolesGuard`) or not the owner (service check) |
| `404` | Not Found | Resource id does not exist |
| `409` | Conflict | State clash (not enough seats left, duplicate email) |

```bash
# TypeScript & Vite
npx tsc --noEmit          # type-check without emitting JS
npm run dev               # Vite dev server (localhost:5173)
npm run build             # production bundle into dist/

# Prisma & PostgreSQL
npx prisma migrate dev --name init   # create + apply SQL migration (dev)
npx prisma migrate deploy            # apply existing migrations (tests/prod)
npx prisma generate                  # regenerate typed PrismaClient
npx prisma db seed                   # run seed script

# Playwright Browser E2E (in e2e/)
npx playwright test                  # run all browser E2E tests headless
npx playwright test --headed         # watch tests in a visible browser
npm run test:ui                      # interactive UI mode + locator picker
npm run codegen                      # record user clicks as starter code
npx playwright test --repeat-each=4 --workers=4  # detect hidden sharing / flakiness
```

---

## Technical Vocabulary Decoder

| Term | Plain-English Meaning |
| :--- | :--- |
| **CORS / Preflight (`OPTIONS`)** | Browser Same-Origin Policy check (`Access-Control-Allow-Origin`). `curl`/Postman ignore CORS; it does not secure an API. |
| **Microtask vs Task Queue** | Promises / `await` continuations run *before* the next `setTimeout` or I/O task. |
| **Discriminated Union** | Union of object types sharing a literal tag (e.g. `kind: "idle" \| "error"`) so TS narrows fields safely. |
| **Single-File Component (`.vue`)** | Combines `<script setup lang="ts">`, `<template>`, and `<style scoped>`; compiled by Vite. |
| **`storeToRefs(store)`** | Extracts reactive `ref`/`computed` properties from a Pinia store without losing reactivity. |
| **DTO + `ValidationPipe`** | Class with `class-validator` decorators (`whitelist`, `forbidNonWhitelisted`, `transform`) blocking mass assignment. |
| **N+1 Query Problem** | 1 query for a list + $N$ queries in a loop; fixed with Prisma `include` or `select`. |
| **Lost Update Race** | Two concurrent read-check-write requests overwrite each other; fixed with atomic conditional `UPDATE`. |
| **`argon2id` vs JWT** | `argon2id` is a slow, salted one-way password hash; JWT (`header.payload.signature`) is signed, not encrypted. |
| **SQL Injection / `$queryRaw` (W9)** | User input concatenated into SQL (`$queryRawUnsafe`) becomes executable code; Prisma API or tagged `$queryRaw` template sends data as `$1` parameters (use `@IsIn` for `ORDER BY`). |
| **Stored vs Reflected XSS & CSP (W9)** | Unescaped HTML (`v-html`, `innerHTML`, `javascript:` `:href`) runs attacker JS in the victim's origin; `{{ }}` escapes by default and `Content-Security-Policy` blocks inline scripts. |
| **IDOR & Mass Assignment (W9)** | **IDOR:** accessing another user's ID without service ownership checks (`403`). **Mass assignment:** unvalidated body fields (`role`); blocked by DTO + `forbidNonWhitelisted`. |
| **CSRF & `SameSite` (W9)** | Malicious sites trigger cross-origin requests carrying browser cookies automatically; mitigated by `SameSite=Lax/Strict`, CSRF tokens, or Bearer `Authorization` headers. |
| **`helmet` & Rate Limiting (`429`) (W9)** | `app.use(helmet())` sets `nosniff`, `X-Frame-Options`, `CSP`, and hides `X-Powered-By`; `@nestjs/throttler` returns `429` after N attempts per IP (needs `trust proxy` behind Nginx). |
| **Test Doubles (`Stub`/`Mock`/`Spy`/`Fake`) (W10)** | Stubs return fixed answers, Mocks verify calls (`vi.fn()`), Spies wrap real functions (`vi.spyOn`), and Fakes provide working in-memory replacements (`mockFetch`). |
| **Supertest E2E & `fileParallelism` (W10)** | Supertest sends real HTTP to NestJS in memory against a migrated `.env.test` DB; `fileParallelism: false` prevents parallel files from colliding on `resetDatabase()`. |
| **Prisma `P2002` Unique Constraint (W10)** | Database `@@unique([userId, eventId])` eliminates check-then-insert double-click races; catch `P2002` to return `409 ConflictException`. |
| **Playwright Browser / Context / Page (W10b)** | One **Browser** process per worker; a fresh incognito **BrowserContext** (isolated cookies/`localStorage`) per test; a **Page** is one tab (two contexts = two logged-in users in one test). |
| **Web-First Assertions & Auto-Waiting (W10b)** | `await expect(locator).toBeVisible()` retries until true (default 5s) and actions check visibility, stability, enabled, and pointer-events automatically—eliminating flaky `waitForTimeout()` sleeps. |
| **`storageState` & Playwright Fixtures (W10b)** | `auth.setup.ts` logs in once and saves cookies/`localStorage` JWT to `.auth/*.json` (keep out of Git); custom `base.extend` fixtures arrange test data via API before `use()` and clean up after `use()` even on failure. |
| **`page.route()` & Page Object Model (W10b)** | `page.route()` intercepts browser HTTP requests (`abort`, `fulfill`, `continue`) to test offline/409/500 UI states; Page Objects centralize a shared page's locators while keeping assertions in test files. |
