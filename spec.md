# Mutanda Foundation Website Specification

## 1. Project Overview

Create a public website for **Mutanda Foundation – Uganda** that communicates the organisation’s mission, programs, and community impact, and provides clear ways to get involved.

The repository contains:

- `MUTANDA_FOUNDATION_HOMEPAGE_AND_ABOUT_US_CONTENT.pdf`
- `MUTANDA_FOUNDATION_WEBSITE_DEVELOPER_BRIEF.pdf`
- `IMG-20261121-WA0000(1).jpg`

The logo supplied with the project shows the tagline:

> Empowered Youth, Prosperous Communities, A Greater Uganda.

The project description is **“Empowering youths.”**

This specification is an implementation baseline. PDF text could not be extracted reliably, so final approved copy and requirements must be reconciled against both PDFs before implementation.

## 2. Goals

1. Present the foundation professionally and build trust.
2. Clearly explain the foundation’s mission, work, and impact.
3. Make programs, contact options, and calls to action easy to find.
4. Provide a fast, accessible, mobile-first experience.
5. Support low-bandwidth users through optimised assets and minimal JavaScript.
6. Enable simple maintenance through source-controlled content and Vercel preview deployments.

## 3. Recommended Technology

### Frontend

- Next.js using the App Router
- React
- TypeScript
- Tailwind CSS
- Next.js built-in image optimisation
- Static or server-rendered pages where appropriate

### Backend

- No standalone application server
- Next.js Route Handlers under `app/api/` for server-side functionality
- Vercel serverless functions for contact, volunteer, and similar forms
- Supabase Postgres only if persistent storage or an admin workflow becomes a requirement
- A transactional email provider for form delivery, such as Resend
- Hosted donation provider if online donations are confirmed as required

Do not store card data or implement custom payment processing.

## 4. Hosting and Deployment

- Source code and approved content live in GitHub.
- Vercel is connected to the repository.
- Pull requests generate Vercel preview deployments.
- The selected GitHub production branch deploys to the production domain.
- Sensitive values are stored in Vercel environment variables.
- GitHub Actions may be introduced later for testing, linting, and quality checks; they are not required for the initial deployment.

## 5. Proposed Information Architecture

Confirm final navigation and labels against the developer brief.

1. Home
2. About Us
3. Programs
4. Get Involved
5. Contact

Optional later sections:

- Impact
- News and Events
- Gallery
- Downloads
- Donate

## 6. Core Pages

### 6.1 Home

Required content modules:

- Header/navigation
- Hero section using the foundation identity and official tagline
- Brief mission overview
- Program or focus-area summary
- Impact or credibility section, only if verified data is available
- Call to action for involvement or contact
- Footer

Avoid unsupported statistics or claims. Numbers must be documented and approved.

### 6.2 About Us

Include:

- Foundation history and establishment context
- Vision
- Mission
- Core values
- Leadership or team section only if approved profiles and images are available
- Focus areas

### 6.3 Programs

Create a consistent program detail structure. Visible focus areas implied by the logo are:

- Education
- Health
- Youth Empowerment
- Economic Development
- Community Development
- Environmental Conservation

Do not invent programs or beneficiaries. Final names and descriptions must come from approved project documents.

### 6.4 Get Involved

Possible actions:

- Volunteer information
- Partnership enquiries
- Donation information if approved
- Contact or application process

### 6.5 Contact

Provide:

- Email address
- Phone number
- Office or mailing address
- Working contact form
- Social media links
- Optional embedded map only if it improves the page and is explicitly approved

## 7. Visual Direction

- Base palette: dark navy blue, gold, white
- Supporting colours: black, yellow, red, green, and pale neutral tones derived from the Ugandan identity and supplied logo
- Gold should be used for emphasis rather than as large text/background areas
- Red or yellow must have sufficient contrast and must not carry text alone
- Text, icons, and key graphics must maintain accessible contrast
- Use official logo artwork; do not rebuild or stretch it as a substitute
- Preserve the emblem and tagline proportions
- Avoid fake 3D effects in the implementation unless the official asset itself contains them
- Use responsive, clean layouts with strong hierarchy

## 8. Accessibility

The website must meet the principles of WCAG 2.2 Level AA.

Required behaviour:

- Semantic HTML
- Logical heading hierarchy
- Keyboard-operable navigation and forms
- Visible focus indicators
- Skip link to main content
- Text alternatives for informative images
- No content that relies on colour alone
- Visible form labels and helpful validation messages
- Respect for reduced-motion preferences
- Minimum target size of 24 × 24 CSS pixels, with 44 × 44 pixels preferred for primary mobile controls
- `aria-*` attributes only when native HTML is insufficient
- Form feedback announced through a live region or native page navigation

## 9. Responsive Behaviour

Design for:

- 320 px minimum viewport width
- Mobile
- Tablet
- Laptop
- Desktop
- Wide desktop

Navigation must become a clear mobile menu. No horizontal page scrolling is allowed. Images and cards must reflow naturally.

## 10. Content Management

For version 1:

- Approved static content may live in Markdown/MDX or typed TypeScript configuration.
- Content changes should occur through pull requests and preview deployments.
- Images should live in `public/images` with descriptive filenames and optimised variants.
- A CMS is not required unless authorised editors must publish independently of developers.

## 11. Forms

### Contact form

Fields:

- Name
- Email
- Phone, optional
- Subject
- Message
- Privacy acknowledgement

Backend requirements:

- Server-side validation
- Email format validation
- Length limits
- Honeypot spam field
- Rate limiting
- CSRF protection if cookies are introduced
- Clear success and failure states
- No client-side storage of submitted personal information

## 12. Security

- Use HTTPS by default
- Keep API secrets only in server-side environment variables
- Configure security headers in `next.config` or hosting configuration
- Sanitize all submitted content before email or storage use
- Rate-limit public write endpoints
- Pin dependencies and scan them in CI if CI is enabled
- Do not expose database credentials or private keys
- Set restrictive permissions for staff and repository collaborators

## 13. Performance and SEO

- Set descriptive page titles and meta descriptions
- Provide Open Graph and Twitter image metadata
- Generate a sitemap
- Generate `robots.txt`
- Provide structured data only when facts are verified
- Use semantic metadata, canonical URLs, and proper alt text
- Use next/image with appropriately sized assets
- Keep Core Web Vitals in mind
- Prefer static generation or caching over unnecessary server rendering
- Avoid third-party scripts unless they provide clear value

## 14. Analytics and Privacy

Analytics must not be enabled by default without approval.

If analytics are approved:

- Prefer privacy-conscious analytics
- Display an appropriate consent mechanism if required
- Document cookies or trackers
- Provide a privacy policy and, if relevant, a cookie policy

## 15. Environment Variables

Example server-only variables:

- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`
- `RESEND_API_KEY`
- `VOLUNTEER_FORM_TO_EMAIL`, if a separate form is used
- `SUPABASE_URL`, if persistence is required
- `SUPABASE_SERVICE_ROLE_KEY`, if used server-side
- `DONATION_PROVIDER_SECRET`, if approved

Never expose secret environment variables through `NEXT_PUBLIC_*`.

## 16. Testing

Automated checks should include:

- Unit tests for utilities and validation
- Component tests for navigation and forms
- End-to-end tests for primary journeys
- Mobile viewport tests
- Accessibility scans
- Production build checks
- Form success and error scenarios

Recommended tools:

- Vitest or Jest
- React Testing Library
- Playwright
- Axe testing integration
- ESLint and Prettier

## 17. Initial Delivery

Create the following as implementation phases:

1. Repository setup and design foundation
2. Header, footer, and navigation
3. Home page
4. About page
5. Programs page
6. Get involved and contact pages
7. Form API and email integration
8. SEO and metadata
9. Accessibility and responsive testing
10. Production deployment

## 18. Acceptance Criteria

- Production build succeeds with no blocking lint or type errors.
- All navigation works and has no broken internal links.
- Pages are usable at 320 px and standard desktop widths.
- All supplied final content is represented without unsupported additions.
- Images use appropriate file formats and dimensions.
- Official logo artwork remains intact and legible.
- Forms validate inputs and handle success/failure correctly.
- Public pages have titles, descriptions, Open Graph metadata, and canonical URLs.
- Submission secrets remain server-side.
- A Vercel preview deployment and a production deployment are available.

## 19. Open Items

The following items require confirmation before implementation:

- Exact approved copy from both PDF documents
- Final list of pages and program names
- Official brand and colour specifications
- Real contact information
- Team and leadership content
- Verified impact statistics
- Donation and payment requirements
- Hosting/domain owner
- Choice of contact email provider
- Whether a CMS or database is required
- Whether analytics and cookie consent are required

No implementation, dependency installation, or repository write beyond this specification is authorised.