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
| Email, Spotify link, **showreel** | `src/data/site.ts` (`showreelYouTubeId`) |
| Titles, location, menu labels, footer text (EN + TR) | `src/i18n/index.ts` |
| Games and Film & TV lists, **Spotify links per project** (`listen`), awards | `src/data/work.ts` (Turkish for kinds/roles/awards: `terms` in `src/i18n/index.ts`) |
| "Unheard Of" posts | `src/content/unheard-of/*.md`. Copy `_ornek-yazi.md` as a template |
| Page text, EN and TR side by side (`copy = { en, tr }` at the top of each) | `src/views/*.astro` (bio text and CV in `Bio.astro`) |
| yokyer text (EN + the band's TR bio) | `src/data/yokyer.ts` |

## Languages
English lives at the root (`/bio/`), Turkish under `/tr/` (`/tr/bio/`). The files in `src/pages/` and `src/pages/tr/`
are one-line wrappers around the same view in `src/views/`; the view picks the language from the URL.
The EN/TR button in the header links to the same page in the other language.
Unheard Of posts are written once, in one language, and both lists link to them.
| Colours and font | `src/styles/global.css` (top of the file) |
| Logo (filled and outline) | `src/components/Stone.astro` |

## Font
The card uses **Aksen** (Tokotype), which has a commercial licence, so the site uses **Archivo** as a placeholder for now.
After you buy Aksen's web licence, put its WOFF2 files in `public/fonts/`, add an `@font-face` and change `--font` in `global.css`.

## Publishing
`.github/workflows/deploy.yml` publishes to GitHub Pages on every push to `main` (same setup as Moonlit). `public/CNAME` = www.akdenizemre.com.
