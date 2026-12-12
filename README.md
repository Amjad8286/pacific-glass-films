# Pacific Glass Films & Interior Solution — Website

Marketing site for **Pacific Glass Films & Interior Solution**, a window film,
glass and blinds business in Kondhwa, Pune. Built with **Next.js 14 (App Router)
+ TypeScript + Tailwind CSS**, fully statically generated, and wired with
structured data that matches the Google Business Profile.

```
Pacific Glass Films & Interior Solution
93214 82954
Room No. 11, Bhagwan Gautam Buddha Society, SN, Sant Dnyaneshwar Nagar, Kondhwa, Pune, Maharashtra 411048
```

The name has three tiers in `src/lib/site.ts`: `name` (the full name above —
schema, ©, `og:site_name`, map queries, share card), `shortName` ("Pacific Glass
Films" — `<title>` template, WhatsApp greeting) and `legalName`.

## Tech stack

- **Next.js 14** (App Router, fully static / SSG — 46 pre-rendered routes)
- **TypeScript**
- **Tailwind CSS** with a project design-token layer (see below)
- **next/font** (self-hosted Sora · Inter · IBM Plex Mono — no layout shift)
- **1200×630 OG image** rendered at build time (`src/app/opengraph-image.tsx`);
  favicon and app icons cut from the logo artwork (see below)
- Built-in **sitemap.xml** + **robots.txt** routes
- **JSON-LD**: `HomeAndConstructionBusiness`, `Service`, `FAQPage`, `Breadcrumb`
  (and `AggregateRating`/`Review`, once there is a rating to publish)

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

> `npm run build` downloads the Google fonts once at build time, so the build
> machine needs internet access (Vercel handles this automatically).
>
> `npm run lint` is wired up but ESLint has never been configured in this repo —
> running it drops into Next's interactive setup. Type safety is enforced by
> `npm run build`, which type-checks the whole project.

## Brand & design system

Black and gold, every hue sampled from the logo artwork. Dark bands alternate
with warm off-white ones.

| Token | Value | Used for |
| --- | --- | --- |
| `ink` | `#070708` | Near-black ground: header, hero, dark bands, footer |
| `ivory` | `#F5F2EB` | Text on dark |
| `paper` | `#F8F6F1` | Light bands, so gold reads rich rather than yellow |
| `gold` | `#D4A64B` | Signature accent: buttons, hairlines, numerals, icons |
| `gold-deep` | `#805C1D` | Brand text on light surfaces (5.6:1 on paper) |
| `gold-light` | `#F3D674` | Brand text on dark surfaces (14.1:1 on ink) |
| `chrome` | `#C4C4C4` | Display text and dividers on dark |
| `glass` | `#3B80C2` | The skyline blue, used sparingly |

Plain `gold` on paper is 2.1:1, so on light surfaces it is for fills, lines and
icons, never text. The full contrast table is in `tailwind.config.ts`.

Type: **Sora** for display (it sets the wordmark and every heading), **Inter**
for body, **IBM Plex Mono** for eyebrows, numerals and spec readouts.

Shared classes live in `src/app/globals.css` — type (`.display-1`, `.heading-2`,
`.lede`, `.eyebrow`), finishes (`.gold-text`, `.chrome-text`, `.gold-metal`),
surfaces (`.card`, `.glass-panel`, `.chip`), buttons (`.btn-gold`, `.btn-ink`,
`.btn-ghost`, `.btn-on-dark`) and form fields. Use these rather than re-typing
utility strings — they are what keeps surfaces identical across every page.
`CLAUDE.md` documents the rest of the system: light/dark tone, scroll reveals,
the gallery grid.

**The logo is the supplied artwork.** `src/assets/brand/logo-source.png` is the
master; everything else is cut from it:

```bash
python3 scripts/build-brand-assets.py    # needs Pillow
```

This writes the header monogram (`src/assets/brand/pg-mark.webp`), the share-card
lockup (`lockup.png`), `src/app/icon.png`, `src/app/apple-icon.png` and
`public/favicon.ico`. To change the logo, replace the master and rerun the
script. The derived assets leave out the artwork's "Interior Solutions" line,
which disagrees with the business name in `site.ts` ("Solution"), and its icon
row, which lists wallpaper, a service the business does not list.

## What to change before going live

Everything business-specific lives in **`src/lib/site.ts`**.

1. **`site.url`** — set the real domain (canonical URLs, sitemap, schema). It
   still holds a placeholder from the previous brand. The share card does not
   print the domain until this is set.
2. **`site.rating`** — left as `null` deliberately. Every star claim on the site
   and the `aggregateRating` markup render from this field, so nothing is
   claimed until the Business Profile has reviews behind it. Set it to the
   real value and count (e.g. `{ value: "4.9", count: 31 }`) once it does.
3. **`site.social`** — all `null`. Paste the real Google Business Profile,
   Instagram and Facebook URLs; they are then added to `sameAs` and the footer.
   Leave anything you don't have as `null`. Setting `google` also switches the
   contact-page map and every "Get directions" link from the neighbourhood to
   the business name, so set it only once the profile carries the new name.
4. **`site.geo`** — Google's pin for the Sant Dnyaneshwar Nagar neighbourhood,
   not the shop. Replace with the exact pin from the Business Profile.
5. **`site.email`** — `null`. Set it to show an email in the footer, on the
   contact page and in schema.
6. **`reviews`** — empty. Add real quotes from this business's own customers;
   until then the home page and `/reviews` link to Google Maps instead.
7. **Hours** — Mon–Sat 9:30–20:00 was carried over from the previous shop and is
   not confirmed. Set the real hours: they are published in the schema too.

## Project media

Real project photos and video are described in `src/lib/projectMedia.ts` and
served from `public/gallery/media/`. To re-import from a raw WhatsApp drop:

```bash
# put the originals in project-media/, then
./scripts/import-project-media.sh    # needs node + ffmpeg
```

The script also splits the client's side-by-side before/after shot of the cabin
partition into the two frames the compare slider uses.

`public/gallery/<category>/` holds licensed stock photography (Pexels) used for
supporting imagery. The hero, the gallery and every "our work" grid use the
real project media.

## Deploy

Easiest is **Vercel** (zero config):

```bash
npm i -g vercel
vercel
```

Then add the custom domain in the Vercel dashboard. Cloudflare Pages or any Node
host works too (`npm run build` + `npm start`).

## SEO checklist after launch

- [ ] Submit `https://yourdomain/sitemap.xml` in Google Search Console
- [ ] Add the live website URL to the Google Business Profile
- [ ] Confirm NAP on the site exactly matches the Business Profile listing
- [ ] Validate structured data at https://search.google.com/test/rich-results
- [ ] Set `site.rating` once the profile has reviews, so the star markup ships

## Page structure

```
/                        Home — hero, problem chooser, performance, before/after
                         and process, work, reviews, areas, quote
/services                All 14 services
/services/[slug]         Service pages + FAQ schema
/areas                   Area index, grouped by region (crawl path)
/areas/[slug]            Pune hub + 16 locality pages for local "near me" search
/gallery                 Project photo/video gallery, filterable
/reviews                 Customer feedback (+ Review schema once rated)
/about                   About + NAP
/contact                 Call / WhatsApp / map / directions / quote form
```
