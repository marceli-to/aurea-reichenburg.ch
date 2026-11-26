# Progress

## Done (2026-11-10)

- Astro 7 site from the Figma design: Startseite, Angebot, Wohnen, Lage, FAQ, Impressum, Datenschutz, 404
- Sizes and spacing from the Figma text styles and components (Professional plan, Dev seat); tokens in `src/styles/global.css`
- Beyonity navigator (Angebot, loads with the page) and show-flat tour (Wohnen, loads on click), URLs from Figma annotations
- Mapbox map with custom palette (token restricted to the live/staging domains and https://aurea-reichenburg.ch.test)
- AVIF/WebP images, sitemap.xml, robots.txt, llms.txt, JSON-LD (ApartmentComplex, FAQPage), OG image
- Styles as inline Tailwind classes; shared class lists in `src/lib/ui.ts`; theme tokens instead of arbitrary values
- Spacing on a 4 px rhythm (Figma's 5/10 values rounded to the nearest multiple of 4)
- Datenschutz names webkeeper GmbH (Volketswil) as hosting provider
- Accessibility: simple aria fixes (axe clean apart from olive/sand contrast 4.16:1, colours stay as designed); no focus rings by request
- PageSpeed: scroll reveal hides only blocks below the first screen (LCP fix); metric-matched Arial fallback for Adelle Sans (no CLS on font swap). Lighthouse mobile 90–96, desktop 99–100 except Angebot (84, Beyonity iframe: CLS 0.30, ~104 MB)

## Done (2026-11-11)

- Staging live at https://staging.aurea-reichenburg.ch (web root `/staging.aurea-reichenburg.ch/public`, SSH is chrooted)
- Absolute URLs (canonical, OG, JSON-LD, sitemap, llms.txt) follow `SITE_URL`, which deploy.sh sets to the deployed domain
- Typekit stylesheet loads without blocking render; sliders (Swiper) start shortly before they scroll into view; image quality 80
- Staging PageSpeed mobile before these: performance 87–92, accessibility 96 (contrast), SEO 69 (noindex on staging, expected). Server TTFB ~30 ms
- Decided: CSS stays in separate files (cached across pages), not inlined; image quality stays at 80

## Done (2026-11-13)

- Roxy feedback from the client (Dennis Stoz) on staging:
  - Sliders blurry: `Img` default `sizes` now allows for object-cover cropping landscape images into the square Split box (e.g. 89vw/178vw for 16:9)
  - Navigator filter button cut off: section capped at the window below the header (tokens `below-header`, `below-header-lg`)
  - Tour button text "looks smaller": already 18 px bold like the home button, no change
- Hero scroll button centred on mobile (was 56 px left of centre)
- Hero and tour images: `sizes` for their tall mobile crop (sharper on phones, larger downloads)
- Builds need Node 24 (`nvm use 24`); Node 22.19 is too old for Astro

## Done (2026-11-26)

- Startseite «etappe für etappe»: isometry of the three houses (`src/assets/images/aurea-isometrie.png`, transparent, Chur/Zürich labels in white) beside the move-in dates from 1792 px (new `3xl` breakpoint), below them on narrower columns; paragraphs merged so the text stays compact
- Client text V04 (`261123 text für webseite_V04_korr.docx`; green = new, red struck = delete, blue = page labels):
  - Real FAQ answers (13 questions; ausmessen dropped, E-Auto and Baufortschritt added) and Baubeschrieb (11.2026, «Umgebung» dropped); Accordion answers are HTML (paragraphs, dash lists, links)
  - Baubeschrieb PDF at `public/aurea-baubeschrieb.pdf`, behind the Wohnen button
  - Move-in dates 01.02 / 01.04 / 01.06.2028 with footnote (`moveInNote`); E-Mobility highlight (icon from the client SVG)
  - Angebot, Wohnen, Lage copy updated; Lage section 2 now «dihei in richäburg.», «Obere Allmeind» removed everywhere
  - Angebot: subheading «60 Mietwohnungen in drei Mehrfamilienhäusern» removed (not in the client text)
  - Open with the client: Schrebergärten answer «… Nutzungsperiode hinweg frei verfügt …» is ungrammatical (left as written)
- Lead-ins in `Prose` (h2/h3) wrap with `text-pretty`; the global `text-balance` on headings left long questions half-width

## Go-live: Tuesday, 1 December 2026

Requested by Dennis Stoz on 2026-11-25 ("Aurea letzte Korrektur"), including the standard SEO/GEO setup.

SEO/GEO is in place (checked 2026-11-25): meta description, canonical and Open Graph on every page, sitemap.xml, robots.txt (all crawlers incl. AI bots allowed), llms.txt, JSON-LD (ApartmentComplex, FAQPage). Staging stays noindex via deploy.sh.

Blocking:

- Production web root: `WEBROOT_PRODUCTION` in `deploy.sh` is empty (likely `/aurea-reichenburg.ch/public`, confirm with `pwd`), back up the Laravel landing page first
- Domain redirect: the live domain answers `aurea-reichenburg.ch` with a 301 to `www.` (nginx, hosting level). Our `.htaccess` sends www to the apex, so both together loop. Turn the hosting redirect off (or point it at the apex) before deploying, or make www canonical (`site` in astro.config.mjs and the .htaccess rule)

Before go-live:

- Adobe Fonts kit jbj1dvt: set font-display to swap, allow the domain; Mapbox token: allow the live domain
- Roxy widget (kimiyu) is in Base.astro since 8a571a6: confirm it should go live
- Re-run PageSpeed on staging (median of 2–3 runs); mobile images are larger since 850b51f

After go-live:

- Check https://aurea-reichenburg.ch/robots.txt (sitemap line, no `Disallow`) and that no X-Robots-Tag header is sent
- Old landing page URLs `/impressum` and `/datenschutz` reach the new pages (Apache adds the slash)
- Register the site in Google Search Console and submit the sitemap
- Re-run PageSpeed on production

## Next

- High-res original of the hero rendering (courtyard; currently 2000 px extracted from the PDF)
- Beyonity navigator: 104 MB / CLS from the iframe, ask Beyonity for a lighter variant or load on click

## Local testing

- Production build (Node 24): `npm run build && npx astro preview --host 127.0.0.1 --port 4323`, open https://aurea-reichenburg.ch.test (Herd proxy to 4323; needed for the Mapbox token)
