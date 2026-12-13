# MindfulTech – Student Digital Wellness Hub

A responsive React + Vite + TypeScript resource hub for discovering, comparing and applying digital wellness tools. The frontend includes resource exploration, detail pages, comparison, an educational self-assessment, setup guides, feedback and moderated media submissions.

## Run locally

```bash
npm install
npm run dev
```

Validate the project with `npm run build` and `npm run lint`.

## Supabase configuration

Copy `.env.example` to `.env` and provide a Supabase project URL plus the public anon key. Never put a service-role key in browser code. Without credentials, the resource catalog and forms run in clearly labelled demo mode.

Create these tables with the columns described in the project brief: `resources`, `feedback`, `suggestions`, and `media_submissions`. Enable Row Level Security. Allow public `select` only for verified resources and approved media; allow anonymous `insert` for feedback, suggestions and pending media submissions. Configure a Storage bucket for media uploads with MIME type and size restrictions, then use an admin-only server or dashboard workflow to approve records.

## Deployment

Build with `npm run build` and deploy the `dist` directory to Vercel, Netlify, Cloudflare Pages, or any static host. Add the two `VITE_SUPABASE_*` variables in the host's environment settings and configure SPA fallback to `index.html` so nested routes work.

## Content and verification

Resource entries include official links and a verification date. Pricing, compatibility and privacy details can change, so review each official source before publishing an update. Testimonials and gallery examples are labelled sample/demo content; no student testing results are fabricated.
