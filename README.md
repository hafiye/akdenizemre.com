# akdenizemre.com

Emre Akdeniz's site, built with Astro. Dark background with the business card's colours (teal, mauve, periwinkle) and grain.

## Running it

```
npm install
npx astro dev
```

## Where things live

| What | File |
|---|---|
| Email, titles, Spotify link, **showreel** | `src/data/site.ts` (`showreelYouTubeId`) |
| Games and Film & TV lists, **Spotify links per project** (`listen`), awards | `src/data/work.ts` |
| "Unheard Of" posts | `src/content/unheard-of/*.md`. Copy `_ornek-yazi.md` as a template |
| Bio text and CV | `src/pages/bio.astro` |
| Colours and font | `src/styles/global.css` (top of the file) |
| Logo (filled and outline) | `src/components/Stone.astro` |

## Font
The card uses **Aksen** (Tokotype), which has a commercial licence, so the site uses **Archivo** as a placeholder for now.
After you buy Aksen's web licence, put its WOFF2 files in `public/fonts/`, add an `@font-face` and change `--font` in `global.css`.

## Publishing
`.github/workflows/deploy.yml` publishes to GitHub Pages on every push to `main` (same setup as Moonlit). `public/CNAME` = www.akdenizemre.com.
