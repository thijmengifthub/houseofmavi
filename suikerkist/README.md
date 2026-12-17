# Suikerkist: website (developer handover)

One-page website voor **Suikerkist**, Urban Grand Café op de Havermarkt in Breda.

Dit project is de **originele broncode** van het goedgekeurde websiteconcept. De preview die als Claude-artifact is gedeeld, is een productiebuild (`npm run build`) van precies deze code. Er zit geen Claude-specifieke code in het project: het is een gewoon Astro-project dat overal kan worden gebouwd en gehost.

---

## 1. Technische stack

| Onderdeel | Keuze |
| --- | --- |
| Framework | [Astro](https://astro.build) **5.18** (statische output, `output: 'static'`) |
| Taal | TypeScript (strict, `astro/tsconfigs/strict`) + `.astro`-componenten |
| Styling | Plain CSS: globale tokens in `src/styles/global.css` + scoped `<style>` per component. **Geen Tailwind, geen CSS-framework.** |
| JavaScript in de browser | ±2 KB vanilla TypeScript (`src/scripts/motion.ts`) + een klein inline script in de hero. **Geen React, geen animatielibrary.** |
| Afbeeldingen | `astro:assets` (`<Picture>` / `<Image>`) met **sharp**: WebP + JPEG-fallback, responsive `srcset` |
| Lettertypen | Lokaal gehost als `.woff2` in `public/fonts/` (geen Google Fonts, geen CDN) |
| Typecheck | `@astrojs/check` (draait automatisch bij `npm run build`) |
| CMS | Geen (alle content staat in de componenten en `src/config/site.ts`) |
| Node.js | 18.20.8 of hoger; **22 LTS aanbevolen** (zie `.nvmrc`) |

Dependencies staan in `package.json`, exacte versies in `package-lock.json`.

---

## 2. Projectstructuur

```
suikerkist/
├── .nvmrc                     Node-versie (22)
├── astro.config.mjs           Astro-config (site-URL, image-instellingen)
├── package.json               Scripts + dependencies
├── package-lock.json          Lockbestand (gebruik `npm ci`)
├── tsconfig.json
├── public/                    Wordt 1-op-1 gekopieerd naar de build
│   ├── fonts/                 big-noodle-titling, bahnschrift, lobster, prequel (.woff2, Latin-subset)
│   ├── menukaart/             suikerkist-lunch.pdf, -diner.pdf, -drinks.pdf
│   ├── favicon.svg, favicon-32.png, apple-touch-icon.png
│   └── robots.txt, sitemap.xml
├── scripts/
│   └── optimize-photos.mjs    Originele foto's klaarzetten als masters (max. 3200 px, q90)
└── src/
    ├── assets/
    │   ├── photos/            Fotografie (masters, worden bij de build geoptimaliseerd)
    │   ├── brand/             Logo, ratje, bladeren, lijntekeningen, gin-fles, korreltexturen
    │   └── fonts-source/      Originele TTF/OTF-bestanden (bron van de woff2's)
    ├── components/            Alle secties en bouwstenen (zie §4)
    ├── config/site.ts         ← CENTRALE CONFIGURATIE: links, contact, tijden, menu's, reserveren
    ├── layouts/Base.astro     <head>, SEO, Open Graph, JSON-LD, skip-link
    ├── lib/svg.ts             Helper om SVG's inline te zetten zonder class-conflicten
    ├── pages/index.astro      De (enige) pagina en de volgorde van de secties
    ├── scripts/motion.ts      Animaties en interactie
    └── styles/global.css      Design tokens, @font-face, reset, knoppen, animatie-basis
```

---

## 3. Lokaal installeren en starten

```bash
npm ci
```

```bash
npm run dev
```

Opent op http://localhost:4321. In dev-modus verschijnt een rode, gestippelde hint op plekken waar configuratie ontbreekt (nooit op de live site).

```bash
npm run build
```

Draait `astro check` (types en templates) en bouwt naar `dist/`. Dat is een statische map voor elke host (Netlify, Vercel, Cloudflare Pages, een gewone webserver). De eerste build duurt ±1 minuut omdat alle fotovarianten worden gegenereerd; daarna gebruikt Astro een cache.

```bash
npm run preview
```

Bekijk de productiebuild lokaal op http://localhost:4321.

> **Let op:** de pagina gebruikt absolute paden (`/fonts/…`, `/_astro/…`). Open `dist/index.html` dus niet direct via `file://`, maar gebruik `npm run preview` of een webserver.

---

## 4. Pagina's en componenten

Er is één route: **`/`** (`src/pages/index.astro`). Navigatie gaat via ankers.

| Volgorde | Component | Anker | Achtergrond | Inhoud |
| --- | --- | --- | --- | --- |
| – | `Header.astro` | – | transparant → donker bij scrollen | Logo, nav (Menukaart, Werken bij, Contact), Reserveer-knop, fullscreen mobiel menu (met reserveerknop en directe PDF-links) |
| 1 | `Hero.astro` | `#top` | foto | H1 "Lunch, *borrel* & diner", CTA's Reserveer + Menukaart, adres en "Vandaag open …" |
| 2 | `Intro.astro` | `#over` | zwart (korrel) | Statement, foto + introductietekst, "Wat ons uniek maakt?", "Dit is Suikerkist." + ratje |
| 3 | `Atmosphere.astro` | – | zwart (korrel) | 4 sfeerfoto's in twee rijen; mobiel een swipe-strip (scroll-snap) |
| 4 | `Band.astro` | – | goud | Langzaam lopende band met de merkslogans |
| 5 | `Menu.astro` | `#menukaart` | groen (korrel) | Drie kaarten (Lunch, Diner, Drinks) die de PDF in een nieuw tabblad openen + gin-fles |
| 6 | `Reservation.astro` | `#reserveren` | crème | Foto met "Tot zo!", reserveerknop (SevenRooms), telefoon, openingstijden |
| 7 | `Careers.astro` | `#werken-bij` | groen (korrel) | Wervingstekst, teamfoto, knop naar de vacaturesite |
| 8 | `Footer.astro` | `#contact` | zwart (korrel) | Adres + route, openingstijden, contact, menulinks, socials, logo |
| – | `MobileBar.astro` | – | – | Vaste balk onderin op mobiel (Menukaart + Reserveer), zichtbaar na de hero en verborgen bij de footer |

**Bouwstenen**

| Component | Functie |
| --- | --- |
| `Photo.astro` | Eén plek voor alle foto's: `<Picture>` met WebP + JPEG, breedtes 640–3200 px (nooit groter dan het origineel), kwaliteit 85, lazy/eager |
| `ReserveButton.astro` | Alle reserveerknoppen; doel en "nieuw tabblad" komen uit `reservation` in de config |
| `ReservationEmbed.astro` | Plek voor een toekomstige widget (iframe of officiële snippet) bij `mode: 'embed'` |
| `Logo.astro` | Inline SVG-logo (schaduwkleur via `--logo-shadow`) |
| `lib/svg.ts` | Zet Illustrator-SVG's inline en maakt classnames uniek per instantie (voorkomt `.st0`-conflicten) |

**Content en configuratie** staan in `src/config/site.ts`:

| Veld | Inhoud |
| --- | --- |
| `site` | Naam, URL (`https://www.suikerkist.nl`, nog te bevestigen), title, description |
| `reservation` | `mode: 'link'`, SevenRooms-URL. Alternatieven: `'none'` (fallback met telefoon) en `'embed'` |
| `menus` | Label + pad naar de drie PDF's |
| `careers.url` | Vacaturesite Van Asch Horeca, gefilterd op Suikerkist |
| `contact` | Havermarkt 2, 4811 WG Breda, 076 303 1141, routelink (e-mail is leeg) |
| `openingHours` | Weergavetekst + schema.org-notatie; voedt de footer, de reserveersectie, "Vandaag open" en de JSON-LD |
| `socials` | Instagram, Facebook, TikTok |

Een leeg veld wordt nergens getoond; zo ontstaan geen lege of kapotte links.

De **teksten** (intro, werving, koppen) staan letterlijk in de componenten en komen woordelijk van de klant. De **ondertitels bij de menukaarten** staan in `Menu.astro` (`notes`).

---

## 5. Animaties en interactie

**Er wordt geen animatielibrary gebruikt** (geen GSAP, Framer Motion, Lenis of iets vergelijkbaars). Alles is CSS-transitions plus één IntersectionObserver.

| Effect | Waar | Hoe |
| --- | --- | --- |
| Fade-up bij in beeld komen | `data-reveal` op tekstblokken | `global.css`: van `opacity 0` en `translateY(1.25rem)` naar 0, in 0.9 s. Een vertraging kan via `style="--delay:.1s"` |
| Rustige fade voor foto's | `data-reveal="photo"` | Alleen opacity, 1.1 s |
| Koppen regel voor regel | `data-lines` met `.line > span` | Elke regel schuift omhoog uit een overflow-masker, 0.07 s vertraging per regel (`--i`) |
| Hero-foto | `Hero.astro` | Eenmalige fade-in van 1.6 s |
| Lopende band | `Band.astro` | CSS-keyframes, 90 s per loop, pauzeert bij hover |
| Header | `motion.ts` | Krijgt een achtergrond na 40 px scroll, verbergt zich bij omlaag scrollen en komt terug bij omhoog scrollen |
| Mobiele actiebalk | `motion.ts` | Schuift in na de hero en verdwijnt bij de footer |
| Mobiel menu | `motion.ts` + `Header.astro` | Fullscreen paneel met clip-path-onthulling en gestaffelde items. Esc sluit, sluit automatisch boven 860 px |
| Hover | knoppen, menukaarten, links | Vulkleur schuift van onder in (`.btn::before`), pijl schuift mee, onderstreping krimpt (`.link-line`) |
| "Vandaag open …" | inline script in `Hero.astro` | Toont de tijden van vandaag op basis van `openingHours` |

**Uitgangspunten**

- Bij `prefers-reduced-motion: reduce` staat alle beweging uit.
- Zonder JavaScript is alle inhoud zichtbaar: animaties werken alleen als `<html>` de class `.js` heeft, en die wordt door een inline script gezet.
- Geen scroll-hijacking, geen laadscherm, geen parallax en geen zoom op foto's. Dat laatste is een bewuste keuze voor rust en scherpte.
- Easing: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` en `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)`.

---

## 6. Designprincipes

### Kleuren (`:root` in `global.css`, uit "Suikerkist Kleurcodes 2024" en de merkelementen)

| Token | Hex | Gebruik |
| --- | --- | --- |
| `--sk-ink` | `#1e1e1c` | Basisachtergrond, tekst op licht |
| `--sk-gold` | `#d6be6c` | Primaire knop, accenten in koppen |
| `--sk-green` | `#688a5a` | Secties Menukaart en Werken bij |
| `--sk-green-dark` | `#3f5536` | Accenten op crème |
| `--sk-leaf` / `--sk-leaf-deep` | `#75955b` / `#617b4b` | Uit de bladeren |
| `--sk-cream` | `#f1ebdd` | Tekst op donker, achtergrond van Reserveren |
| `--sk-sand` | `#d9d1bf` | Secundaire tekst op donker |
| `--sk-red` | `#e94a33` | Spaarzaam: het "Tot zo!"-stempel (uit het hartje van het ratje) |
| `--sk-ink-soft` | `#2a2a27` | Placeholder achter foto's |

De **sectieritme** wisselt bewust: foto, zwart, zwart, goud, groen, crème, groen, zwart. Zwart en groen hebben een korreltextuur (`.texture-ink`, `.texture-green`); crème is vlak (`.surface-cream`) en zorgt voor rust.

### Typografie

| Font | Variabele | Gebruik |
| --- | --- | --- |
| Big Noodle Titling | `--font-display` | Koppen, knoppen, navigatie (altijd uppercase) |
| Bahnschrift (variabel: gewicht 300–700, breedte 75–100%) | `--font-body` | Lopende tekst (gewicht 350), eyebrows (breedte 75%, gewicht 600, spatiëring 0.22em) |
| Lobster 1.4 | `--font-script` | Script-accenten: "borrel", menunamen, "Dit is Suikerkist.", "Tot zo!", band |
| Prequel | `--font-accent` | Geregistreerd, momenteel **niet** zichtbaar gebruikt |

Vloeiende typeschaal (`clamp()`), van `--step--1` (≈0.84–0.95rem) tot `--step-5` (≈4.2–11rem, de hero-titel). Koppen hebben een line-height van 0.86–0.9.

### Spacing en layout

| Token | Waarde |
| --- | --- |
| `--gutter` (zijmarge) | `clamp(1.25rem, 0.6rem + 3.2vw, 4rem)` |
| `--section` (verticale sectieruimte) | `clamp(5rem, 3rem + 9vw, 11rem)` |
| `--max` (inhoudsbreedte, `.wrap`) | 1440 px; de sfeerfoto's gaan tot 1680 px |
| `--header-h` | 4.5rem |

- **Breakpoints:** 860 px (navigatie wordt hamburger, mobiele balk verschijnt) en 900 px (layouts gaan naar één kolom). Mobile-first gecontroleerd op 390 px breed.
- **Knoppen:** rechthoekig en stevig, "zoals de bordjes in de zaak". Primair is goud; op crème is de knop zwart.

### Overige principes

- Per sectie één speels element (ratje, stempel, gin-fles, script-woord); de rest blijft rustig.
- Fotografie draagt de sfeer: geen filters, geen overlays behalve een leesbaarheidsverloop in de hero.
- Toegankelijkheid:
  - Semantische HTML met één `h1` en een skip-link.
  - Zichtbare focus (gouden outline).
  - Alt-teksten op alle foto's; decoratieve elementen hebben `aria-hidden`.
  - Externe links en PDF's melden aan screenreaders dat ze in een nieuw tabblad openen.
- SEO:
  - Meta description en canonical.
  - Open Graph en Twitter-card; de OG-afbeelding van 1200×630 wordt automatisch gemaakt.
  - schema.org `Restaurant` in JSON-LD, plus `robots.txt` en `sitemap.xml`.

---

## 7. Ontbrekende bestanden en externe afhankelijkheden

**Het project is volledig zelfstandig.** Alle lettertypen, foto's, merkelementen, PDF's en iconen staan lokaal in het project. Er zijn geen CDN's, geen Google Fonts, geen tijdelijke afbeeldingslinks en geen API-sleutels of tokens.

**Bewuste externe links** (alleen hyperlinks, geen ingeladen bestanden):

- **Reserveren:** SevenRooms (`sevenrooms.com/explore/suikerkist/…`), opent in een nieuw tabblad.
- **Werken bij:** `werkenbijvanaschhoreca.nl/vacatures/?…suikerkist`.
- **Route:** Google Maps (`google.com/maps/search/…`).
- **Socials:** Instagram, Facebook en TikTok.

**Nog aan te leveren of te bevestigen:**

1. **Definitief domein.** Nu staat `https://www.suikerkist.nl` in `site.url`, `public/robots.txt` en `public/sitemap.xml`.
2. **E-mailadres** (optioneel) voor `contact.email`.
3. **Originele hoge-resolutiefoto's.** De huidige foto's zijn maximaal 2000 px, omdat ze via de chat zijn aangeleverd en daar zijn verkleind. Met de originele bestanden worden ze nog scherper op grote retina-schermen: `npm run optimize:photos -- pad/naar/originelen`.
4. **Licenties, controleren vóór livegang:**
   - **Bahnschrift** is een Microsoft-lettertype dat met Windows wordt meegeleverd. Webembedding valt doorgaans niet onder die licentie: neem een weblicentie of kies een vervanger.
   - **Prequel Demo** is een demoversie ("All rights reserved") en wordt nu niet zichtbaar gebruikt. Verwijder het font of koop een licentie.
   - **Big Noodle Titling** (freeware) en **Lobster** (SIL Open Font License) mogen op het web worden gebruikt.
   - **Ratje:** het bronbestand heette "Banksy_ratje". Controleer of het gebruik binnen de rechten van Suikerkist valt.

**Aanwezig maar (nog) niet gebruikt**, en bruikbaar als extra materiaal:

- `src/assets/photos/`: `borrel-kaarten-bovenaanzicht.jpg` en `lunch-bruschetta-staand.jpg`.
- `src/assets/brand/`: `blad.svg`, `tekening-blond.webp`, `tekening-fles.png`, `tekening-glas.png` en `tekening-karaf.png`.
- `src/assets/fonts-source/`: de originele TTF/OTF-lettertypen.

**Verschil met de Claude-preview:** de artifact-preview is de build uit `dist/` met twee technische aanpassingen die nodig zijn om binnen claude.ai te draaien. De map `_astro/` heet daar `assets/`, de paden zijn relatief gemaakt, en `robots.txt`/`sitemap.xml` zijn weggelaten. Design, content en gedrag zijn identiek.

**Menukaart-PDF's** vervang je door ze met dezelfde bestandsnaam te overschrijven in `public/menukaart/`. Houd ze klein: de aangeleverde drankkaart was 83 MB en is verkleind naar 3,8 MB met:

```bash
gs -q -dNOPAUSE -dBATCH -dSAFER -sDEVICE=pdfwrite -dCompatibilityLevel=1.6 \
   -dDetectDuplicateImages=true -dDownsampleColorImages=true -dColorImageResolution=200 \
   -dColorImageDownsampleType=/Bicubic -dAutoFilterColorImages=false -dColorImageFilter=/DCTEncode \
   -dJPEGQ=82 -sOutputFile=uit.pdf in.pdf
```

---

## 8. Aandachtspunten voor de overstap naar Astro + Sanity CMS

Het project is al Astro. De overstap is dus vooral content uit de code naar Sanity verplaatsen, terwijl de componenten, CSS en animaties blijven zoals ze zijn.

**Integratie**

- Gebruik `@sanity/astro` (of `@sanity/client` + GROQ) en `@sanity/image-url`.
- Houd de site statisch (`output: 'static'`) en bouw opnieuw via een Sanity-webhook bij publiceren.
- Kies alleen SSR of hybrid als live preview of visual editing nodig is.

**Voorgesteld contentmodel**

| Sanity-document | Vervangt | Velden |
| --- | --- | --- |
| `siteSettings` (singleton) | `site`, `contact`, `socials`, `careers` in `site.ts` | naam, domein, SEO-title/description, OG-afbeelding, adres, telefoon, e-mail, routelink, socials[], vacature-URL |
| `reservation` (singleton) | `reservation` | mode (none/link/embed), URL, provider, embedhoogte |
| `openingHours` (in settings) | `openingHours` | per regel: label ("Ma t/m wo"), dagen (multi-select ma–zo), open, sluit. Genereer daaruit de weergave, de schema.org-notatie en "Vandaag open". Let op tijden na middernacht (01:00) |
| `menuCard` (lijst, sorteerbaar) | `menus` + `notes` | label, ondertitel, PDF (Sanity file asset), volgorde |
| `homePage` (singleton) | teksten in de componenten | per sectie: eyebrow, titel, bodytekst, foto's |
| Afbeeldingen | `src/assets/photos` | Sanity image met verplichte alt-tekst en hotspot/crop |

**Valkuilen bij het behouden van het design**

1. **Koppen met regel-animatie (`data-lines`).** Elke regel is een eigen `<span class="line">`, en sommige woorden zijn goud (`<em>`).
   - Modelleer koppen als een array van regels, of als Portable Text met een "accent"-decorator.
   - Render die naar dezelfde markup, anders verdwijnen de regelafbreking en de accentkleur.
2. **Afbeeldingen.** `Photo.astro` gebruikt nu lokale bestanden via `astro:assets`. Twee opties voor Sanity:
   - **(a)** Gebruik de Sanity image-CDN met `@sanity/image-url` en bouw zelf een `srcset` met dezelfde breedtes (640/960/1280/1600/2000/2560/3200), `auto('format')` en `quality(85)`.
   - **(b)** Laat Astro remote images verwerken (`image.remotePatterns` voor `cdn.sanity.io`).
   - Neem de `sizes`-waarden per component over: die bepalen de scherpte. Gebruik de hotspot voor `object-position`; die staat nu per foto vast via de prop `position`.
3. **Merkelementen blijven code.** Laat logo, ratje, bladeren en de korreltexturen in de repo staan: ze worden inline gezet en per instantie hergekleurd (`lib/svg.ts`) en horen niet in het CMS. Lettertypen blijven lokaal in `public/fonts/`.
4. **PDF-menukaarten.** Bewaar ze als Sanity file asset en link naar `asset->url`. Houd bestanden klein (zie §7), want bezoekers openen ze vaak op mobiel. Overweeg op termijn een HTML-menukaart; dat is beter voor SEO en toegankelijkheid.
5. **Lege velden.** De regel "leeg veld = niet tonen" moet blijven werken. Maak verplichte velden in Sanity verplicht en laat de rest optioneel, met dezelfde conditionele rendering.
6. **SEO en JSON-LD.** `Base.astro` bouwt canonical, OG en de `Restaurant`-JSON-LD uit de config. Voed dit vanuit `siteSettings` en `openingHours`. Genereer `sitemap.xml` liever met `@astrojs/sitemap` zodra er meer pagina's komen.
7. **Meer pagina's.** Nu is er één pagina met ankernavigatie. Komen er losse pagina's (bijvoorbeeld een HTML-menukaart, events of groepen), maak dan de navigatie-items in `Header.astro` beheerbaar. Pas ook de ankerlinks aan naar `/#menukaart` enzovoort.
8. **Reserveren.** Blijft een externe link (SevenRooms). Wordt het een embed, plak de officiële snippet in `ReservationEmbed.astro` en zet `mode` op `'embed'`. Controleer dan de cookie- en privacyimpact van het script van derden.
9. **Toegankelijkheid en animatie.** Behoud `motion.ts` en de `.js`-class-aanpak. Voeg geen animatielibrary toe als dat niet nodig is: het huidige gedrag zit volledig in deze ±2 KB.
