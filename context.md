# Mutanda Foundation Website – Project Context

## 1. Purpose

This repository contains the public website for **Mutanda Foundation – Uganda**.

Repository:

- Owner: `Pasitechnologies`
- Repository: `mutandafoundation`
- Description: `Empowering youths`
- Default branch: `main`

The website must communicate the foundation's mission, programmes, community impact, and ways to get involved while remaining accurate, accessible, fast, and easy to maintain.

The source-of-truth requirements are:

1. `spec.md`
2. `MUTANDA_FOUNDATION_HOMEPAGE_AND_ABOUT_US_CONTENT.pdf`
3. `MUTANDA_FOUNDATION_WEBSITE_DEVELOPER_BRIEF.pdf`
4. The approved brand assets in the repository

This file defines mandatory implementation conventions. In a conflict, stop and ask the project maintainer rather than inventing information or silently changing architecture.

## 2. Confirmed Technology Stack

### Frontend

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Server Components by default
- Client Components only for browser interactivity
- Next.js built-in image optimisation
- Mobile-first responsive implementation
- Semantic, accessible HTML

Do not substitute another frontend framework or styling system without maintainer approval.

### Backend

- No standalone server application
- Next.js Route Handlers for server-side operations
- Vercel serverless hosting
- Supabase Postgres for persistent data
- Server-side Supabase and provider clients only
- Transactional email provider for form delivery
- Hosted or approved third-party payment provider if donations are approved

## 3. Deployment and Environments

- Source control: GitHub
- Hosting: Vercel
- Pull requests generate preview deployments
- The `main` branch is the production branch
- Never commit credentials
- Local development secrets belong in `.env.local`
- Deployment secrets belong in Vercel environment variables
- Separate development, preview, and production environment configuration when feasible

## 4. Mandatory Repository Rules

### Do

- Work in a feature branch based on `main`
- Open a reviewable pull request
- Use small, focused commits
- Add or update tests with behaviour changes
- Run all quality checks before requesting a merge
- Include mobile and desktop screenshots for visual changes
- Use approved, verified project copy
- Update documentation after architecture or environment changes
- Follow accessibility and security requirements

### Do Not

- Commit or push directly to `main`
- Merge failing or untested pull requests
- Use inline styles
- Manipulate application DOM directly with `document`, `innerHTML`, or equivalent APIs
- Use `any` in TypeScript
- Hardcode secrets or private credentials
- Store personal form submissions in browser local storage
- Expose database service-role credentials to the browser
- Implement custom card-data collection or payment processing
- Invent programme descriptions, statistics, contacts, history, or leadership information
- Add a CMS without explicit approval
- Add a separate backend framework or server unless requirements change
- Introduce an unsupported dependency for trivial functionality
- Use unofficial, stretched, recoloured, or reconstructed logo artwork
- Add unapproved analytics, trackers, cookies, or third-party scripts
- Disable lint, type checking, tests, or accessibility checks to force a merge
- Commit generated builds, credentials, personal data exports, or debug output

## 5. Brand Rules

The supplied identity uses navy, gold, Uganda-inspired red, yellow, green, black, and white visual language.

- Primary colours: navy and gold
- White and neutral tones must preserve accessible contrast
- Use gold primarily for accents and emphasis
- Do not use gold text on white or low-contrast backgrounds
- Do not rely on colour alone to communicate state or meaning
- Use the official supplied logo artwork only
- Preserve the emblem and tagline proportions
- Do not redesign or recreate the logo with text or CSS
- Do not stretch or add visual effects to the official asset
- Confirm final brand values against any approved design guide before implementation

The known displayed tagline is:

> Empowered Youth, Prosperous Communities, A Greater Uganda.

## 6. Information Architecture

The initial website should use this navigation structure unless the maintainer approves changes:

- `/` — Home
- `/about` — About Us
- `/programmes` — Programs
- `/get-involved` — Get Involved
- `/contact` — Contact

Optional routes may be added only after approval:

- `/impact`
- `/news`
- `/gallery`
- `/donate`
- `/downloads`

Use hyphenated URL segments and keep slugs stable.

## 7. Page Responsibilities

### Home

- Header and primary navigation
- Hero and approved foundation tagline
- Mission and introduction
- Verified programme focus areas
- Credibility or impact content only with approved evidence
- Clear call to action
- Footer

### About

- Foundation history and establishment context
- Vision
- Mission
- Core values
- Programme summary
- Leadership/team content only when approved assets and biographies exist

### Programs

Present approved programmes consistently. Focus-area terminology visible in the supplied logo may include:

- Education
- Health
- Youth Empowerment
- Economic Development
- Community Development
- Environmental Conservation

These names are design indicators, not a licence to invent additional programme details.

### Get Involved

May include:

- Volunteer opportunities
- Partnerships
- Approved donation instructions
- Application or enquiry process

### Contact

Must use verified details:

- Email
- Phone number
- Physical or mailing address
- Real social links
- Working contact form
- Optional approved map embed

Do not publish personal mobile numbers or addresses unless explicitly approved.

## 8. Content Management

Repository-managed content is the confirmed content strategy.

- Use MDX or typed TypeScript content modules.
- Do not add a CMS such as Sanity or Contentful.
- Keep public copy in `content/` or a clearly named equivalent folder.
- Store approved images in `public/images/`.
- Use descriptive filenames.
- Treat PDF files as source/reference documents unless publishing is explicitly requested.
- Add an exported or reviewed copy whenever substantive public copy is changed.
- Pull requests must identify any public-facing copy changes.

## 9. Folder Structure

```text
.
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── about/
│   │   └── page.tsx
│   ├── programmes/
│   │   └── page.tsx
│   ├── get-involved/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   └── api/
│       └── contact/
│           └── route.ts
├── components/
│   ├── layout/
│   ├── sections/
│   ├── ui/
│   └── forms/
├── content/
│   ├── site.ts
│   ├── about.ts
│   └── programmes.ts
├── lib/
│   ├── supabase/
│   ├── email/
│   ├── validation/
│   ├── constants/
│   └── utils/
├── public/
│   ├── images/
│   │   └── brand/
│   └── favicon/
├── supabase/
│   └── migrations/
├── tests/
│   ├── unit/
│   ├── components/
│   └── e2e/
├── .env.example
├── .env.local.example
├── .gitignore
├── next.config.ts
├── package.json
├── spec.md
├── context.md
└── tsconfig.json
```

Folder conventions:

- `app/` contains routes and route metadata.
- `components/layout/` contains navigation, footer, and page-shell components.
- `components/sections/` contains reusable page sections.
- `components/ui/` contains small reusable components.
- `components/forms/` contains form components.
- `content/` contains repository-managed public content.
- `lib/` contains validation, providers, utilities, and infrastructure code.
- `public/` contains static assets only.
- `tests/` mirrors tested application areas.

## 10. Coding Conventions

- TypeScript `strict` mode is enabled.
- The `any` type is prohibited.
- Use PascalCase for React components.
- Use camelCase for variables, functions, and object properties.
- Use kebab-case for routes and static-file names.
- Use `UPPER_SNAKE_CASE` for environment variables.
- Use `@/` import aliases.
- Server components remain server components unless interactivity requires `'use client'`.
- Route handlers must stay thin and delegate reusable logic to `lib/`.
- No inline style objects or inline `style` attributes.
- Use Tailwind classes or CSS modules for genuine exceptions.
- Keep components focused and independently reusable.
- Avoid direct DOM manipulation for normal application behavior.
- Prefer native HTML elements and browser APIs.

## 11. Styling Rules

- Tailwind CSS is mandatory for primary styling.
- Tailwind class names should be readable and organised consistently.
- Use project theme tokens for brand values.
- Do not duplicate one-off utility combinations; extract repeated patterns into components.
- Mobile-first breakpoints are required.
- Respect `prefers-reduced-motion`.
- Hide only non-essential visual elements for mobile layouts.
- Do not use animations that interfere with reading or navigation.
- Maintain visible keyboard focus styles.
- Define global resets and typography in `globals.css` without bypassing Tailwind theming.

## 12. State Management

Do not install a global state library until a demonstrated need exists.

- Local component state: React state
- Form state: React state or an approved form library
- URL state: Next.js search parameters
- Server data: Server Components or Route Handlers
- Persistent data: Supabase
- Never store secrets or private submissions in browser state

## 13. Database

Supabase Postgres is the confirmed persistent database provider.

### Schema conventions

- Use `snake_case` for table and column names.
- Use UUID primary keys where appropriate.
- Store creation and update timestamps with `timestamptz`.
- Define constraints and enum/check values in migrations.
- Enable and test Row Level Security on every table.
- Never expose the Supabase service-role key in client code.
- Keep schemas managed by versioned Supabase migrations.
- Do not use Supabase direct-browser writes for private submissions.

### Contact inquiries

Table: `contact_inquiries`

```sql
create table public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  privacy_acknowledged boolean not null default false,
  status text not null default 'new'
    check (status in ('new', 'reviewed', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Rules:

- Public users cannot read, update, or delete records.
- Public access must not permit direct inserts.
- Only the server-side service role or authorised staff workflow may read or update records.
- All submissions pass through a server Route Handler.
- Personal data must be retained only according to an approved retention policy.

### Newsletter subscriptions

Create this table only after newsletter functionality is approved:

```sql
create table public.newsletter_subscriptions (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  consent boolean not null default false,
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'unsubscribed')),
  confirmation_token_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Never expose the token or subscription status to unauthorised users.

### Approved editable programs

Repository data is preferred until a CMS or admin interface is approved. If persisted in Supabase:

```sql
create table public.programs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  content text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Rules:

- Public read access should expose published rows only.
- Writing requires authorised staff or server credentials.
- Images and downloads must use approved storage policies.

## 14. API and Route Handler Rules

- Public mutation routes use `POST` under `/api/`.
- Validate all input on the server.
- Return consistent JSON structures.
- Use appropriate HTTP status codes.
- Never expose stack traces, SQL, credentials, or private records.
- Apply rate limits to public write routes.
- Use honeypot fields and provider-level spam controls where appropriate.
- Retry external email operations only with idempotency protection.
- Minimise request payloads and personal-data fields.

Success shape:

```json
{
  "ok": true,
  "message": "Your enquiry was submitted successfully."
}
```

Error shape:

```json
{
  "ok": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please check the highlighted fields."
  }
}
```

## 15. Contact Form

Required fields:

- `name`
- `email`
- `subject`
- `message`
- `privacyAcknowledged`

Optional:

- `phone`

Rules:

- Visible labels
- Server and client validation
- Length limits
- Email-format validation
- Honeypot spam field
- Throttling/rate limiting
- Privacy acknowledgement only if required and approved
- Double-submit prevention
- Clear loading, success, and error states
- No complete personal-data payload in logs
- No unauthenticated browser database writes

## 16. Environment Variables

Maintain `.env.example` with names only.

Confirmed categories:

```text
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
RESEND_API_KEY=
```

Add provider variables only when the feature is implemented.

Rules:

- `NEXT_PUBLIC_*` variables are public and cannot contain secrets.
- Service-role and email credentials belong in server-only environment variables.
- Never place secrets in repository files or client bundles.
- Define preview and production values separately in Vercel.

## 17. Security

- All traffic uses HTTPS.
- Configure security headers in `next.config.ts` or Vercel configuration.
- Use a restrictive Content Security Policy.
- Sanitise or escape all submitted text before provider or database use.
- Use parameterised database operations; never build SQL from user text.
- Add rate limiting to public mutation endpoints.
- Enable Supabase RLS before exposing tables.
- Restrict repository, Vercel, Supabase, email, and domain administration.
- Use an OTP/MFA account where supported.
- Rotate exposed credentials immediately.
- Run dependency vulnerability checks.
- Do not include personal data in public analytics or error logs.

## 18. Accessibility

Target WCAG 2.2 Level AA.

- Skip-to-main-content link
- Semantic heading and landmark structure
- One clear h1 per page
- Logical h2/h3 hierarchy
- Visible keyboard focus
- Keyboard-accessible navigation and controls
- Form labels and descriptions
- Inline, understandable validation errors
- Live announcements for form state changes
- Informative alt text
- Decorative images with empty alt attributes
- No content conveyed only by colour
- Reduced-motion support
- No keyboard traps
- Minimum 24×24 px targets; preferred 44×44 px for primary mobile controls
- Automated and manual keyboard testing

## 19. SEO and Social Metadata

Every public page must have:

- Unique title
- Unique meta description
- Canonical URL
- Open Graph metadata
- Twitter card metadata where appropriate
- One primary h1
- Semantic content structure
- Image alt text

Also implement:

- `sitemap.xml`
- `robots.txt`
- Open Graph image
- Verified organisation schema only when approved information is available
- Canonical domain configured in Vercel

Do not publish fabricated reviews, awards, statistics, founding claims, or affiliations.

## 20. Analytics and Privacy

Analytics are disabled until explicitly approved.

If approved:

- Prefer privacy-conscious analytics
- Add consent or disclosure if applicable
- Document cookies and trackers
- Exclude personal form values from event payloads
- Publish a privacy policy
- Define a cookie policy if cookies are used

## 21. Performance

- Prefer static rendering and caching.
- Serve responsive, optimised images.
- Use `next/image` for raster assets.
- Convert approved photographs to WebP or AVIF when appropriate.
- Avoid client JavaScript for static sections.
- Limit font families and font weights.
- Preload only critical assets.
- Avoid third-party scripts.
- Prevent cumulative layout shift.
- Test on constrained network and mobile devices.

## 22. Testing

Required:

- Production build
- TypeScript check
- ESLint
- Prettier check
- Unit tests
- Component tests
- Playwright critical-flow tests
- Axe accessibility checks
- Mobile and desktop responsive checks

Recommended stack:

- Vitest or Jest
- React Testing Library
- Playwright
- `@axe-core/playwright` or equivalent
- ESLint
- Prettier

Minimum critical tests:

- Navigation and menu operation
- Home/about/program routes
- Contact form validation
- Contact form success and provider-failure states
- Rate-limited API behaviour
- Mobile viewport rendering
- Keyboard and focus behaviour

## 23. Git and Review Workflow

1. Create a branch from `main`.
2. Implement one feature or focused change.
3. Run checks locally.
4. Open a pull request.
5. Review copy, visual changes, accessibility, and security.
6. Confirm Vercel preview deployment.
7. Merge only after approval and passing checks.
8. Vercel deploys the production branch.

Pull requests must include:

- Summary
- Testing performed
- Screenshots for UI changes
- Links to verified requirements or relevant files
- Confirmed environment requirements
- Any migration or data changes

## 24. Initial Implementation Scope

Only implement:

1. Repository and Next.js setup
2. Shared navigation and footer
3. Home page
4. About page
5. Programs page
6. Get Involved page
7. Contact page and server route
8. SEO metadata, sitemap, and robots configuration
9. Supabase only when a storage-backed feature is confirmed
10. Vercel configuration and production deployment setup

Do not implement:

- CMS
- Admin dashboard
- Public content editing
- Online donations or payments
- News platform
- Newsletter
- Accounts or authentication
- Standalone backend
- Third-party analytics

## 25. Definition of Done

A task is done only when:

- Requirements are addressed without unsupported additions
- Production build and static checks pass
- Code is formatted and free of lint/type errors
- Relevant tests pass
- Accessibility checks pass
- Responsive checks pass
- Public copy is approved
- Official logo and brand assets are preserved
- No secrets or private submissions are exposed
- A Vercel preview is available for review
- Production deployment is approved by the maintainer

## 26. Open Questions

Before implementation starts, confirm:

- Exact extracted copy from both PDFs
- Correct route terminology: `programs` versus `programmes`
- Official contact details
- Legal entity name and address
- Approved team and leadership copy
- Approved impact statistics
- Whether online donations are required
- Donation provider and compliance requirements
- Domain ownership and DNS access
- Final privacy-policy and data-retention requirements
- Any further approved integrations
