# Mutanda Foundation Website Specification

## 1. Project Overview

Create a public website for **Mutanda Foundation – Uganda** that communicates the organisation’s mission, programmes, activities, leadership, governance, news, reports, and ways to get involved.

The repository contains:

- `MUTANDA_FOUNDATION_HOMEPAGE_AND_ABOUT_US_CONTENT.pdf`
- `MUTANDA_FOUNDATION_WEBSITE_DEVELOPER_BRIEF.pdf`
- `IMG-20261121-WA0000(1).jpg`

The supplied logo displays the tagline:

> Empowered Youth, Prosperous Communities, A Greater Uganda.

The repository description is **“Empowering youths.”** The PDF text was not reliably extractable during specification drafting, so approved copy and requirements must be checked against the source documents before launch. Do not invent organisational facts, contact details, biographies, statistics, or programme claims.

## 2. Product Goal and MVP Principle

Deliver a small, reliable public website with a simple private admin area that lets authorised staff maintain the site’s key content without developer help.

This is an **MVP**, not a full content-management or fundraising platform. Build only the public pages and basic create/edit/publish/archive workflows required below. Prefer simple forms and tables over advanced workflows.

### MVP includes

- Public information pages
- Homepage hero background image management
- Image management for site content
- Leadership and governance content management
- Projects and activities management
- News and updates management
- Reports and publications management
- A basic protected admin area
- Contact form

### Explicitly out of scope unless separately approved

- Public user accounts
- Complex approval workflows or multi-stage editorial review
- Granular permissions beyond the roles specified here
- Donations, payment processing, or financial accounting
- Event booking or volunteer case-management systems
- Newsletter campaigns
- Comments, social feeds, or user-generated content
- Advanced analytics or dashboards
- A general-purpose page builder
- A third-party CMS

## 3. Recommended Technology

### Frontend

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Server Components by default; Client Components only where interaction requires them
- Next.js Image component for raster images
- Responsive, accessible pages

### Backend

- Next.js Route Handlers for server-side form submissions and admin mutations where needed
- Vercel serverless deployment
- Supabase Auth for staff sign-in
- Supabase Postgres for editable content and metadata
- Supabase Storage for uploaded site images and downloadable reports/publications
- Server-side Supabase access for privileged operations
- A transactional email provider for contact form delivery, if email delivery is enabled

No separate Express or always-on backend server is needed for this MVP.

## 4. Hosting and Deployment

- GitHub is the source repository.
- Vercel hosts the Next.js application.
- Pull requests should receive Vercel preview deployments.
- The production branch deploys to the production domain.
- Configure server secrets in Vercel and local-only secrets in `.env.local`.
- Never commit `.env.local`, credentials, service keys, or production data.
- Use separate Supabase projects or clearly separated environments for development and production where practical.

## 5. Roles and Access

Keep access control simple:

### Public visitor

- Can view published public content and download published public documents.
- Can submit the contact form.
- Cannot access the admin area or unpublished content.

### Admin

- Can sign in to the protected admin area.
- Can create, edit, publish, unpublish, and archive site content.
- Can upload, replace, and remove managed images and documents.
- Can manage leadership/governance, projects/activities, news, and reports/publications.
- Can manage admin/editor access only if this can be done simply and securely; otherwise account provisioning is handled directly through Supabase Auth by the project owner.

### Editor

- Can sign in and manage the content types above.
- Cannot manage user accounts, roles, secrets, or system configuration.

Only invited staff accounts are allowed. There is no public registration. Protect admin pages and every mutation on the server; hiding admin UI is not authorization.

## 6. Information Architecture

### Public routes

- `/` — Home
- `/about` — About Us, leadership, and governance
- `/projects` — Projects and activities
- `/news` — News and updates
- `/resources` — Reports and publications
- `/contact` — Contact

`/get-involved` may be included if approved content and a clear MVP requirement are available. Keep navigation concise.

### Admin routes

- `/admin` — Overview with links to content sections
- `/admin/media` — Image/document library and upload
- `/admin/leadership` — Leadership and governance entries
- `/admin/projects` — Projects and activities
- `/admin/news` — News and updates
- `/admin/resources` — Reports and publications

Admin screens should be functional and plain: a list, add/edit form, publish status, and delete/archive action. Do not build a complex dashboard or page builder.

## 7. Public Page Requirements

### 7.1 Home

- Header and navigation
- Hero section with approved heading/tagline and call to action
- Hero background image(s) configurable by admin
- Short mission introduction
- Featured projects/activities
- Recent news/updates
- Optional featured report/publication
- Footer and contact links

The admin must be able to replace the hero background image and edit its alt/accessibility text, focal position if supported simply, and associated heading/button content if that content is made editable. Provide a sensible default image and readable text overlay/contrast.

### 7.2 About Us

- Approved foundation history, vision, mission, and values
- Leadership and governance content from published admin-managed records
- Images and role/title text for people where approved
- No fabricated identities, credentials, or biographies

### 7.3 Projects and Activities

- List published projects and activities
- Each item may include title, summary, full description, image, date/date range, location, and status
- Keep fields optional where information is not available
- Avoid implying measurable outcomes without approved evidence

### 7.4 News and Updates

- List published posts, newest first
- Post detail page with title, publication date, summary/body, optional cover image, and author/byline only if approved
- Basic publish/unpublish and archive capability

### 7.5 Reports and Publications

- List published resources with title, description, publication date/year, category, cover image (optional), and downloadable file
- Validate file type and size on upload
- Provide accessible link text and file details where possible
- Only make public documents available when published

### 7.6 Contact

- Approved email, phone, address, and social links
- Contact form with clear validation and success/error states
- Do not publish unverified contact details

## 8. Admin Content and Media Requirements

The admin area must support the following through straightforward create/edit forms:

1. **Site images:** upload, replace, choose/assign to content, add alt text, and remove when unused.
2. **Hero backgrounds:** select an uploaded image, replace it, edit alt/accessibility text and optional focal position, and preview the result.
3. **Leadership and governance:** create, edit, reorder, publish/unpublish, and archive entries. Fields may include name, role/title, biography, image, and display order.
4. **Projects and activities:** create, edit, publish/unpublish, and archive records with title, summary, description, dates, location, and images.
5. **News and updates:** create, edit, publish/unpublish, and archive posts with title, slug, summary, body, date, and optional cover image.
6. **Reports and publications:** create, edit, publish/unpublish, and archive records; upload or replace the associated document and optional cover image.

Media behaviour:

- Store uploads in Supabase Storage, not the application filesystem.
- Store metadata and storage paths in Supabase Postgres.
- Restrict upload types and file sizes.
- Use unique object names; do not overwrite unrelated files.
- Confirm before destructive removal.
- Prevent deletion of assets currently referenced by published content, or clearly report affected records.
- Validate file type and size on the server; do not rely only on browser-provided MIME types.
- Images must have alt text when informative; allow empty alt text only for decorative images.
- Provide an upload progress or clear pending state and an understandable error message.

## 9. MVP Data Model

Use Supabase Postgres. Keep the schema limited to the required content. All tables should have UUID primary keys and `created_at`/`updated_at` timestamps. Add `published_at` where publication timing matters. Use migrations for schema changes.

### 9.1 `profiles`

Links authenticated staff to a simple role.

- `id uuid primary key references auth.users(id)`
- `role text not null check (role in ('admin', 'editor'))`
- `display_name text`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

No public sign-up. Provision staff users by invitation. Public visitors do not have profiles.

### 9.2 `media_assets`

Tracks image and document uploads.

- `id uuid primary key default gen_random_uuid()`
- `storage_path text not null unique`
- `bucket text not null`
- `kind text not null check (kind in ('image', 'document'))`
- `original_filename text not null`
- `content_type text not null`
- `size_bytes bigint not null`
- `alt_text text`
- `created_by uuid references profiles(id)`
- `created_at timestamptz not null default now()`

Do not duplicate image binaries in the database.

### 9.3 `site_settings`

Stores small editable homepage settings, including hero presentation.

- `key text primary key`
- `value jsonb not null`
- `updated_by uuid references profiles(id)`
- `updated_at timestamptz not null default now()`

Use a known key such as `homepage_hero`. Its validated value can contain a heading, body, CTA label/URL, media asset ID, alt text, and optional focal-position values. Do not turn this table into a generic page builder.

### 9.4 `leadership`

- `id uuid primary key default gen_random_uuid()`
- `name text not null`
- `title text not null`
- `biography text`
- `image_asset_id uuid references media_assets(id) on delete set null`
- `display_order integer not null default 0`
- `is_published boolean not null default false`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### 9.5 `projects`

Represents a project or activity; use a `type` field rather than separate complex modules.

- `id uuid primary key default gen_random_uuid()`
- `type text not null check (type in ('project', 'activity'))`
- `title text not null`
- `slug text not null unique`
- `summary text not null`
- `body text`
- `location text`
- `start_date date`
- `end_date date`
- `image_asset_id uuid references media_assets(id) on delete set null`
- `is_published boolean not null default false`
- `published_at timestamptz`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### 9.6 `news_posts`

- `id uuid primary key default gen_random_uuid()`
- `title text not null`
- `slug text not null unique`
- `summary text not null`
- `body text not null`
- `cover_asset_id uuid references media_assets(id) on delete set null`
- `published_at timestamptz`
- `is_published boolean not null default false`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### 9.7 `resources`

Reports and publications use one simple content type.

- `id uuid primary key default gen_random_uuid()`
- `title text not null`
- `slug text not null unique`
- `description text`
- `category text`
- `publication_date date`
- `cover_asset_id uuid references media_assets(id) on delete set null`
- `document_asset_id uuid not null references media_assets(id)`
- `is_published boolean not null default false`
- `published_at timestamptz`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### 9.8 Contact inquiries

Contact inquiries may be delivered by email only for the MVP. Persist them in Supabase only if the maintainer approves retention and access requirements. If stored, use a private `contact_inquiries` table with no public read access and an approved deletion/retention policy.

## 10. Supabase Security and Access

- Enable Row Level Security on every application table.
- Public users can select only published public content and public media metadata needed to render it.
- Public users cannot read staff profiles, unpublished content, contact submissions, or private documents.
- Only authenticated users with an `admin` or `editor` profile may mutate content and media.
- Only admins may manage staff roles or system-level settings.
- Enforce role checks in server-side code and database policies; UI visibility is not security.
- Keep `SUPABASE_SERVICE_ROLE_KEY` on the server only.
- Use public buckets only for assets intended for public display/download. Keep private assets private.
- Do not expose private storage paths or service credentials.

## 11. Forms

### Contact form fields

- Name
- Email
- Phone (optional)
- Subject
- Message
- Privacy acknowledgement if required by the approved privacy policy

### Requirements

- Server-side validation, format checks, and length limits
- Honeypot and rate limiting
- Clear success and failure states
- No client-side storage of personal data
- Do not log full submissions
- Protect cookie-authenticated mutations against CSRF where applicable

## 12. Security

- Use HTTPS.
- Keep secrets in server-side environment variables.
- Configure security headers.
- Validate and sanitise all user input.
- Rate-limit public write endpoints and admin login/upload paths as appropriate.
- Validate upload type, size, and content server-side.
- Use Supabase Auth; disable public account registration.
- Enforce permissions on every admin read/write path.
- Do not expose database credentials, private keys, unpublished content, or private submissions.
- Use hosted donation checkout only if donations are separately approved; never handle card data.

## 13. Accessibility and Responsive Behaviour

Target WCAG 2.2 Level AA.

- Semantic HTML and logical heading hierarchy
- Keyboard-operable navigation, admin forms, and dialogs
- Visible focus indicators and skip link
- Labels and accessible validation messages for all form fields
- Appropriate image alt text
- Readable text over hero background images; include a contrast overlay where needed
- Respect reduced-motion preferences
- Do not use colour as the only signal
- Design from 320 px viewport width through wide desktop
- No horizontal page scrolling
- Admin screens must also be usable on tablet/mobile for essential editing tasks

## 14. Performance and SEO

- Descriptive titles and meta descriptions for public pages
- Open Graph metadata and canonical URLs
- Sitemap and `robots.txt`
- Structured data only for verified facts
- Optimised, responsive images and lazy loading below the fold
- Prefer static rendering/caching for public content; revalidate content after admin publication or edits
- Keep admin routes non-indexable and protected
- Avoid unnecessary client JavaScript and third-party scripts
- Keep Core Web Vitals in mind, including hero image loading and layout stability

## 15. Environment Variables

Configure local secrets in `.env.local` and deployment values in Vercel. Commit only blank example names in `.env.example`.

Possible variables:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server only)
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`
- `RESEND_API_KEY` (if email is selected)

Never expose secret values with a `NEXT_PUBLIC_` prefix.

## 16. Testing and Quality

- Production build and TypeScript checks
- Lint and formatting checks
- Unit/component tests for validation, access controls, and content forms
- End-to-end tests for public navigation, contact submission, staff sign-in, upload, and publishing
- RLS tests for public versus staff access
- Accessibility checks and keyboard testing
- Mobile and desktop responsive checks
- Verify unsupported file types and oversize uploads are rejected

Keep testing proportionate to the MVP; do not create elaborate test infrastructure beyond these critical paths.

## 17. Suggested MVP Delivery Phases

1. Confirm final copy, contact information, and approved imagery.
2. Set up Next.js, Tailwind, Vercel, and Supabase environments.
3. Build the public site shell and core pages.
4. Add Supabase Auth and a simple protected admin area.
5. Add media upload and editable hero settings.
6. Add basic CRUD/publish controls for leadership, projects, news, and resources.
7. Add contact form handling.
8. Test roles, RLS, uploads, accessibility, and responsive behaviour.
9. Deploy preview, obtain approval, then deploy production.

## 18. Acceptance Criteria

- Public pages work on mobile and desktop and meet the agreed accessibility baseline.
- An invited admin/editor can sign in; public users cannot access admin pages or unpublished content.
- An authorised staff member can upload and replace site images, including the homepage hero background.
- An authorised staff member can create, edit, publish/unpublish, and archive leadership/governance entries, projects/activities, news posts, and reports/publications.
- Published content appears on the public site; unpublished content remains private.
- Public resources can be downloaded only when published.
- Upload type and size restrictions are enforced server-side.
- The official logo remains intact and legible.
- No unverified claims or placeholder contact information are published.
- No secrets or private records are exposed to the client.
- Vercel preview and production deployments build successfully.
- The MVP does not include unapproved complex features or workflows.

## 19. Open Items Before Launch

- Extract and confirm the exact approved copy in both PDFs.
- Confirm final brand colours and approved image assets.
- Confirm official contact details and social links.
- Confirm leadership/governance names, titles, biographies, and images.
- Confirm project/activity data and publication files.
- Select image/document upload size and allowed file-type limits.
- Confirm who provisions admin/editor accounts.
- Confirm contact form email provider and whether inquiries should be stored.
- Confirm privacy notice, consent wording, and retention requirements.
- Confirm production domain and account ownership.

No online payments, CMS, public user accounts, newsletter, or advanced content workflow is part of this MVP unless explicitly approved.
