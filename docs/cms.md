# Content management (Payload CMS)

The site is a Next.js app with Payload CMS embedded. Every page is built from
editable blocks, and the header, footer and contact details live in one global.

- Website: `/` and every page slug, rendered by `app/(frontend)/[[...slug]]/page.tsx`
- Admin: `/admin` (the first visit asks you to create the first user)
- REST and GraphQL API: `/api`, `/api/graphql`

## What editors can change

| In the admin | Controls |
|---|---|
| **Pages** | One document per page. `slug` is the URL (`home` is the homepage). Add, reorder or remove blocks under *Page blocks*. SEO title (50–60 characters) and description (140–160 characters) are in the sidebar; every page shares the default link-preview image `public/assets/img/og-default.jpg`. Favicons and app icons are files in `app/` (`favicon.ico`, `icon.png`, `apple-icon.png`) and `public/icons/`. New pages go live at `/<slug>`; add them to the navigation in Site settings. |
| **Site settings** | Header navigation (tick *Highlight* on one item for the boxed Investigation Galaxy tab), the header button, contact email and phone, footer columns and text, and the **Popup**: the announcement that slides in at the bottom right. Set its text, links, where it shows and the delay there; add a YouTube, Vimeo or .mp4 link under *Preview video URL* and the main link opens that video in a panel whose heading, text and buttons are set under *Video panel*. Visitors who close the popup see it again only when its title changes. |
| **Media** | Images used by *Photo and text* blocks. Alt text is required. |
| **Videos** | A *Callout* block can show a short silent clip beside its text (it loops, with a pause button). A *Leader profile with video* block embeds a YouTube or Vimeo link, keeping a start time such as `?t=1080`. Video files live in `public/assets/video/`; upload large files to a video host instead. |
| **Users** | Admin accounts. |

Saving a page or the settings refreshes the affected pages straight away; no
redeploy is needed.

The contact and report forms open the visitor's email app with the message
addressed to the Site settings email. Sending from the server is not set up yet.

## Code map

- `payload.config.ts`: database, storage, collections and globals
- `cms/blocks.ts`: block definitions (fields editors see); `cms/fields.ts` holds shared field helpers
- `cms/collections/`, `cms/globals/`: Pages, Media, Users, Site settings
- `components/blocks/`: one React component per block; `render-blocks.tsx` maps `blockType` to a component
- `migrations/`: database schema migrations. Data changes inside migrations use plain SQL: Payload's data API reads every column of the current schema, which an older migration may not have yet.
- `seed/content.ts`: initial content; `npm run seed` loads it into a database that has no pages, and does nothing otherwise
- `seed/updates.ts`: content changes for sites seeded earlier. `npm run seed` applies each one only while the page still holds the original seeded text, so CMS edits are never overwritten.

To add a block: define it in `cms/blocks.ts`, add a component and register it in
`components/blocks/render-blocks.tsx`, then run `npm run generate:types` and
`npm run payload migrate:create <name>`.

## Environment variables

| Name | Required | Purpose |
|---|---|---|
| `DATABASE_URL` (or `POSTGRES_URL`, or `STORAGE_DATABASE_URL` when Neon was connected with the `STORAGE` prefix) | yes | Postgres connection string |
| `PAYLOAD_SECRET` | yes | Long random string used to sign sessions. Generate with `openssl rand -hex 32`. Keep it stable. |
| `BLOB_READ_WRITE_TOKEN` | on Vercel | Stores uploads in Vercel Blob. Without it uploads go to `./media` on local disk, which does not persist on Vercel. |
| `NEXT_PUBLIC_SERVER_URL` | no | Public site URL for canonical and Open Graph links. Defaults to `https://risikotek.com`. |

## Deploying on Vercel

1. Vercel project → **Storage** → **Create Database** → **Neon** (Postgres).
   Connect it to the project for Production and Preview. This adds `DATABASE_URL` (or `STORAGE_DATABASE_URL` if you set the `STORAGE` prefix; both work).
2. **Storage** → **Create** → **Blob**, connected to the same environments.
   This adds `BLOB_READ_WRITE_TOKEN`.
3. **Settings → Environment Variables**: add `PAYLOAD_SECRET` for all environments,
   and `NEXT_PUBLIC_SERVER_URL` if you want it.
4. Redeploy. `npm run build` runs `payload migrate`, then `npm run seed`: it creates or
   updates the tables and, on an empty database, loads the initial content and images.
5. Open `/admin` on the deployment and create the first user.

Preview and Production share the database when both are connected to the same
Neon store, so edits made on a preview URL show on production too.

## Local development

Needs Node 20.9+ and a Postgres database.

```bash
npm install
```

```bash
export DATABASE_URL=postgres://user:pass@localhost:5432/risikotek PAYLOAD_SECRET=$(openssl rand -hex 32)
```

```bash
npm run payload migrate
```

```bash
npm run seed
```

```bash
npm run dev
```

After changing collections or blocks, run `npm run generate:types` (with the
placeholder `BLOB_READ_WRITE_TOKEN` below; `next build` also rewrites the file, without it) and create a
migration with `npm run payload migrate:create <name>`.

Create migrations with `BLOB_READ_WRITE_TOKEN` set (any placeholder value works,
for example `BLOB_READ_WRITE_TOKEN=vercel_blob_rw_placeholder`). The Blob storage
plugin adds a column to `media` only while it is enabled, so a migration made
without the token leaves that column out and the Vercel build fails.
