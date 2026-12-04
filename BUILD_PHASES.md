# Mutanda Foundation Website — Build Phases

## Planning basis

This roadmap follows the current MVP direction in `spec.md` and `context.md`: a compact Next.js website with a protected Supabase-backed admin area, hosted on Vercel. It is not a plan for a general-purpose CMS or a complex publishing platform.

The repository currently contains project documents and brand imagery rather than an established application codebase. Treat phases as ordered milestones; complete and review each phase before expanding scope. No fixed duration is assumed.

## Phase 0 — Confirm requirements and content

**Goal:** Resolve decisions that would otherwise lead to rework or invented content.

**Work:**
- Extract and confirm approved copy from the homepage/about content PDF and developer brief.
- Confirm page labels and route terminology, including `/projects` versus `/programmes`.
- Confirm official contact details, social links, logo and approved site images.
- Gather approved leadership/governance profiles, project/activity descriptions, news items, reports, and publications.
- Confirm who provisions admin/editor accounts, contact-form email handling, retention/privacy wording, upload limits, production domain, and Vercel/Supabase account ownership.
- Decide whether governance should be represented as leadership profile categories for the MVP or needs a separate content type.

**Exit criteria:** A concise content checklist and unresolved-decision list are approved. No fabricated facts or placeholder contact data are treated as final.

## Phase 1 — Application and deployment foundation

**Goal:** Establish a working, reviewable Next.js application and safe deployment workflow.

**Work:**
- Set up Next.js App Router, React, strict TypeScript, Tailwind CSS, linting, formatting, and the agreed test tools.
- Create the base app layout, global styles, route skeletons, and shared project conventions.
- Add `.gitignore` and `.env.example`; confirm `.env.local` is excluded from Git.
- Connect the GitHub repository to Vercel with preview deployments for pull requests and production deployment from `main`.
- Configure a minimal smoke-test/build check.

**Exit criteria:** A clean production build deploys to Vercel; a pull request produces a preview; no real credentials are committed.

## Phase 2 — Public site shell and visual foundation

**Goal:** Make the public site navigable and establish reusable, accessible visual patterns.

**Work:**
- Implement the responsive header, mobile navigation, footer, page container, buttons, and basic typography/colour tokens.
- Use the supplied official logo without stretching or altering it.
- Apply the navy/gold-led palette with adequate contrast.
- Add semantic landmarks, skip link, visible focus states, and reduced-motion support.
- Build the confirmed public route skeletons: Home, About, Projects, News, Resources, and Contact.

**Exit criteria:** Shared shell works by keyboard and at mobile/desktop widths; all confirmed routes render without broken navigation.

## Phase 3 — Supabase foundation and access control

**Goal:** Create the minimal secure data foundation for staff-managed content.

**Work:**
- Configure Supabase development and production environments as appropriate.
- Add versioned migrations for the MVP tables: profiles, media assets, site settings, leadership, projects, news posts, and resources.
- Configure Supabase Auth for invited staff only; disable public registration.
- Define the agreed simple `admin` and `editor` permissions. Keep permission differences minimal and explicit.
- Enable and test Row Level Security: public access is limited to published content; staff mutations require an authenticated authorised role; private records remain private.
- Add server-side Supabase clients and session/role checks.

**Exit criteria:** Migrations apply cleanly; public users cannot read unpublished/admin data or perform mutations; authorised staff can authenticate; service-role secrets stay server-side.

## Phase 4 — Public pages and published-content reads

**Goal:** Deliver the public information architecture using approved content.

**Work:**
- Implement Home, About, Projects, News, Resources, and Contact pages using reusable components.
- Render only published records from Supabase for managed sections.
- Add project and news detail routes only if required by approved content; avoid extra routes otherwise.
- Add accessible empty states where a section has no published records.
- Add metadata and appropriate image alternatives.

**Exit criteria:** Public pages display approved content, unpublished data is never exposed, and pages remain usable at the supported viewport widths.

## Phase 5 — Staff sign-in and simple admin shell

**Goal:** Give invited staff a secure, straightforward content-management entry point.

**Work:**
- Add sign-in and sign-out using Supabase Auth.
- Protect `/admin` and all nested routes server-side.
- Create a plain admin layout with links to Media, Hero settings, Leadership, Projects, News, and Resources.
- Display clear loading, empty, validation, and error states.
- Do not build analytics, complex dashboards, multi-stage approvals, or a page builder.

**Exit criteria:** Unauthenticated and unauthorized users cannot access protected data or actions; authorised staff can navigate the admin area and sign out.

## Phase 6 — Media library and homepage hero editing

**Goal:** Allow staff to maintain images and the homepage hero without code changes.

**Work:**
- Add Supabase Storage buckets and policies for public display images and approved public documents.
- Implement a small media list/upload form with type and size validation on the server.
- Store file metadata, storage path, and alt text in Postgres.
- Allow authorised staff to select or replace the homepage hero background, edit approved heading/supporting text and CTA, set alt text, and optionally set a simple focal position.
- Provide an authenticated preview before saving; ensure readable hero text over imagery.
- Prevent deletion of assets currently referenced by published content, or report the references and require replacement first.

**Exit criteria:** An authorised staff member can upload and replace the hero image; the public homepage reflects the saved selection; invalid/oversize uploads are rejected; decorative and informative image alternatives are handled correctly.

## Phase 7 — Admin content management

**Goal:** Enable basic create, edit, publish/unpublish, and archive operations for required content.

Implement simple list-and-form workflows, in this order:

1. Leadership and governance
2. Projects and activities
3. News and updates
4. Reports and publications

**Work:**
- Reuse shared form and status patterns without building a general-purpose CMS framework.
- Validate required fields and unique slugs on the server.
- Allow draft/published/archived states only; do not add scheduled publishing or editorial review unless separately approved.
- Support image selection for relevant entries and document upload for resources.
- Revalidate public pages after successful changes.
- Record basic `created_by`/`updated_by` attribution where practical and required by the current schema.

**Exit criteria:** An authorised staff member can create/edit/publish/unpublish/archive each required type; published content appears publicly; drafts and archived content stay unavailable to the public; uploaded public resources download successfully.

## Phase 8 — Contact form

**Goal:** Provide a reliable and privacy-conscious public enquiry path.

**Work:**
- Build the contact form with visible labels and accessible validation messages.
- Add server-side validation, field limits, honeypot, rate limiting, and success/failure states.
- Send through the approved transactional email provider.
- Store submissions in Supabase only if retention, access, and deletion rules have been approved; otherwise use email delivery without persistence.
- Avoid logging personal submission content.

**Exit criteria:** Valid enquiries are delivered; invalid or abusive requests are rejected; provider failures produce a safe, understandable response; personal data is not exposed or logged unnecessarily.

## Phase 9 — Quality, security, and launch readiness

**Goal:** Verify the MVP end-to-end before production release.

**Work:**
- Run production build, TypeScript, lint, formatting, and proportionate unit/component tests.
- Run end-to-end smoke tests for public navigation, contact submission, staff sign-in, role checks, image upload/replace, hero editing, and each content publishing workflow.
- Verify Supabase RLS and Storage policies for anonymous, editor, and admin access.
- Run accessibility checks and manual keyboard testing, including hero contrast and admin forms.
- Verify responsive layouts, broken links, metadata, canonical URLs, sitemap, robots, and `noindex` for admin routes.
- Configure security headers and verify environment variables in Vercel.
- Review final public content and assets with the foundation.

**Exit criteria:** Critical checks pass; no high-impact accessibility/security issues remain; preview deployment is approved; production content is verified.

## Phase 10 — Production release and handover

**Goal:** Publish the approved MVP and enable staff to maintain it.

**Work:**
- Deploy the approved commit from `main` to production.
- Verify domain, HTTPS, key routes, forms, images, downloads, and admin access in production.
- Confirm staff account provisioning and provide a short admin guide covering sign-in, image/hero updates, content publishing, and safe document uploads.
- Record environment ownership, backup/migration approach, and support contact.
- Capture follow-up requests separately; do not fold unapproved features into the MVP.

**Exit criteria:** Production smoke check is complete; authorised staff can update all required content; handover notes are available.

## MVP scope guardrails

- Ship only the functionality in the current `spec.md` and `context.md`.
- Do not add a CMS vendor, payment system, newsletter, public accounts, scheduled publishing, complex roles, elaborate audit UI, or custom analytics without explicit approval.
- Prefer one content model for projects and activities, one for news posts, and one for reports/publications.
- Keep admin screens to lists, forms, status controls, and media selection.
- If a requirement is unclear, record the decision needed and ask the maintainer before expanding scope.

## Cross-phase acceptance checklist

- Next.js App Router, TypeScript, and Tailwind are used consistently.
- No inline styles, committed secrets, or direct-to-`main` changes.
- Public content is approved and accessible; unpublished content remains private.
- Admin authorization is enforced server-side and through Supabase policies.
- Images and documents are stored in Supabase Storage with validated metadata.
- Vercel preview and production deployments build successfully.
- Testing is proportionate to the MVP and covers critical user journeys.
