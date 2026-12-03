# Azure Apartments

A single-page hospitality website for a fictional Cycladic guesthouse in Naxos, Greece. Built as a **BASIC WEBSITE – €50** portfolio project. English, Serbian Latin and Greek share the same page and features.

The site features three apartment profiles, an editorial photo gallery, an accessible lightbox, an island guide and local enquiry previews. The visible email uses the reserved `.example` domain, the telephone number is masked and the WhatsApp example opens locally.

## Development

Use Node.js 24 and npm. The repository includes a dependency lockfile.

```sh
npm ci
npm run dev
```

Open http://localhost:5173/azure-apartments/.

```sh
npm run typecheck
npm run build
npm run preview
```

The production build is written to `dist/`. The preview runs at http://localhost:4173/azure-apartments/ by default.

## GitHub Pages

1. Push the project to a repository named `azure-apartments`.
2. In the repository, open **Settings → Pages** and select **GitHub Actions** as the source.
3. Merge the development branch into `main`, or run **Deploy to GitHub Pages** manually from the Actions tab after the workflow reaches `main`.
4. GitHub Actions installs the locked dependencies, builds the project with `VITE_BASE_PATH=/azure-apartments/`, uploads `dist/` and deploys it. The deployment job reports the Pages URL.

For a custom domain or a host serving the app at its root, use `VITE_BASE_PATH=/` and set `VITE_SITE_ORIGIN` to the public origin when building. For another subdirectory, set both values in the workflow and use a leading and trailing slash in the base path. The origin makes the Open Graph image absolute.

The static page contains `noindex, nofollow`. The demo has no sitemap. GitHub Pages project sites share the account's host, so crawler rules at the root of that host are separate from this repository's `robots.txt`. To launch for an actual property, first replace the fictional imagery, location claims, rates and contact details with verified material and wire up the actual contact options. Then remove the robots meta tag in `index.html`, configure the public site origin, and publish a sitemap and canonical URL as appropriate.

## Languages and content

The local dictionaries are [English](src/i18n/en.ts), [Serbian Latin](src/i18n/sr.ts) and [Greek](src/i18n/el.ts). They include the visible copy, alt text, accessible control labels, enquiry states, and SEO title and description. Keep placeholders such as `{price}`, `{count}` and `{room}` when editing the strings. Room facts and prices live in `src/App.tsx`. Gallery photo order and responsive image URLs live in `src/media.tsx`.

Share translations by appending `?lang=en`, `?lang=sr` or `?lang=el` before any section anchor, for example `/azure-apartments/?lang=el#gallery`. The URL takes precedence over the saved preference. With neither, the page starts in English. Changing language updates the document language, metadata and URL in place. The language choice is also stored locally when the browser permits it. A missing string falls back to English.

To add a language, create a dictionary typed as `Dictionary`, register its code, label, HTML language tag and dictionary in `src/i18n/index.ts`, and add it to the Playwright locale matrix. For a new script, include a freely licensed font subset in `src/fonts.css` and set the appropriate language-specific font stacks.

All language links load the same static HTML. The browser applies localized metadata after JavaScript starts. Static social scrapers receive the English preview. A future indexable client site can generate separate static HTML per locale, each with its own canonical and reciprocal hreflang annotations.

## Photography and typography

All nine photographic scenes are original AI-generated imagery created for this portfolio project with OpenAI image generation. The property and landscape images are illustrative. The hero was generated as a full frame with a separate responsive crop, and the remaining scenes were generated in two contact sheets and extracted individually. All variants are optimized WebP files in `public/images/`. No external photo library or stock license was used. The SVG wordmark symbol and favicon were drawn for the project.

Playfair Display and DM Sans serve English and Serbian Latin, including Latin Extended characters. Noto Serif and Noto Sans supply Greek coverage. Fonts are self-hosted WOFF2 files from Fontsource, licensed under the SIL Open Font License. Copies of the upstream notices are in `public/font-licenses/`. UI icons come from Lucide under the ISC license.

## Browser checks

```sh
npx playwright install chromium
npm run build
npm test
```

The Playwright suite exercises the built page at 390, 430, 768 and 1440 px in all three languages. It checks localized metadata, navigation, horizontal overflow and image decoding, and covers persistence, keyboard and touch gallery interactions, contact previews and axe accessibility rules. Set `AZURE_SCREENSHOTS` to an output directory to capture full-page mobile and desktop screenshots for each language. `AZURE_CHROMIUM_PATH` selects an existing Chromium binary. To run the suite in WebKit, install that Playwright browser and set `AZURE_TEST_BROWSER=webkit`.
