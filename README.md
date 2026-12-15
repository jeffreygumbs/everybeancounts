# Every Bean Counts website

A production Next.js marketing website for Every Bean Counts, with editable content managed in Sanity CMS.

## Local development

```bash
npm install
npm run dev
```

The website runs at `http://localhost:3000`.

## Sanity CMS

The Sanity project is configured for:

- Project ID: `bjbvdt9u`
- Dataset: `production`
- Studio source: `studio/`

Useful Studio commands:

```bash
cd studio
npm install
npm run dev          # local Studio
npm run deploy       # hosted Studio deployment
npm run schema:deploy
```

The hosted Studio is intended to be available at `https://everybeancounts.sanity.studio` after deployment.

## Environment variables

Copy `.env.example` to `.env.local` and fill in the server-only values:

```bash
cp .env.example .env.local
```

Required variables:

- `NEXT_PUBLIC_SANITY_PROJECT_ID` — public Sanity project ID
- `NEXT_PUBLIC_SANITY_DATASET` — public dataset name
- `SANITY_API_READ_TOKEN` — server-only Sanity viewer token used for draft previews
- `SANITY_PREVIEW_SECRET` — long random secret for enabling Next.js Draft Mode
- `SANITY_REVALIDATE_SECRET` — long random secret used by the revalidation webhook

Never expose `SANITY_API_READ_TOKEN`, `SANITY_PREVIEW_SECRET`, or `SANITY_REVALIDATE_SECRET` through `NEXT_PUBLIC_` variables. `.env.local` is intentionally ignored by git.

## Draft preview

Enable preview mode with a URL like:

```text
/api/preview?secret=<SANITY_PREVIEW_SECRET>&redirect=/
```

The redirect path must be an internal path beginning with `/`; external redirects are rejected. Disable preview mode by visiting:

```text
/api/disable-preview
```

Normal production rendering uses published Sanity content only. Draft content is visible only when Draft Mode is enabled and the server-only viewer token is configured.

## On-demand revalidation

The site statically generates CMS-driven pages with a one-hour revalidation window. For immediate updates after publishing in Sanity, configure a Sanity webhook to POST to:

```text
https://www.everybeancounts.ca/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>
```

The endpoint accepts the `_type` in the webhook payload and revalidates the matching content tag. If the document type is missing or unrecognized, it safely revalidates all CMS content tags. Secret comparison uses constant-time comparison, and write tokens are not used by the website.

## CMS-managed content

The following content is served from Sanity with static-generation fallbacks where appropriate:

- Homepage hero, calls to action, statistics, pricing highlights, and featured services
- Services overview, pricing cards, and all service-detail pages
- Testimonials
- Resource checklist index and all checklist detail pages
- Employment postings
- Community organizations
- Global business contact/settings used by the footer, contact page, service pages, and checklist pages


## Studio dependency security note

The public website dependency tree currently reports zero `npm audit` vulnerabilities. The Studio is build/editing tooling rather than production website runtime code. `studio/vendor/js-yaml-shim` is a tiny local compatibility shim that lets the Sanity CLI use the maintained `yaml` parser instead of the vulnerable pinned `js-yaml@3.13.1` package while preserving the legacy `safeLoad` API expected by `@vercel/frameworks`. With that shim, both the root project and Studio audit cleanly.

## Verification

```bash
npm run lint
npm run build
npm audit
```
