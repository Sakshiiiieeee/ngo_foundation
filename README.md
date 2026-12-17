# ABHIDNYA FOUNDATION — Frontend Demonstration

A responsive React website ecosystem for ABHIDNYA FOUNDATION, Sanas Infotech and Sana's Institute of Technology & Skill Development (SITSD), with a browser-only administration demo. This is a frontend prototype, not an operational registration or management system.

## Technology stack

- React 19, TypeScript 7, Vite 8
- React Router 7
- Tailwind CSS 4 (Vite plugin) and project-specific responsive CSS
- Lucide React, Framer Motion
- Versioned browser LocalStorage demo store

## Install and run

```sh
npm install
npm run dev
```

Vite prints the local development URL. To create and preview a production build:

```sh
npm run lint
npm run build
npm run preview
```

The production output is `dist/`. `vercel.json` rewrites application paths to `index.html` for client-side routing.

## Website routes

- Foundation: `/`, `/about`, `/institutions`, `/initiatives`, `/events`, `/gallery`, `/videos`, `/contact`
- Sanas Infotech: `/sanas-infotech`, then `/about`, `/courses`, `/events`, `/gallery`, `/videos`, `/contact` below that prefix
- Sana's Institute: `/sanas-institute`, then `/about`, `/courses`, `/events`, `/gallery`, `/videos`, `/contact` below that prefix
- Detail pages: initiative, event, course, gallery album and video routes below the relevant section
- Admin: `/admin`, `/admin/login`, `/admin/institutions`, `/admin/events`, `/admin/registrations`, `/admin/programmes`, `/admin/media`, `/admin/content`, `/admin/enquiries`, `/admin/reports`, `/admin/users`, `/admin/settings`

## Admin demo access

Open `/admin` and follow the demo login screen. The login is a simulated UI guard only; there are no real credentials, identity provider or secure authorization. Use fictional information only. Admin state is local to the current browser and site origin.

## LocalStorage and reset

The demo store is saved under `abhidnya-foundation-demo:v1` in browser LocalStorage. Public demo forms and admin CRUD changes persist after refresh in that browser, but are not shared across users or devices and are not sent to a server. Browser storage can be cleared by the browser at any time.

To restore original sample data, open **Admin → Settings → Reset Demo Data** and confirm. This replaces current records in that browser with the initial sample workspace.

## Content and asset attribution

- Official foundation and institute logo files are included in `public/logos/`; each public identity uses its own logo. The supplied source logo files are retained with the converted display assets.
- `public/media/sample-*.svg` are illustrative sample artwork, not event photographs. No real event photography was supplied.
- Seed events, registrations, enquiries, courses and initiative categories are demonstration records and are labelled as such in the UI. They are not claims about actual events, services, impact, approvals or affiliations.
- **Skill India Anthem** is an external educational resource by **MSDE Skill India**, embedded from YouTube using video ID `8pPm7Y9PyGk`. It was not produced by ABHIDNYA FOUNDATION or SITSD. Thumbnail delivery and playback are provided by YouTube; no video is downloaded or rehosted. YouTube oEmbed metadata was checked for the supplied video title and channel attribution.
- Organisational contact details and any unconfirmed profile information should be reviewed by the organisation before public launch.

## Vercel deployment

Import the existing GitHub repository `Sakshiiiieeee/ngo_foundation` into Vercel. Use these project settings:

- Framework preset: **Vite**
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

The root `vercel.json` contains the SPA fallback rewrite needed for direct React Router routes and refreshes. Keep all three public identities and the admin on the same origin if you want them to share this browser's LocalStorage demo state.

## Known limitations

- There is no backend, shared database, server-side validation, real authentication/authorization, email delivery, payment processing, or production registration workflow.
- LocalStorage is browser- and origin-specific. A deployment under a different domain starts with a separate demo store.
- The supplied event and course information is sample content; confirm dates, venues, programme details, organisation naming, contacts and all claims before publication.
- Sample illustrations are not photographs. The YouTube player depends on availability and embedding permissions at YouTube and may be unavailable in restricted environments.
- The admin is intended for demonstration only and must not be treated as a secure CMS.
