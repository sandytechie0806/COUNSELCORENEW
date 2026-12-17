# CounselCore — Master Frontend Quality Assurance & End-to-End Testing Audit

**Project:** CounselCore (`sandytechie0806/COUNSELCORENEW`)  
**Branch:** `main` (commit `ee65d31`)  
**Audit Date:** 2026-12-17  
**Audit Type:** Read-Only Frontend-Only Quality Assurance & End-to-End Audit  

---

## A. Executive Summary

- **Project Reviewed:** CounselCore Next.js 16 frontend application (`counsel core/`), covering the public landing page, role selection, authentication, Corporate Portal, Professional Portal, onboarding flows, and local JSON/mock API routes.
- **Scope:** Full read-only source inspection and live browser E2E testing on `http://localhost:3000` across all 31 discovered route entries (27 UI routes: 25 static/redirect routes, 1 dynamic `[id]` route, and 1 `not-found` fallback; plus 4 API routes), 14 forms, interactive controls, responsive viewports, accessibility, state/storage isolation, and frontend security posture.
- **Testing Approach:** Strict read-only inspection (`npx tsc --noEmit`, `npm run lint`, static code analysis) combined with live Chrome DevTools browser automation across unauthenticated, Corporate, and Professional user journeys. Zero application source files, test files, or configuration files were modified.
- **Overall Result:** **FRONTEND QA PASSED WITH MAJOR ISSUES** (Frontend Completion Assessment: **Mostly complete**).
- **Major Findings:**
  1. **Corporate Logout Does Not Clear Session (`AUTH-001`, Critical):** Clicking Logout in `src/components/corporate/Sidebar.tsx` or Sign Out in `src/components/corporate/Header.tsx` redirects to `/` without calling `clearSession()`, leaving the Corporate session active so direct navigation to `/corporate/dashboard` still grants full access.
  2. **Cross-User Data Bleed in `localStorage` (`DATA-001`, Critical):** While profiles and terms are scoped by email, all Corporate operational data (`counselcore_corp_*`) and all Professional operational/financial data (`counselcore_applications`, `counselcore_saved_jobs`, `counselcore_saved_projects`, `counselcore_active_engagements`, `counselcore_transactions`, `counselcore_bank_details`) are stored globally, leaking user A's bank details, withdrawals, applications, and saved items to user B.
  3. **Fresh Corporate Basic Plan Blocked from Posting (`CORP-001`, High):** New Corporate users start on the `Basic` plan (1 combined Job/Project limit), but `INITIAL_JOBS` (3) and `INITIAL_PROJECTS` (3) already occupy 6/1 slots, immediately blocking new users from creating a job or project without upgrading.
  4. **Professional Job & Project Filter String Mismatches (`PROF-001`, High):** `WORK_MODES` (`"On-site"` vs `"Onsite"`) and `PRACTICE_AREAS` (`"GST & Indirect Taxes"` vs `"GST & Tax"`, `"Statutory Audit"` vs `"Audit & Assurance"`, etc.) do not match `MOCK_JOBS`/`MOCK_PROJECTS`, returning `0` results for valid categories.
  5. **Cross-Portal Workflows Not Connected (`FLOW-001`, High):** Corporate Portal (`corporateData.ts`) and Professional Portal (`mockStore.ts`) use completely separate `localStorage` stores and static mock arrays; jobs/projects created in Corporate never appear in Professional discovery, and Professional applications/proposals never appear in Corporate review.
  6. **Mobile Sidebar Toggle Broken on Desktop-to-Mobile Resize (`RESP-001`, High):** On both Corporate and Professional dashboards resized from `1440×900` to `375×812`, `isSidebarOpen` lacks a `resize` listener and remains `true`, leaving the `z-50` sidebar overlapping the header toggle button (which is labeled `"Close Menu"`) and blocking clicks. Cold-load mobile verification (`375×812` from initial load) is pending.
  7. **Portal Role Guards Missing (`AUTH-002`, High):** `corporate/layout.tsx`, `professional/layout.tsx`, and `onboarding/layout.tsx` check `getSession()` but never verify `session.user.role`, allowing cross-portal URL access.
- **Main Blockers / Limitations:**
  - `chrome_devtools/evaluate_script` was blocked by environment policy, preventing programmatic DOM `scrollWidth > innerWidth` pixel measurements (responsive layouts were verified via `resize_page` and accessibility-tree snapshots).
  - Microsoft Edge and Mozilla Firefox were not tested (Chrome only).
  - `npm run lint` (`next lint`) failed because Next.js 16 CLI treats `lint` as a project directory argument.

---

## B. Environment and Repository Baseline

| Item | Value |
|---|---|
| **Repository** | `https://github.com/sandytechie0806/COUNSELCORENEW` |
| **Checked-out Branch** | `main` (HEAD `ee65d31`) |
| **Git Status (Before Audit)** | `M data/profiles.json` (pre-existing local user data modification) |
| **Git Status (After Audit)** | `M data/profiles.json` (pre-existing records `current_user`, `vsurya2107@gmail.com`, `vvvsurya2107@gmail.com`, `vvsurya2107@gmail.com` preserved; two QA test records `qa.pro@testpro.com` and `qa.pro2@testpro.com` appended during live `/api/profile` & `/api/terms/accept` E2E tests) + `?? docs/audits/` (permitted report directory) |
| **Node.js / npm** | `v24.13.1` / `11.8.0` |
| **Framework / React** | Next.js `^16.4.6` (Turbopack) / React `^19.0.0` / TypeScript `^5.7.3` / Tailwind CSS `^3.4.17` |
| **Browser Tested** | Google Chrome via Chrome DevTools MCP |
| **Existing Automated Tests** | None configured in `package.json` (`dev`, `build`, `build:next`, `build:worker`, `deploy:worker`, `start`, `lint`) |

---

## C. Complete Route Inventory

Discovered from `src/app/**/page.tsx`, `src/app/not-found.tsx`, and `src/app/api/**/route.ts`:

| # | Route | Portal / Group | Guard / Redirect Behavior (Unauthenticated) | Live Test Result |
|---|---|---|---|---|
| 1 | `/` | Public / Landing | Public (`200 OK`) | PASS (1 `next/image` quality warning) |
| 2 | `/select-role` | Shared | Public (`200 OK`) | PASS (3 `next/image` `sizes`/LCP warnings) |
| 3 | `/auth` | Auth | Public (`200 OK`, defaults to Professional Sign Up) | PASS (DOM label/`id`/`autocomplete` issues) |
| 4 | `/onboarding/profile` | Professional Onboarding | Redirects to `/select-role` if no session | PASS (redirect + authenticated flow) |
| 5 | `/onboarding/terms` | Professional Onboarding | Redirects to `/select-role` if no session; `/professional/dashboard` if terms accepted | PASS (redirect + authenticated flow) |
| 6 | `/corporate` | Corporate | Server redirect (`src/app/corporate/page.tsx`) -> `/corporate/dashboard` -> `/select-role` | PASS |
| 7 | `/corporate/onboarding` | Corporate Onboarding | Redirects to `/select-role` if no session | PASS |
| 8 | `/corporate/terms` | Corporate Onboarding | Redirects to `/select-role` if no session; `/corporate/dashboard` if terms accepted | PASS |
| 9 | `/corporate/dashboard` | Corporate | Redirects to `/select-role` if no session; `/corporate/terms` if terms unaccepted | PASS (with logout session defect) |
| 10 | `/corporate/jobs` | Corporate | Same as `/corporate/dashboard` | PASS WITH DEFECTS (Basic plan 6/1 quota block) |
| 11 | `/corporate/projects` | Corporate | Same as `/corporate/dashboard` | PASS WITH DEFECTS (placeholder quick actions) |
| 12 | `/corporate/search` | Corporate | Same as `/corporate/dashboard` | PASS WITH DEFECTS (`"CA"` search, missing CMA filter) |
| 13 | `/corporate/shortlisted` | Corporate | Same as `/corporate/dashboard` | PASS WITH DEFECTS (missing CMA filter, no delete confirm) |
| 14 | `/corporate/subscriptions` | Corporate | Same as `/corporate/dashboard` | PASS (simulated billing/top-up) |
| 15 | `/corporate/reports` | Corporate | Same as `/corporate/dashboard` | PASS (sample/synthetic data) |
| 16 | `/corporate/profile` | Corporate | Same as `/corporate/dashboard` | PASS (persists 15/15 fields) |
| 17 | `/professional` | Professional | Server redirect (`src/app/professional/page.tsx`) -> `/professional/dashboard` -> `/select-role` | PASS |
| 18 | `/professional/dashboard` | Professional | Redirects to `/select-role` if no session; `/onboarding/terms` if terms unaccepted | PASS WITH DEFECTS (`undefined` activity, dead bell) |
| 19 | `/professional/jobs` | Professional | Same as `/professional/dashboard` | PASS WITH DEFECTS (filter mismatches) |
| 20 | `/professional/jobs/[id]` | Professional | Same as `/professional/dashboard` (tested `JOB-101`, `JOB-105`) | PASS |
| 21 | `/professional/projects` | Professional | Same as `/professional/dashboard` | PASS WITH DEFECTS (filter mismatch, dead milestone request) |
| 22 | `/professional/applications` | Professional | Same as `/professional/dashboard` | PASS |
| 23 | `/professional/billing` | Professional | Same as `/professional/dashboard` | PASS (simulated payout/bank) |
| 24 | `/professional/verification` | Professional | Same as `/professional/dashboard` | PASS WITH DEFECTS (hardcoded docs, non-persistent upload) |
| 25 | `/professional/support` | Professional | Same as `/professional/dashboard` | PASS (simulated ticket) |
| 26 | `/professional/profile` | Professional | Same as `/professional/dashboard` | PASS |
| 27 | `/nonexistent-route-404` | Fallback (`not-found.tsx`) | HTTP `404` with custom `Page Not Found` UI | PASS |
| 28 | `GET/POST /api/profile` | API | Local JSON (`data/profiles.json`) + memory cache; email-scoped | PASS (security: no auth header check) |
| 29 | `POST /api/profile/validate` | API | Server-side validation helper | INSPECTED (not directly invoked by UI) |
| 30 | `GET /api/terms/status` | API | Local JSON (`data/profiles.json`); email-scoped | PASS |
| 31 | `POST /api/terms/accept` | API | Local JSON (`data/profiles.json`); requires both flags | PASS (500 response exposes `stack`) |

---

## D. Component and Interactive Element Inventory

- **Common (`src/components/common/`, `src/components/ui/`):** `Modal`, `Toast`, `ActionButton`, `Button`, `EmptyState`, `ImageWithSkeleton`, `Logo`, `PageHeader`, `StatusBadge`, `ProfileSuccessModal`, `WelcomeSuccessModal`, `Skeleton` primitives.
- **Corporate (`src/components/corporate/`):** `Sidebar`, `Header`, `BatteryUsageMeter`, `CandidateProfileModal`, `JobApplicantsModal`, `PostJobModal`, `PostProjectModal`, `PlanCheckoutModal`, `PaymentSuccessCelebration`.
- **Professional (`src/components/professional/`):** `Sidebar`, `Header`, `DocumentUploader`, `ResumeUploader`, `EducationSection`, `ExperienceSection`, `MultiSelectChips`, `PhoneDialInput`, `RoleFieldsForm`, `SearchableRoleSelect`, `SearchableSelect`.

---

## E. Corporate Portal Results

- **`/corporate/onboarding`:** 4-tab form (`Basic Info`, `Contact`, `Legal & Tax`, `Authorized Person`). Validates 15 required fields and optional format rules (TAN, GSTIN, CIN, PAN, URL, established year). Bug: `registrationNumber` (TAN) is omitted from `tab3Fields` (`onboarding/page.tsx:155`, `profile/page.tsx:143`), so an invalid TAN jumps to Tab 4 instead of Tab 3.
- **`/corporate/terms`:** Blocks submission until both checkboxes are checked; records acceptance in `counselcore_corporate_terms_v1:<email>` and shows welcome modal before redirecting to `/corporate/dashboard`.
- **`/corporate/dashboard`:** Displays `Enterprise Talent Hub`, 3 KPI cards (`ACTIVE PROJECTS 03`, `SHORTLISTED CANDIDATES 05`, `UPCOMING INTERVIEWS 00`), `Post` dropdown, Semantic Search bar (navigates to `/corporate/search?q=...`), Recent Shortlisted cards, Quick Actions, and Active Postings filter tabs (`All | Active | Reviewing`).
- **`/corporate/jobs`:** Lists jobs from `localStorage`, supports `Post a Job`, `Edit`, `Publish`, `Close Role`, `Find Matches`, `View Applicants`, and `Delete` (with `window.confirm` + 5s Undo banner). On a fresh Basic plan, `Post a Job` immediately redirects to `/corporate/subscriptions` because seeded `INITIAL_JOBS` (3) + `INITIAL_PROJECTS` (3) exceed the Basic limit of 1. In `JobApplicantsModal`, `Decline` only mutates local component state (`declinedIds`) and resets when closed, and `JOB_APPLICANTS_MAP` references missing IDs `PRO-109`–`PRO-112` (so counts like `14` only render `10` profiles).
- **`/corporate/projects`:** Supports `Post a New Project`, `Edit`, `Finish & Post`, `Delete` (`window.confirm`), double-click card to edit, and `View Proposals` (`Accept & Engage`, `Decline`, `Undo`). Quick Actions (`Bulk Upload`, `Re-post Old`, `Help Desk`, `Invites`) and `Talk to a Consultant` are toast-only placeholders. `proposalsCount` and `unreadProposals` are hardcoded numbers that do not match `proposals.length`.
- **`/corporate/search`:** Supports search, sort, filters, shortlist toggle, and `CandidateProfileModal`. Issues: 1–2 char queries (e.g., `"CA"`) fail token filtering (`t.length > 2`) and fall back to substring matching across all 16 profiles; Profession dropdown omits `Cost and Management Accountant (CMA)`; pagination buttons (`Prev`/`Next`) are hardcoded disabled; `Schedule Expert Interview` in `CandidateProfileModal` consumes 1 contact credit and closes without opening a scheduler or updating status on `/corporate/shortlisted`.
- **`/corporate/shortlisted`:** Displays shortlisted profiles, status `<select>`, Grid/List toggle, and CSV export (`Export List`). Issues: missing `CMA` in profession filter; Trash remove button has no confirmation dialog; CSV export does not escape quotes or formula prefixes.
- **`/corporate/subscriptions`:** `+ Add 10 Extra Contact Credits` adds credits for free without checkout. `PlanCheckoutModal` simulates payment with pre-filled dummy card (`Kiruthika R`, `4532 •••• •••• 8821`, `09/29`, `428`), lacks Luhn/expiry validation, and immediately activates `Enterprise` custom plans upon submitting a quotation request. Invoice `Send to Email` is a simulated toast. (`src/lib/plansConfig.ts` is unused dead config.)
- **`/corporate/reports`:** Marked `"Sample Preview Data"`; metrics/charts are mostly synthetic/multiplied constants; displays `"1 Experts"` grammar issue.
- **`/corporate/profile`:** Loads/saves all 15/15 fields cleanly to `counselcore_corporate_profile_v1:<email>`.

---

## F. Professional Portal Results

- **`/onboarding/profile`:** 3-tab dynamic form supporting 7 professional roles (`Advocate`, `CA`, `CS`, `CMA`, etc.). Empty Tab 1 validation works. `Advocate` full flow + `Use Sample Doc` (`Advocate_Certificate.pdf`) + OTP simulation (`1234`, though any 4-char string is accepted) transitions cleanly to `/onboarding/terms`. `Change Role` mutates wrong localStorage key (`counselcore_profile`).
- **`/onboarding/terms`:** Disables `Accept & Enter Dashboard` until both checkboxes are checked; persists via `POST /api/terms/accept` and `markTermsAcceptedLocally`.
- **`/professional/dashboard`:** Displays `Welcome back, QA Pro User`, `100%` completion, KPI cards (`ACTIVE APPLICATIONS 7`, `ACTIVE PROJECTS 3`, `TOTAL EARNED (NET) ₹1,01,850`, `SAVED MANDATES 0` from global mock defaults). `Recent Activity` renders `TechCorp Global India • undefined` and `Nexora Innovations • undefined` (`app.corporateName || app.company` / `app.proposedAmount` undefined on `MOCK_APPLICATIONS`). Header notification bell has no click handler.
- **`/professional/jobs` & `/professional/jobs/[id]`:** Displays 15 `MOCK_JOBS`. Bookmark toggle, `Easy Apply`, and `Apply Now` work and update `Applied` badge. `Work Mode` (`"On-site"` vs `"Onsite"`) and `Practice Area` (`"GST & Indirect Taxes"` vs `"GST & Tax"`, etc.) filter mismatches return `0` results. `Easy Apply` inputs (`applicantName`, `applicantEmail`, `applicantPhone`) are collected in UI state but ignored on submit.
- **`/professional/projects`:** Displays 10 `MOCK_PROJECTS` and 4 `MOCK_ACTIVE_ENGAGEMENTS`. `Submit Proposal` modal works (though `proposedDuration` and `milestones` are ignored on submit). Practice Area `<select>` (`GST & Indirect Taxes`) fails to match `GST & TAX`. `Upload Deliverable` is toast-only (`FRONTEND SIMULATION`), and `Request Milestone Approval` on `PRJ-101` produced no modal or toast (non-functional).
- **`/professional/applications`:** Displays applied jobs/projects, `View Status` 4-step tracker modal, and `Withdraw` + `Confirm Withdrawal` modal (removes from `localStorage` and decrements count).
- **`/professional/billing`:** Displays earnings/transactions from global `mockStore`. `Manage Account`, `Request Payout` (simulated `TXN-WD-*` `"Paid"` entry), and `Invoice` modal work as `FRONTEND SIMULATION`. Bank form lacks IFSC regex validation.
- **`/professional/verification`:** Hardcodes `pan_card_surya.pdf` and `bar_council_enrollment_surya.pdf` regardless of logged-in user; uploads only update local React state and are lost on refresh.
- **`/professional/support`:** Ticket submission (`#CC-SUP-8492`) is a `FRONTEND SIMULATION` that resets after 4s; FAQ accordion works.
- **`/professional/profile`:** Loads and saves profile via `POST /api/profile` and `safeSaveProfileLocally`. Note: `saveProfileToDb` (`src/lib/db.ts:85-88`) resets `termsAccepted: false` in `data/profiles.json` on profile save, though local `isTermsAcceptedLocally` keeps dashboard access working on the same browser.

---

## G. Authentication and Registration Results

- **Login (`/auth?mode=login`):**
  - Empty submit shows `Email is required.` and `Password is required.`
  - Unregistered email (`durkasri8@gmail.com`) is blocked with `"Your credentials are not registered yet. Please sign up to create an account first."` (inline + toast).
  - Password visibility toggle, `Continue with Google` (`"Google sign-in coming soon"` toast), and `Forgot password?` (`"... (Demo)"` toast) work as implemented.
- **Sign Up (`/auth?mode=signup`):**
  - Validates `fullName`, `email`, `password` (min 8 chars), `confirmPassword` match, and (for Corporate) `mobileNumber` (`/^[6-9]\d{9}$/`) + `companyName`.
  - Minor gap: submitting empty `confirmPassword` when `password` is also empty shows no error on `confirmPassword`.
- **Role Selection (`/select-role`):**
  - Cleanly routes Corporate -> `/auth?mode=signup&role=corporate` and Professional -> `/auth?mode=signup&role=professional`.

---

## H. Cross-Portal E2E Results

| Scenario | Result | Details |
|---|---|---|
| **A: Corporate Registration & Professional Discovery** | **NOT IMPLEMENTED (Isolated Stores)** | Jobs (`QA Corporate Counsel`) and Projects (`QA Contract Audit`) created in Corporate Portal (`corporateData.ts`) do **not** appear in `/professional/jobs` or `/professional/projects` (`MOCK_JOBS`/`MOCK_PROJECTS` in `mock.ts`). |
| **B: Professional Application & Corporate Review** | **NOT IMPLEMENTED (Isolated Stores)** | Applications submitted in Professional Portal (`counselcore_applications`) are not visible in Corporate `JobApplicantsModal` (`JOB_APPLICANTS_MAP` in `corporateData.ts`). |
| **C: Professional Proposal & Corporate Review** | **NOT IMPLEMENTED (Isolated Stores)** | Proposals submitted in Professional Portal do not appear in Corporate `View Proposals` modal. |
| **D: Engagement Workflow** | **FRONTEND SIMULATION** | Professional `Active Engagements` are seeded from `MOCK_ACTIVE_ENGAGEMENTS`; deliverable upload is toast-only and `Request Milestone Approval` is a no-op; Corporate has no linked engagement fulfillment view. |
| **E: User Isolation** | **FAILED (Critical Bleed)** | Signing up as `qa.pro2@testpro.com` after `qa.pro@testpro.com` leaked `qa.pro@testpro.com`'s `Statutory Audit Manager` application, `ROC Annual Governance & Secretarial Filings` proposal, `ICICI Bank` bank details, `₹0` available payout, and `TXN-WD-4286` withdrawal transaction. |

---

## I. Button and Interaction Audit

| Control / Route | Classification | Notes |
|---|---|---|
| Login / Sign Up Submit (`/auth`) | **WORKING** | Validates fields, blocks unregistered emails, routes by role. |
| `Continue with Google` / `Forgot password?` (`/auth`) | **PLACEHOLDER / FRONTEND SIMULATION** | Shows info/demo toast only. |
| Corporate Sidebar `Logout` & Header `Sign Out` | **NON-FUNCTIONAL (Security)** | Redirects to `/` without calling `clearSession()`. |
| Professional Sidebar & Header `Logout` | **WORKING** | Calls `clearSession()` and redirects to `/`. |
| Professional Header Notification Bell | **NON-FUNCTIONAL** | No `onClick` handler or popover. |
| Corporate Header Notification `Mark all read` | **FRONTEND SIMULATION** | Hardcoded local state; resets on refresh. |
| Corporate Search `Prev` / `Next` Pagination | **NON-FUNCTIONAL** | Hardcoded `disabled`. |
| Corporate `Schedule Expert Interview` (`CandidateProfileModal`) | **PARTIALLY WORKING** | Consumes 1 credit and closes modal, but does not schedule or update status. |
| Corporate Shortlist `Remove` (Trash icon) | **PARTIALLY WORKING** | Removes candidate immediately with no confirmation dialog. |
| Corporate Job `Delete` & Project `Delete` | **WORKING** | Uses `window.confirm`; Job delete includes 5s Undo banner. |
| Corporate Projects Quick Actions (`Bulk Upload`, `Re-post Old`, `Help Desk`, `Invites`) & `Talk to a Consultant` | **PLACEHOLDER** | Show toast only; no modal or action. |
| Corporate `+ Add 10 Extra Contact Credits` & `PlanCheckoutModal` | **FRONTEND SIMULATION** | Instant free top-up / dummy card checkout in `localStorage`. |
| Corporate Invoice `Send to Email` | **FRONTEND SIMULATION** | Toast only. |
| Professional `Easy Apply` / `Apply Now` / `Submit Proposal` | **FRONTEND SIMULATION** | Saves to global `localStorage` `counselcore_applications`; ignores some modal fields (`applicantName`, `proposedDuration`, `milestones`). |
| Professional `Withdraw` Application (Red button) | **WORKING** | Opens `Confirm Withdrawal` modal; Cancel aborts cleanly, Confirm removes application. |
| Professional `Upload Deliverable` | **FRONTEND SIMULATION** | Toast only; no state update. |
| Professional `Request Milestone Approval` (`PRJ-101`) | **NON-FUNCTIONAL** | No modal, toast, or state change observed on click. |
| Professional `Request Payout` & `Manage Account` | **FRONTEND SIMULATION** | Updates global `localStorage` transactions/bank details. |
| Professional `Verification` Upload | **PARTIALLY WORKING** | Local React state only; lost on page reload. |
| Professional `Support` Submit Ticket | **FRONTEND SIMULATION** | Hardcoded `#CC-SUP-8492`, resets after 4s. |
| Landing Footer Links (`Privacy Policy`, `Terms of Service`, `Bar & ICAI Compliance`) | **NON-FUNCTIONAL** | Plain `<span>` elements with no link/modal. |

---

## J. Form and Validation Audit

- **Auth Form (`/auth`):** Email regex, 8-char password, confirm password match, and Corporate 10-digit Indian mobile validation work. Gap: empty `confirmPassword` shows no inline error when `password` is also empty.
- **Corporate Onboarding & Profile:** 15 required fields + optional format validation work; `registrationNumber` missing from `tab3Fields` causes wrong tab jump on TAN error.
- **Professional Onboarding (`/onboarding/profile`):** Tabbed validation works for all 7 roles; OTP modal accepts any 4-character string (`otpInput.trim().length === 4`).
- **Professional Edit Profile (`/professional/profile`):** Uses simplified validation (`length !== 10` phone check breaks non-Indian numbers) and does not block saving on full `validateDynamicProfile` errors.
- **PlanCheckoutModal:** Card inputs rely only on HTML `required` without card-number or expiry-date format validation.
- **Professional Bank Details (`/professional/billing`):** Checks non-empty fields only; no IFSC regex validation.

---

## K. UI/UX Consistency Findings

- **Hardcoded Persona Strings:** Corporate `Header.tsx:66-71` falls back to `"Sarah Chen"` / `"Acme Corp Legal"` and `subscriptions/page.tsx:56-61` falls back to `"Waydart Private Limited"` / `"Kiruthika R"`; `PlanCheckoutModal.tsx:47` pre-fills `"Kiruthika R"`.
- **Literal `undefined` in Dashboard Activity:** `/professional/dashboard` renders `TechCorp Global India • undefined` and `Nexora Innovations • undefined`.
- **Grammar & Truncation:** `/corporate/reports` renders `"1 Experts"`; Corporate `Header.tsx:294-323` truncates company name to 7–10 characters.

---

## L. Responsive Testing Results

Tested in Google Chrome at **3 viewports** (`1440×900` desktop, `768×1024` tablet, `375×812` mobile) across **4 routes** (`/`, `/auth`, `/corporate/dashboard`, `/professional/dashboard`):
- **Public `/` & `/auth`:** Responsive layout and mobile drawer (`Open menu` / `Close menu`) work cleanly at `1440×900`, `768×1024`, and `375×812`.
- **Corporate & Professional Dashboards (`1440×900` → `375×812` resize):** Because `corporate/layout.tsx` and `professional/layout.tsx` set `isSidebarOpen` only on mount without a `resize` listener, resizing from desktop to `375×812` leaves `isSidebarOpen === true`, keeping the `z-50` sidebar over the header and labeling the toggle `"Close Menu"` while blocking interaction. Cold-load mobile verification (`375×812` from initial load) is pending.
- **Viewports Not Tested:** `1920×1080`, `1366×768`, `1280×800`, `1024×768`, `430×932`, `390×844`, and `360×800` were **NOT TESTED**.
- **Limitation:** Programmatic `scrollWidth > innerWidth` pixel checks could not run because `evaluate_script` is blocked by environment rules.

---

## M. Accessibility Results

- **Form Labels & `autocomplete`:** `/auth`, Corporate `Header`, `search`, `shortlisted`, `jobs`, `PostJobModal`, `PostProjectModal`, `JobApplicantsModal`, and most Professional forms have `<input>`/`<select>` elements without `htmlFor`/`id` bindings, `aria-label`, or `autocomplete`.
- **Custom OTP Modals (`onboarding/profile/page.tsx:647-692`, `professional/profile/page.tsx:587-631`):** Do not use `<Modal>`, missing `role="dialog"`, `aria-modal="true"`, focus trap, and Escape key handling.
- **Clickable `<div>`s:** `projects/page.tsx`, `shortlisted/page.tsx`, `SearchableRoleSelect.tsx`, `SearchableSelect.tsx`, `MultiSelectChips.tsx`, `ResumeUploader.tsx` use clickable `<div>` elements without `role="button"`, `tabIndex`, or keyboard handlers.
- **Icon-only Buttons:** Professional notification bell, password visibility toggles, bookmark/chip `X` buttons, and edit/delete icon buttons lack `aria-label`.

---

## N. Browser Compatibility

| Browser | Status | Notes |
|---|---|---|
| Google Chrome | **TESTED** | All public, auth, onboarding, Corporate, and Professional flows tested. |
| Microsoft Edge | **NOT TESTED** | Not invoked in this audit. |
| Mozilla Firefox | **NOT TESTED** | Not invoked in this audit. |

---

## O. Frontend State and Data Consistency

- **User-Scoped Keys:** `counselcore_user_profile:<email>`, `counselcore_terms_*:<email>`, `counselcore_corporate_profile_v1:<email>`, `counselcore_corporate_terms_v1:<email>`.
- **Global (Unscoped) Keys Causing Cross-User Bleed:**
  - Professional: `counselcore_applications`, `counselcore_saved_jobs`, `counselcore_saved_projects`, `counselcore_active_engagements`, `counselcore_transactions`, `counselcore_bank_details`, `counselcore_users`, `counselcore_session`.
  - Corporate: `counselcore_corp_professionals_v1`, `counselcore_corp_projects_v1`, `counselcore_corp_jobs_v1`, `counselcore_corp_plan_v1`, `counselcore_corp_sub_state_v1`, `counselcore_corp_invoices_v1`.
- **Profile Header Desync:** `src/components/professional/Header.tsx:50` reads unscoped `counselcore_user_profile` instead of `getUserProfile()`.
- **Backend Terms Reset:** `saveProfileToDb` (`src/lib/db.ts:85-88`) resets `termsAccepted: false` on every `POST /api/profile`.

---

## P. Error Handling and Performance

- **TypeScript (`npx tsc --noEmit`):** Passed with `0` errors.
- **Lint (`npm run lint`):** Failed (`next lint` -> `Invalid project directory provided, no such directory: ...\lint` in Next.js 16.4.6).
- **Runtime Console:** `0` uncaught exceptions, `0` hydration errors.
- **Next.js Warnings:**
  - `hero-corridor-full.png` uses `quality="100"` without `images.qualities` config.
  - `/select-role` images missing `sizes` prop / `loading="eager"`.
  - `<html>` `scroll-behavior: smooth` without `data-scroll-behavior="smooth"`.

---

## Q. Frontend Security Observations

1. **Confirmed Frontend Risk — Plaintext Passwords in `localStorage` (`SEC-001`):** `registerUser` (`src/lib/mockStore.ts`) and `setSession` (`src/app/auth/page.tsx`) store plaintext `password` in `counselcore_users` and `counselcore_session`.
2. **Confirmed Frontend Risk — Corporate Logout Leaves Session Active (`AUTH-001`):** `clearSession()` is never called by Corporate Sidebar/Header logout.
3. **Confirmed Frontend Risk — Unauthenticated Client-Supplied `email` in API Routes (`SEC-002`):** `/api/profile`, `/api/terms/status`, and `/api/terms/accept` trust client-supplied `email` with no session token verification, and `/api/terms/accept` exposes `error.stack` on 500 errors.
4. **Confirmed Frontend Risk — CSV Formula Injection (`SEC-003`):** `src/app/corporate/shortlisted/page.tsx:96-107` exports unescaped CSV fields.
5. **Potential Backend Risk Requiring Backend Review:** Client-side role checks, client-side subscription/credit enforcement, and simulated payments/payouts must all be moved server-side before production.

---

## R. Defect Register

| ID | Severity | Portal | Route | Component / Control | Summary & Evidence | User Impact | Suggested Correction | Approval Req. | Status |
|---|---|---|---|---|---|---|---|---|---|
| **AUTH-001** | **Critical** | Corporate | `/corporate/*` | `Sidebar.tsx:67-71`, `Header.tsx:350-357` | Logout/Sign Out redirects to `/` without calling `clearSession()`; revisiting `/corporate/dashboard` still grants full access. | Shared-device unauthorized access after logout. | Call `clearSession()` in both handlers before redirecting. | Yes | Confirmed (Independently Source-Verified) |
| **DATA-001** | **Critical** | Both | `/professional/*`, `/corporate/*` | `mockStore.ts:21-33`, `corporateData.ts:761-766` | Operational, application, engagement, billing, and bank `localStorage` keys are global, leaking User A's data to User B on the same browser. | Privacy/data bleed between accounts (verified in Scenario E). | Scope all per-user keys by `session.user.email` and reset/clear active state on logout. | Yes | Confirmed (Independently Source-Verified) |
| **CORP-001** | **High** | Corporate | `/corporate/jobs`, `/corporate/projects` | `corporateData.ts` (`INITIAL_JOBS`, `INITIAL_PROJECTS`, `canPostJobOrProject`) | Fresh Basic plan user (limit 1) is immediately blocked (`6/1` used by seeded mock items) and redirected to `/corporate/subscriptions`. | New Corporate users cannot test posting without upgrading. | Separate user-created postings from seeded demo items or adjust Basic quota/demo seeding. | Yes | Confirmed |
| **PROF-001** | **High** | Professional | `/professional/jobs`, `/professional/projects` | `jobs/page.tsx:52-66`, `projects/page.tsx:272-279`, `mock.ts` | Filter options (`"On-site"`, `"GST & Indirect Taxes"`, `"Statutory Audit"`) do not match data (`"Onsite"`, `"GST & Tax"`, `"Audit & Assurance"`). | Valid filters return `0` results. | Align filter option values with `MOCK_JOBS`/`MOCK_PROJECTS` values. | Yes | Confirmed |
| **FLOW-001** | **High** | Cross-Portal | `/corporate/*` <-> `/professional/*` | `corporateData.ts` vs `mockStore.ts` | Corporate and Professional portals use disconnected stores; jobs/projects/applications/proposals do not flow across portals. | Cross-portal E2E Scenarios A, B, C cannot complete. | Share a unified frontend store or document as backend-dependent. | Yes | Confirmed |
| **RESP-001** | **High** | Both | `/corporate/*`, `/professional/*` | `Sidebar.tsx`, `Header.tsx`, `layout.tsx` | On desktop-to-mobile resize (`1440×900` → `375×812`), `isSidebarOpen` lacks a `resize` listener and stays `true`, covering the header toggle (`"Close Menu"`) and blocking clicks. Cold-load mobile verification pending. | Mobile users resizing from desktop cannot open/close portal drawer. | Add `resize` listener to sync `isSidebarOpen` and fix mobile overlay z-index/pointer-events. | Yes | Observed on Resize (Cold-Load Mobile Pending) |
| **AUTH-002** | **High** | Both | `/corporate/layout.tsx`, `/professional/layout.tsx`, `/onboarding/layout.tsx` | Layout auth guards | Layouts check `getSession()` but never check `session.user.role` or onboarding completion. | Corporate users can open Professional routes and vice versa; users can skip profile onboarding via `/onboarding/terms`. | Enforce `session.user.role` and onboarding completion checks in layouts. | Yes | Confirmed (Independently Source-Verified) |
| **SEC-001** | **High** | Auth | `/auth` | `mockStore.ts:132-146`, `auth/page.tsx:168-214` | Plaintext passwords stored in `counselcore_users` and `counselcore_session` in `localStorage`. | Credential exposure via XSS or browser inspection. | Strip `password` from `session` and hash/avoid storing raw passwords client-side. | Yes | Confirmed (Independently Source-Verified) |
| **SEC-002** | **High** | API | `/api/profile`, `/api/terms/*` | `route.ts` files, `db.ts:85-88` | API routes trust client-supplied `email` with no auth check; `saveProfileToDb` resets `termsAccepted: false`; `terms/accept` returns `stack` on 500. | Anyone can read/overwrite another email's profile/terms; profile save wipes server terms flag. | Add session verification, preserve existing terms fields on profile save, and omit `stack` in responses. | Yes | Confirmed (Independently Source-Verified) |
| **CORP-002** | **Medium** | Corporate | `/corporate/search`, `/corporate/shortlisted` | `search/page.tsx:136-138, 395-406`, `shortlisted/page.tsx:179-183` | `"CA"` matches all 16 profiles; CMA missing from Profession filter; pagination buttons disabled; `Schedule Expert Interview` closes modal without scheduling/updating status. | Broken search/filtering for short terms and CMA; misleading interview action. | Fix short-token matching, add CMA option, implement pagination or remove dead buttons, and wire interview scheduling state. | Yes | Confirmed |
| **PROF-002** | **Medium** | Professional | `/professional/dashboard`, `/professional/projects`, `/professional/verification` | `dashboard/page.tsx`, `projects/page.tsx:189-191`, `verification/page.tsx` | Dashboard Recent Activity shows `undefined`; Header bell is a no-op; `Request Milestone Approval` is a no-op; Verification shows hardcoded Surya docs and loses uploads on refresh. | Confusing UI state and non-functional controls. | Fix activity field mapping, wire/remove bell and milestone approval, and persist verification docs per user. | Yes | Confirmed |
| **BTN-001** | **Medium** | Corporate | `/corporate/shortlisted`, `/corporate/jobs`, `/corporate/projects` | `shortlisted/page.tsx:330`, `JobApplicantsModal.tsx:49`, `projects/page.tsx:401` | Shortlist Trash removes without confirmation; Job `Decline` resets on modal close; Project Quick Actions are toast-only placeholders. | Accidental removals and non-persistent declines. | Add confirmation dialog, persist applicant decisions, and label/implement Quick Actions. | Yes | Confirmed |
| **FORM-001** | **Medium** | Both | `/corporate/onboarding`, `/onboarding/profile`, `/professional/profile`, `/auth` | `onboarding/page.tsx:155`, `validation.ts`, `PlanCheckoutModal.tsx` | `registrationNumber` missing from `tab3Fields`; OTP accepts any 4 chars; Edit Profile enforces `length === 10` phone; checkout card lacks format validation; empty `confirmPassword` shows no error when `password` is empty. | Incorrect tab jump on TAN error and weak/inconsistent validation. | Align `tab3Fields`, OTP check, phone validation, and card/confirmPassword validation. | Yes | Confirmed |
| **A11Y-001** | **Medium** | Both | All routes | `auth/page.tsx`, `Header.tsx`, `Modal`s, `SearchableSelect.tsx`, etc. | Missing `<label htmlFor>` / `aria-label` / `autocomplete`, custom OTP modals lacking `role="dialog"` / Escape / focus trap, clickable `<div>`s without keyboard support. | Degraded screen-reader and keyboard-only usability. | Associate labels, add `aria-label`s, reuse `<Modal>`, and use semantic `<button>`s. | Yes | Confirmed |
| **UI-001** | **Low** | Both | `/`, `/corporate/*`, `/professional/*` | `page.tsx:800`, `Header.tsx`, `reports/page.tsx` | Landing footer links are plain `<span>`; hardcoded `"Sarah Chen"` / `"Kiruthika R"` fallbacks; `"1 Experts"` grammar; aggressive 7-char company truncation. | Minor polish and brand-consistency issues. | Convert footer links or remove dead styling, use active user defaults, fix pluralization. | Yes | Confirmed |
| **PERF-001** | **Low** | Public / Config | `/`, `/select-role`, `package.json` | `next lint`, `next/image`, `layout.tsx` | `npm run lint` (`next lint`) fails under Next 16; `hero-corridor-full.png` `quality="100"` warning; `/select-role` `sizes`/LCP warnings; `scroll-behavior: smooth` warning. | Broken lint script and console warnings. | Update `lint` script to `eslint`, configure `images.qualities` / `sizes`, add `data-scroll-behavior="smooth"`. | Yes | Confirmed |
| **SEC-003** | **Low** | Corporate | `/corporate/shortlisted` | `shortlisted/page.tsx:96-107` | CSV export does not escape embedded quotes or neutralize formula prefixes (`=`, `+`, `-`, `@`). | Potential CSV formula injection when opened in Excel. | Sanitize and escape CSV cells before Blob creation. | Yes | Confirmed |

---

## S. Recommended Correction Backlog

- **Must fix before frontend sign-off:** `AUTH-001` (Corporate logout `clearSession()`), `DATA-001` (scope all `localStorage` collections by user email), `AUTH-002` (portal role & onboarding guards), `CORP-001` (Basic plan 6/1 seeded quota block), `PROF-001` (job/project filter mismatches), `RESP-001` (mobile sidebar toggle at `375×812`).
- **Should fix:** `CORP-002` (2-char `"CA"` search, CMA filter, disabled pagination, `Schedule Expert Interview`), `PROF-002` (`undefined` Recent Activity, dead bell & milestone approval, verification state), `BTN-001` (shortlist delete confirm, persistent applicant decline), `FORM-001` (`tab3Fields`, OTP/checkout/phone validation), `SEC-001` (stop storing plaintext passwords in `localStorage`).
- **UI/UX improvements:** `A11Y-001` (labels, `aria-label`s, `<Modal>` for OTP, keyboardable controls), `UI-001` (footer links, hardcoded `"Sarah Chen"`/`"Kiruthika R"` fallbacks, `"1 Experts"`).
- **Optional polish:** `PERF-001` (`next lint` script, `next/image` warnings, `data-scroll-behavior="smooth"`), `SEC-003` (CSV formula escaping), remove unused `src/lib/plansConfig.ts`.
- **Requires product-owner decision:** Whether `Basic` plan should exclude seeded demo items from quota, and whether `Schedule Expert Interview` / `Bulk Upload` / `Request Milestone Approval` should be full frontend modals or hidden until backend support.
- **Requires future backend implementation:** `FLOW-001` (real cross-portal persistence), `SEC-002` (server-side session auth, real payment gateway, real document verification, real email/OTP).

---

## T. Testing Coverage Summary

| Metric | Count | Notes |
|---|---|---|
| **Routes Discovered** | 31 | 27 UI routes (25 static/redirect routes including server redirects `/corporate` and `/professional`, 1 dynamic `[id]` route, 1 `not-found` fallback) + 4 API routes |
| **UI Routes Tested (Live Browser)** | 27 | All 25 static/redirect UI routes + `/professional/jobs/[id]` (`JOB-101`, `JOB-105`) + `/nonexistent-route-404` |
| **API Routes Tested (Live)** | 3 | `/api/profile`, `/api/terms/status`, `/api/terms/accept` |
| **API Routes Source-Inspected Only** | 1 | `/api/profile/validate` (not directly invoked by UI) |
| **Forms Discovered** | 14 | Auth Login, Auth Sign Up, Corp Onboarding/Profile, Corp Terms, Post Job, Post Project, Plan Checkout, Pro Onboarding/Profile, Pro Terms, Job Apply, Project Proposal, Bank Details, Support Ticket, Verification Upload |
| **Forms Tested (Live Browser)** | 14 | 13 submitted end-to-end; 1 (`Verification Upload`) tested up to local file-input requirement (real binary upload not submitted) |
| **Interactive Control Groups Audited** | 45+ | Sidebars, Headers, Modals, Filters, Tabs, Destructive buttons, Quick Actions |
| **Responsive Viewports Tested** | 3 | `1440×900`, `768×1024`, `375×812` across 4 routes (`/`, `/auth`, `/corporate/dashboard`, `/professional/dashboard`); remaining 7 requested viewports (`1920×1080`, `1366×768`, `1280×800`, `1024×768`, `430×932`, `390×844`, `360×800`) **NOT TESTED** |
| **Cross-Portal Scenarios Tested** | 5 | Scenarios A, B, C, D, E |
| **Automated Checks Executed** | 2 | `npx tsc --noEmit` (PASS), `npm run lint` (FAIL — Next 16 CLI arg issue) |
| **Browsers Not Tested** | 2 | Microsoft Edge, Mozilla Firefox |

---

## U. Final QA Verdict

- **QA Verdict:** **3. FRONTEND QA PASSED WITH MAJOR ISSUES**  
  *Rationale:* The application builds cleanly (`tsc --noEmit` passes with 0 errors), renders all 27 UI routes without runtime crashes or hydration errors, and implements rich multi-step onboarding, validation, and portal UIs. However, critical session-clearing (`AUTH-001`) and cross-user `localStorage` isolation (`DATA-001`) defects, along with high-severity quota, filter, mobile resize sidebar, and role-guard bugs, prevent an unconditional pass.
- **Frontend Completion Assessment:** **MOSTLY COMPLETE** (UI screens and simulated workflows are largely built, with isolated cross-portal stores and several placeholder/no-op controls pending backend integration and defect fixes).
