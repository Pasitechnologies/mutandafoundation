# Mutanda Foundation Website – Project Context and Rules

## 1. Purpose

This repository contains the public website for **Mutanda Foundation – Uganda**.

Repository:

- Owner: `Pasitechnologies`
- Name: `mutandafoundation`
- Description: `Empowering youths`
- Default branch: `main`

This context file defines mandatory implementation conventions for contributors and coding agents. `spec.md` contains the project requirements. In a conflict, stop and ask the maintainer rather than guessing or silently changing scope.

## 2. MVP Principle

Build the smallest useful, secure, maintainable product that solves the requested problem.

This is an **MVP**, not a complex product. Prefer a compact public website and a small, protected Supabase-backed admin area over a custom CMS, dashboard, page builder, or extensive management platform.

### MVP includes

- Public website pages
- Supabase authentication for invited staff
- Basic admin CRUD for approved content
- Image uploads, including homepage hero/background images
- Leadership and governance management
- Projects and activities management
- News and updates management
- Reports and publications management
- Contact form and basic enquiry handling

### MVP excludes

- Public user accounts or public registration
- Public commenting or social feeds
- Newsletter campaigns
- Donations or payment processing
- Event booking systems
- Membership systems
- Complex approval and editorial workflows
- Page builders or drag-and-drop editors
- Custom analytics platforms
- General-purpose custom CMS features
- Standalone application backend servers

Do not add these features unless a change request is separately approved.

## 3. Confirmed Technology

### Frontend

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Server Components by default
- Client Components only for browser interaction
- Next.js image optimisation
- Static rendering or caching wherever practical
- Mobile-first responsive layouts

### Backend

- Next.js Route Handlers for server operations
- Vercel serverless hosting
- Supabase Auth for staff authentication
- Supabase Postgres for application data
- Supabase Storage for images and documents
- A transactional email provider only for the contact form or another explicitly approved form

Do not create a separate Express, Fastify, Django, or other always-on backend for the MVP.

### Database

Supabase Postgres is the default database and storage provider.

Use it only for features that need persistent or editable data. Static information may remain in repository-managed content if an admin workflow is not required.

## 4. Hosting and Environments

- GitHub stores source code and migrations.
- Vercel deploys pull requests as previews and `main` as production.
- Local development secrets use `.env.local`.
- Vercel environment variables store deployment secrets.
- Never commit `.env.local` or real credentials.
- `.env.example` may contain names and placeholders only.
- Supabase development and production environments should be separate where practical.

## 5. Roles and Authorisation

### Public visitor

- Views published content
- Downloads published reports and publications
- Submits the contact form
- Cannot access admin routes or unpublished content

### Editor

- Signs in through Supabase Auth
- Creates and edits approved content types
- Uploads media
- Publishes or unpublishes content
- Cannot manage staff roles or system settings

### Admin

- Can perform all editor actions
- Manages site settings and admin/editor access
- Cannot create public user accounts

Staff accounts must be invited or provisioned; public sign-up must be disabled.

UI hiding is not authorization. All admin reads and mutations must be protected in Route Handlers or server-side code and in Supabase Row Level Security policies.

## 6. Public Information Architecture

Initial public routes:

- `/` — Home
- `/about` — About, leadership, and governance
- `/projects` — Projects and activities
- `/news` — News and updates
- `/resources` — Reports and publications
- `/contact` — Contact

Optional routes may be added only through an approved requirements change.

## 7. Public Pages

### Home

- Public navigation and footer
- Hero with approved heading and configurable background image
- Short mission overview
- Selected published projects or activities
- Recent published news
- Optional published report
- Clear, verified calls to action

The homepage hero must support simple admin editing:

- Heading
- Supporting text
- Optional CTA text and URL
- Selected background media asset
- Alt/accessibility text
- Optional focal position
- Preview in the admin before saving

### About

- Approved history and establishment context
- Vision
- Mission
- Values
- Published leadership/governance records
- Approved biography and portrait data

Do not fabricate biographies, qualifications, or appointments.

### Projects and Activities

- Published projects or activities only
- Title
- Summary
- Optional description
- Optional image
- Optional location and dates
- Project or activity status only if it is based on approved data

Use one `projects` content model for both projects and activities. Do not create separate complex modules unless the maintainer approves one.

### News and Updates

- Published posts, newest first
- Detail route
- Title, slug, summary, body, cover image, publication date
- Basic publish/unpublish/archive controls

### Reports and Publications

- Published reports only
- Title
- Description
- Category
- Publication date
- Optional cover image
- Downloadable document
- Accessible link text and file information

### Contact

- Approved contact details
- Working contact form
- Clear success and failure feedback
- Privacy acknowledgement if required

## 8. Admin MVP Requirements

The protected admin area must be small and practical.

### Admin routes

- `/admin` — overview and section links
- `/admin/media` — image/document uploads
- `/admin/leadership` — leadership and governance records
- `/admin/projects` — projects and activities
- `/admin/news` — news and updates
- `/admin/resources` — reports and publications
- `/admin/settings` — simple homepage hero settings

### Shared admin behaviour

Every content section should have:

- A list/table view
- Add/create action
- Edit action
- Publish/unpublish control
- Archive/remove action where appropriate
- Confirmation before destructive actions
- Clear save, loading, validation, and error states

Use simple server-generated or React forms. Do not build a page builder or visual website editor.

## 9. Image and Media Management

### Requirements

- Staff can upload images and documents.
- Staff can replace referenced assets.
- Staff can remove assets that are no longer in use.
- Staff can assign alt text to images.
- Homepage hero background is selected from uploaded media.
- Media metadata and storage paths remain in Supabase.
- Binaries remain in Supabase Storage.

### Constraints

- Server-side validate MIME type and file size.
- Do not trust browser-only MIME type checks.
- Use unique object names.
- Do not overwrite unrelated objects.
- Refuse private documents in public buckets.
- Confirm before deleting an asset.
- Prevent deletion of assets referenced by published content, or clearly report conflicts.
- Images require meaningful alt text when informative; decorative images may use empty alt text.
- Use Next.js image optimisation for supported public image formats.
- Reject unsupported file types and oversize files.

Recommended initial limits, subject to approval:

- Images: 10 MB
- PDF documents: 20 MB
- Allowed images: JPEG, PNG, WebP
- Allowed documents: PDF

## 10. Mandatory MVP Database Schema

Use Supabase Postgres. Add migrations to `supabase/migrations/`.

All application tables should use:

- UUID primary keys where appropriate
- `created_at` and `updated_at` timestamps
- Explicit status or publication fields
- Row Level Security
- Server-side and database-level role checks

### 10.1 `profiles`

```sql
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin', 'editor')),
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

### 10.2 `media_assets`

```sql
create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  bucket text not null,
  kind text not null check (kind in ('image', 'document')),
  original_filename text not null,
  content_type text not null,
  size_bytes bigint not null,
  alt_text text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);
```

### 10.3 `site_settings`

```sql
create table public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_by uuid references public.profiles(id),
  updated_at timestamptz not null default now()
);
```

The initial key is `homepage_hero`. The JSON value must be validated server-side and may contain:

- `heading`
- `body`
- `ctaLabel`
- `ctaUrl`
- `mediaAssetId`
- `altText`
- `focalPosition`

Do not use this table as a generic page-builder or arbitrary code store.

### 10.4 `leadership`

```sql
create table public.leadership (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null,
  biography text,
  image_asset_id uuid references public.media_assets(id) on delete set null,
  display_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

### 10.5 `projects`

```sql
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('project', 'activity')),
  title text not null,
  slug text not null unique,
  summary text not null,
  body text,
  location text,
  start_date date,
  end_date date,
  image_asset_id uuid references public.media_assets(id) on delete set null,
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

### 10.6 `news_posts`

```sql
create table public.news_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text not null,
  body text not null,
  cover_asset_id uuid references public.media_assets(id) on delete set null,
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

### 10.7 `resources`

```sql
create table public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  category text,
  publication_date date,
  cover_asset_id uuid references public.media_assets(id) on delete set null,
  document_asset_id uuid not null references public.media_assets(id),
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

### 10.8 Contact inquiries

For the MVP, send enquiries through the server route and optionally store an approved, privacy-compliant copy in Supabase.

If stored, use `contact_inquiries` with public access denied and a defined retention/deletion process:

- `id`
- `name`
- `email`
- `phone`
- `subject`
- `message`
- `privacy_acknowledged`
- `status`
- `created_at`
- `updated_at`

## 11. Supabase Storage and RLS

- Enable RLS on every application table.
- Public users may read only published public content.
- Public users may not read unpublished content, staff profiles, or private submissions.
- Admin/editor users may create and update content and media metadata.
- Only admins may manage staff roles or protected site settings.
- Public media reads require published public references or public website assets.
- Public buckets contain public display/download assets only.
- Storage policies must require authenticated staff roles for writes and deletes.
- Never provide a service-role key to browser code.
- Server route handlers or Server Actions must verify session and profile role before privileged work.

## 12. Contact Form

Fields:

- Name
- Email
- Phone, optional
- Subject
- Message
- Privacy acknowledgement if the approved policy requires it

Server requirements:

- Zod or equivalent server-side validation
- Length limits
- Email format validation
- Honeypot field
- Rate limiting
- Clear loading/success/error states
- No local-storage or analytics values containing the message
- Do not log complete form payloads
- CSRF protection where cookies are used

## 13. Security

- HTTPS by default
- Server-only secrets
- Security headers for CSP, frame control, MIME sniffing, referrer, permissions, and HSTS
- Sanitise or escape user/submitted content
- Parameterised database operations
- Server-side upload validation
- Supabase Auth with public registration disabled
- Public mutation endpoints protected by rate limiting
- No private API routes exposed through client Supabase calls
- No custom payment handling
- Dependency and secret review before releases

## 14. Accessibility

Target WCAG 2.2 Level AA.

- Skip link
- Semantic HTML and landmarks
- One clear h1 per page
- Logical heading hierarchy
- Visible keyboard focus
- Keyboard-accessible navigation and admin forms
- Labels and descriptions for fields
- Accessible validation and status messages
- Informative image alt text
- Readable contrast over background photographs
- Contrast overlay for hero image text
- Reduced-motion support
- Minimum 24×24 px targets; 44×44 px preferred for primary mobile controls
- Mobile and desktop keyboard testing
- Automated axe checks where practical

## 15. SEO and Metadata

- Unique title and description per public page
- Canonical URLs
- Open Graph metadata
- Twitter card metadata where supported
- Sitemap and robots directives
- Image alt text
- Structured data only for verified facts
- Keep admin routes out of the sitemap and add `noindex`

## 16. Performance

- Prefer static generation or caching for public content
- Revalidate or invalidate public content after admin publish/edit operations
- Limit client-side JavaScript
- Use responsive images
- Lazy-load content below the fold
- Limit font families and weights
- Optimise hero and card images
- Avoid excessive third-party scripts
- Test Core Web Vitals on mobile

## 17. Analytics and Privacy

Analytics are disabled until approved.

If approved:

- Use privacy-conscious analytics
- Minimise event data
- Exclude form values and personal data
- Show consent controls if required
- Publish privacy and cookie information if applicable
- Confirm data retention requirements

## 18. Environment Variables

Example names:

```text
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
RESEND_API_KEY=
```

Rules:

- `NEXT_PUBLIC_*` values must be safe for browsers
- Service-role, email, and provider keys stay server-only
- Never include real values in `.env.example`

## 19. Repository Structure

```text
.
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── about/page.tsx
│   ├── projects/page.tsx
│   ├── news/page.tsx
│   ├── resources/page.tsx
│   ├── contact/page.tsx
│   └── admin/
│       ├── page.tsx
│       ├── media/page.tsx
│       ├── leadership/page.tsx
│       ├── projects/page.tsx
│       ├── news/page.tsx
│       ├── resources/page.tsx
│       └── settings/page.tsx
├── components/
│   ├── layout/
│   ├── sections/
│   ├── ui/
│   └── forms/
├── content/
├── lib/
│   ├── supabase/
│   ├── auth/
│   ├── validation/
│   ├── email/
│   └── utils/
├── public/
│   └── images/brand/
├── supabase/
│   └── migrations/
├── tests/
│   ├── unit/
│   ├── components/
│   └── e2e/
├── .env.example
├── .gitignore
├── spec.md
├── context.md
├── next.config.ts
├── package.json
└── tsconfig.json
```

Keep folders focused; do not split simple MVP features into microservices or many unnecessary abstraction layers.

## 20. Coding Conventions

- Strict TypeScript; no `any`
- PascalCase for React components
- camelCase for variables and functions
- kebab-case for routes and asset filenames
- `@/` imports for internal modules
- Tailwind for styling; no inline styles
- CSS modules only for isolated exceptions
- No direct DOM manipulation for normal UI behavior
- Keep components small, but avoid premature abstraction
- Route Handlers should delegate validation and provider logic to `lib/`
- Use descriptive database names and migration files

## 21. Testing and Quality Gates

Before merge:

- Production build succeeds
- TypeScript checking passes
- ESLint and Prettier pass
- Relevant unit/component tests pass
- Public navigation and critical forms pass Playwright tests
- Admin sign-in and CRUD smoke tests pass
- RLS and role checks pass
- Upload validation tests pass
- Axe or equivalent accessibility scan passes with no critical issues
- Mobile and desktop layouts are checked
- No secrets or private data are committed

Recommended tools:

- Vitest or Jest
- React Testing Library
- Playwright
- Axe integration
- ESLint
- Prettier

## 22. MVP Delivery Phases

1. Confirm approved copy and assets.
2. Set up Next.js, Tailwind, Vercel, and Supabase.
3. Implement the public shell and core pages.
4. Implement Supabase Auth and protected admin layout.
5. Implement media uploads and homepage hero settings.
6. Implement leadership/governance CRUD.
7. Implement projects/activities CRUD.
8. Implement news CRUD.
9. Implement reports/publications CRUD.
10. Implement contact form and email handling.
11. Add SEO metadata, sitemap, robots, and security headers.
12. Run MVP test and accessibility review.
13. Deploy preview, obtain approval, and deploy production.

## 23. Acceptance Criteria

- The public MVP is complete and usable on mobile and desktop.
- Staff can sign in securely and edit the requested content.
- Staff can upload and replace images, including the homepage hero background.
- Staff can manage leadership/governance, projects/activities, news, and reports/publications.
- Published content appears publicly; unpublished and archived content do not.
- Public users cannot access admin mutations or unpublished private data.
- Reports download only as published public documents.
- Upload type and size restrictions are enforced on the server.
- Navigation has no broken internal links.
- The official logo remains intact and legible.
- Final public copy contains no unsupported claims or placeholder contact details.
- Security headers and environment separation are configured.
- Preview and production builds succeed on Vercel.
- The MVP does not contain unapproved complex workflows or integrations.

## 24. Open Items Requiring Confirmation

- Extracted, approved PDF copy
- Official logo and final brand assets
- Final page names and route terminology
- Verified contact details and social links
- Leadership/governance records and approved images
- Projects and activities records
- News post and publication strategy
- Report/document file types and publication data
- Upload limits and public/private storage policy
- Invitation and account-provisioning process
- Contact form delivery provider
- Contact-inquiry retention requirement
- Approved privacy notice and consent text
- Production domain and DNS ownership
- Donation requirements, if any

No implementation, dependency installation, or repository write beyond this specification is authorised.
