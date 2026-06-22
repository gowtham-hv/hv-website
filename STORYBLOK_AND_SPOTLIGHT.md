# Spotlight + Storyblok — what they are & how to use them

This site now has two new tools wired in:

1. **Spotlight** (`@spotlightjs/astro`) — a local **debugging overlay** for development.
2. **Storyblok** (`@storyblok/astro`) — a **headless CMS** so non-developers can edit the Blog, Knowledge Base, Careers, and Features content without touching code or git.

Both are installed and configured. Spotlight works right now; Storyblok needs a free account + token (steps below).

---

## 1. Spotlight — "Sentry for development"

### What it is
Spotlight is an **in-browser debug overlay** that appears only while you run the dev server. It surfaces errors, stack traces, network/request data, and performance traces in a panel docked to your page — so you don't have to dig through the terminal or browser console. Think of it as a local, private version of Sentry that never sends anything to the cloud.

It's powered by Sentry's SDK (`@sentry/astro`) feeding a local **sidecar** process on port **8969**.

### Why we have it
On a content site most issues are silent (a failed fetch, a slow build, a thrown error in an island). Spotlight makes them visible during development without any cloud account or cost.

### How to open it
1. Run the dev server:
   ```bash
   npm run dev
   ```
2. Open the site (e.g. http://localhost:4321).
3. Look for the **Spotlight button** (a small floating logo, usually bottom-right of the page). Click it to open the panel.
4. If you don't see the button, visit the sidecar directly: **http://localhost:8969**

### Important: it's DEV-ONLY
Spotlight and Sentry are gated to development in `astro.config.mjs`:
```js
...(isDev ? [sentry({ sourceMapsUploadOptions: { enabled: false } }), spotlightjs()] : [])
```
They are **never included in `npm run build`** — your production marketing site ships clean, with no Sentry client and no overlay.

---

## 2. Storyblok — the headless CMS

### What it is
Storyblok is a **headless CMS**: content lives in Storyblok's web app (where editors create/edit it visually), and this Astro site **fetches it via API** at build time. The pages look identical to today — only the *source* of the words changes from local `.mdx` files to the CMS.

Its signature feature is the **Visual Editor**: an editor clicks a block on a live preview of the real page and edits it in place, with instant preview. (That live in-context preview is the "spotlight on your content.")

### Why we need it
Today, content is in `.mdx` files in this repo. To add a blog post, edit a KB article, or post a job, someone must edit a file and push to git. That's fine for a developer but blocks everyone else. A CMS gives you:
- **Non-technical editing** — clinical leads, recruiters, support can write without code or git.
- **Draft vs. published**, scheduled publishing, and full version history.
- **Roles & permissions** per user.
- **Live preview** via the Visual Editor.

### Is it free or do we pay?
**Free to start.** Storyblok has a **free Community plan** that includes the Visual Editor, draft/publish, and the API — enough to run this whole site. You only pay (Entry/Teams/Enterprise) when you need more **seats**, higher **traffic/API limits**, workflows, or multiple languages/spaces.

> If you'd rather avoid a vendor entirely, fully open-source / self-hostable options exist: **Keystatic**, **Decap CMS**, **Directus**, **Payload**, **Strapi**, **TinaCMS**. We chose Storyblok per your request; the free tier covers this site.

---

## 3. Storyblok setup (one-time)

### Step 1 — Create a free space
1. Sign up at https://app.storyblok.com (free).
2. Create a new **Space** (pick the region — EU or US; note which).
3. Go to **Settings → Access Tokens**, copy the **Preview** token.

### Step 2 — Add the token here
```bash
cp .env.example .env
# then edit .env:
STORYBLOK_TOKEN=your-preview-token-here
```
- If your space is **US-hosted**, change `region: 'eu'` → `'us'` in `astro.config.mjs`.
- The moment the token is present, the Storyblok integration activates automatically. Without it, the site keeps building from MDX — nothing breaks.

### Step 3 — Create the content types (components)
In Storyblok, go to **Block Library** and create these components with these fields. They match the render components already in `src/storyblok/`:

| Component (technical name) | Fields |
|---|---|
| `blogPost` | `title` (Text), `excerpt` (Textarea), `author` (Text), `authorInitials` (Text), `date` (Text), `category` (Single-Option), `readTime` (Text), `featured` (Boolean), `body` (Richtext) |
| `docArticle` | `title` (Text), `description` (Textarea), `category` (Single-Option), `order` (Number), `body` (Richtext) |
| `jobRole` | `title` (Text), `team` (Text), `location` (Text), `type` (Text), `summary` (Textarea), `stack` (Text, comma-separated), `responsibilities` (Richtext), `requirements` (Richtext) |
| `featureCategory` | `icon` (Text/emoji), `title` (Text), `blurb` (Text), `items` (Blocks of `featureItem`) |
| `featureItem` | `name` (Text), `desc` (Textarea), `badge` (Text, optional) |

### Step 4 — Organise content in folders
Create folders in Storyblok so slugs line up with the routes:
- `blog/` → blog posts (`blogPost`)
- `docs/<category>/` → KB articles (`docArticle`)
- `careers/` → roles (`jobRole`)
- `features/` → categories (`featureCategory`)

### Step 5 — Set the Visual Editor preview URL
In **Settings → Visual Editor**, set the preview URL to your dev server, e.g. `https://localhost:4321/`. Now editors clicking a block jump straight to that spot on the live page.

---

## 4. Switching a page from MDX → Storyblok

The render components in `src/storyblok/` and the fetch helpers in `src/lib/storyblok.ts` are ready. Once content exists in Storyblok, switch a page over. Example for the blog listing:

```astro
---
// src/pages/blog/index.astro
import { getStories } from '../../lib/storyblok';
const stories = await getStories('blog/');
const posts = stories.map(s => ({ id: s.slug, data: s.content }));
---
<!-- render `posts` exactly as today -->
```

And the blog detail route:
```astro
---
// src/pages/blog/[slug].astro
import { getStories, getStory } from '../../lib/storyblok';
import StoryblokComponent from '@storyblok/astro/StoryblokComponent.astro';

export async function getStaticPaths() {
  const stories = await getStories('blog/');
  return stories.map(s => ({ params: { slug: s.slug }, props: { story: s } }));
}
const { story } = Astro.props;
---
<StoryblokComponent blok={story.content} />
```

Repeat the same pattern for `docs/`, `careers/`, and `features/` using the matching components.

> **Migration tip:** keep the MDX collections in place until Storyblok content is fully entered. Switch one content type at a time — the token-gated config means you can run both side by side during the transition.

---

## 4b. Current state (migrated & live)

The Blog, Knowledge Base, Careers, and Features pages now render **from Storyblok**, with a **local fallback** so the site always builds:

- **Source of truth:** Storyblok stories under `blog/`, `docs/<cat>/`, `careers/`, `features/`.
- **Fallback:** `src/data/storyblok-fallback.json` — a snapshot used automatically if Storyblok is unreachable, the token is missing, or it returns nothing (logic in `src/lib/storyblok.ts`). Verified: building with no token still produces every page from this snapshot.
- **Prose fields are `markdown`** (blog/doc body, job responsibilities/requirements), rendered with `marked`. Faithful round-trip for headings, lists, tables, and code.

### Re-seeding / refreshing
- The one-time seed script is `scripts/migrate-to-storyblok.mjs`. It reads the local MDX (`src/content/blog`, `src/content/docs`) and the data files (`src/data/careers.json`, `src/data/features.json`), pushes to Storyblok, and rewrites the fallback snapshot. Run it again any time with:
  ```bash
  SB_PAT=<personal-access-token> node scripts/migrate-to-storyblok.mjs
  ```
- Component schemas live in `storyblok-components.json`; push changes with `npx storyblok@latest components push --space 293246001970823`.

> Note: the original MDX files and `src/data/*.json` are kept as the seed origin. Editors now work in Storyblok; those local files are only used for re-seeding and as the snapshot's source.

## 5. Quick reference

| | Spotlight | Storyblok |
|---|---|---|
| Purpose | Debug overlay (dev) | Content management |
| Cost | Free, local only | Free tier; paid for scale |
| Needs account? | No | Yes (free) |
| Where it runs | `npm run dev` only | Build-time fetch + Visual Editor |
| Open it via | Floating button / http://localhost:8969 | https://app.storyblok.com |
| Config | `astro.config.mjs` (dev-gated) | `astro.config.mjs` (token-gated) + `.env` |
