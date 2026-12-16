# House of MAVI · websiteconcept (developer handover)

Dit is de volledige, originele broncode van het websiteconcept van House of MAVI. Precies deze code draait als het Claude Artifact; er is niets opnieuw ontworpen of omgezet. House of MAVI is een B2B-merk voor indoor en outdoor meubelen in een verfijnde mediterrane stijl, voor tuincentra, meubelzaken, interieurontwerpers en exterieurontwerpers. Het concept is de visuele en functionele referentie voor de definitieve website in **Astro + Sanity CMS**.

> **Belangrijk.** Alle beelden zijn tijdelijk en met AI gegenereerd. Alle productdata, verkooppunten, namen en adressen zijn voorbeelddata. Formulieren, de dealerlogin, de kaart en de taalschakelaar zijn gesimuleerd. Gebruik niets hiervan als echte House of MAVI content.

---

## 1. Technische stack

| Onderdeel | Keuze |
|---|---|
| Build tool / dev server | [Vite 6](https://vitejs.dev/), multi-page (`vite.config.js`) |
| Taal | Vanilla JavaScript (ES modules). **Geen** React, TypeScript of Tailwind |
| Styling | Eén handgeschreven stylesheet: `src/styles/main.css` (CSS custom properties, geen preprocessor) |
| Animatie | [GSAP 3](https://gsap.com/) + ScrollTrigger, aangevuld met CSS-transities |
| Lettertype | Manrope (variabel), lokaal via `@fontsource-variable/manrope` |
| Templating | Kleine Vite-plugin in `vite.config.js` die `<!-- include:header -->` en `<!-- include:footer -->` vervangt door `partials/*.html` |
| Data | Statische voorbeelddata in `src/js/data.js` |
| Opslag (demo) | `localStorage` voor de interesselijst, `sessionStorage` voor kleine voorkeuren |
| Runtime | Node.js 18 of hoger (getest met Node 22 en npm 10) |

Dependencies (zie `package.json`, versies vastgelegd in `package-lock.json`):

- `gsap` `^3.15.1`
- `@fontsource-variable/manrope` `^5.3.2`
- `vite` `^6.4.6` (dev)

## 2. Projectstructuur

```
house-of-mavi-website/
├─ index.html              Homepage
├─ indoor.html             Collectiepagina Indoor
├─ outdoor.html            Collectiepagina Outdoor
├─ product.html            Productdetailpagina (?id=<product-id>)
├─ inspiratie.html         Inspiratie / settings met hotspots
├─ over.html               Over House of MAVI
├─ samenwerken.html        Samenwerken, doelgroepen, showroomafspraak
├─ verkooppunten.html      Store locator
├─ dealer.html             Dealerlogin (gesimuleerd)
├─ partials/
│  ├─ header.html          Topbalk, header, mega menu's, mobiel menu
│  └─ footer.html          Footer-CTA, footer, interesselijst-lade, aanvraagdialoog, toast, conceptknop
├─ src/
│  ├─ js/
│  │  ├─ main.js           Entry: fonts + CSS, layout, interesselijst, pagina-module, motion
│  │  ├─ data.js           Producten, collecties, categorieën, afwerkingen, scènes, dealers
│  │  ├─ layout.js         Header, mega menu, mobiel menu, concept-notities, paginaovergangen
│  │  ├─ components.js     Productkaart, hotspots, rail (slider), toast, escape-helper
│  │  ├─ inquiry.js        Interesselijst, lade, aanvraagdialoog, formuliervalidatie
│  │  ├─ motion.js         GSAP-animaties (declaratief via data-attributen)
│  │  └─ pages/            Eén module per pagina (op basis van <body data-page="…">)
│  │     ├─ home.js  collection.js  product.js  inspiratie.js
│  │     ├─ samenwerken.js  verkooppunten.js  dealer.js
│  └─ styles/
│     └─ main.css          Alle stijlen: tokens → basis → componenten → secties → pagina's → responsive
├─ public/
│  ├─ favicon.svg
│  └─ images/              Tijdelijke beelden (WebP, groot en -sm) + europe-mask.svg (kaart)
├─ vite.config.js          Multi-page config, partials-plugin, relatieve base
├─ package.json
└─ package-lock.json
```

**Hoe een pagina opstart.** Elke pagina heeft `<body data-page="…">`. `src/js/main.js` laadt de fonts en CSS, start de gedeelde onderdelen (header, menu's, interesselijst) en importeert dan dynamisch `src/js/pages/<data-page>.js`. Daarna start `initMotion()`.

## 3. Lokaal installeren en starten

```bash
npm install
npm run dev
```

Open daarna http://localhost:5173.

| Script | Wat het doet |
|---|---|
| `npm run dev` | Ontwikkelserver met hot reload |
| `npm run build` | Productiebuild naar `/dist` |
| `npm run preview` | Productiebuild lokaal bekijken (http://localhost:4173) |

Opmerkingen:

- Open de HTML-bestanden **niet** direct vanaf schijf (`file://`). Browsers laden ES-modules dan niet. Gebruik altijd `npm run dev` of `npm run preview`.
- De build gebruikt relatieve paden (`base: './'`). De map `/dist` werkt daardoor op elke webserver en in elke submap.
- Tip: klik linksonder op **Concept · notities tonen**. Op elke pagina verschijnen dan korte toelichtingen voor de developer (`data-note`-attributen).

## 4. Pagina's en componenten

### Pagina's

| Pagina | Inhoud en functionaliteit |
|---|---|
| **Home** (`index.html`, `home.js`) | Hero met regelanimatie; intro-statement met inline beeld en overlappende beelden; Indoor/Outdoor-werelden met categorielinks; uitgelichte producten in een rail met collectiefilter (Alle/Kayu/Rupa/Rami); vakmanschap & oorsprong (3 stappen); inspiratiescène met hotspots; doelgroeplijst met cursorbeeld (alleen bij hover-apparaten); belofte-grid; showroom-CTA met parallax |
| **Indoor / Outdoor** (`collection.js`) | Hero, Indoor/Outdoor-wissel, categorietegels met aantallen, filterlade (categorie, collectie, materiaal, afwerking) met live aantallen, actieve filterchips, sortering, filters in de URL (`?cat=…&coll=…`), sfeertegel en citaattegel in het raster, lege staat, collectieverhalen |
| **Product** (`product.js`, `?id=`) | Galerij met thumbnails, pijlen, toetsenbord, swipe en zoom met de muis; afwerking-swatches (CSS-filter, gesimuleerd) en stof-swatches; knoppen *Vraag informatie aan*, *Bekijk in de showroom* en *Op interesselijst*; accordeons met maten (met tekening), specificaties en downloads (demo); collectieverhaal; rail "Maak de setting compleet"; dealerband |
| **Inspiratie** (`inspiratie.js`) | Filter (alles/buiten/binnen/lounge/dining), settings met hotspots, kleurpalet, productlijst die meelicht met de hotspots, lookbookband |
| **Over** (`over.html`, geen eigen JS) | Split-hero, citaat, visie binnen/buiten, mensen (placeholders), vakmanschap in Indonesië, materialen, werkwijze |
| **Samenwerken** (`samenwerken.js`) | Doelgroeptabs (ARIA, pijltoetsen, voorselectie vanaf de homepage), stappenplan met scroll-balk, wat u kunt verwachten, **showroomafspraak in 3 stappen** (per-stap validatie, voortgang, samenvatting, producten uit `?product=` en de interesselijst), lookbook aanvragen, FAQ |
| **Verkooppunten** (`verkooppunten.js`) | Zoeken, filter op type, lijst, gestileerde Europa-kaart (dot-pattern + SVG-mask) met pins en infokaart |
| **Dealerlogin** (`dealer.js`) | Split-screen login met validatie en een demomelding (portaal is een vervolgfase) |

### Gedeelde componenten

| Component | Waar | Toelichting |
|---|---|---|
| Header + topbalk | `partials/header.html`, `layout.js` | Transparant over de hero, daarna solide; verbergt bij naar beneden scrollen en komt terug bij omhoog scrollen |
| Mega menu (Indoor/Outdoor) | `partials/header.html`, `layout.js` | Hover met vertraging, toetsenbord, Escape; categorieën en aantallen komen uit `data.js` |
| Mobiel menu | `partials/header.html`, `layout.js` | Volledig scherm, clip-path-overgang, `<details>`-groepen |
| Productkaart `.pcard` | `components.js` → `productCard()` | Productbeeld gaat bij hover over in sfeerbeeld (clip-path), knop voor de interesselijst, swatches |
| Rail / slider | `components.js` → `initRail()` | Pijlen, slepen met snap, pijltoetsen, voortgangsbalk |
| Hotspots | `components.js` → `mountHotspots()` | Pins op percentages met productkaartje |
| Interesselijst + lade | `inquiry.js`, `partials/footer.html` | B2B-alternatief voor een winkelwagen; `localStorage`-sleutel `mavi-list` |
| Aanvraagdialoog | `inquiry.js`, `partials/footer.html` | `<dialog>` met validatie (`validate()`), gesimuleerd verzenden |
| Toast | `components.js` → `toast()` | Korte bevestigingen |
| Concept-notities | `layout.js`, `data-note` | Developer-annotaties, aan/uit via de knop linksonder |

## 5. Animaties en animatielibraries

**Library:** GSAP 3.15 met de ScrollTrigger-plugin (`src/js/motion.js`). De rest is CSS (transities, `clip-path`, keyframes).

Het motion-systeem is **declaratief**: een template hoeft alleen data-attributen mee te geven.

| Attribuut | Effect |
|---|---|
| `data-reveal` | Fade met lichte beweging omhoog bij in beeld komen (gebatcht met `ScrollTrigger.batch`) |
| `data-mask` | Beeld onthult van onder naar boven (`clip-path`), het beeld schaalt van 1.18 terug naar 1 |
| `data-lines` | Koppen schuiven per regel omhoog; markup `<span class="line"><span>…</span></span>` |
| `data-lines="load"` | Idem, direct bij het laden (hero) |
| `data-parallax="N"` | Lichte parallax in `yPercent` (alleen grote sfeerbeelden) |
| `data-bar` | Lijn die meegroeit met de scroll (stappenplan) |

Verder in CSS/JS:

- Hero-beeld schaalt bij laden zacht terug.
- Hover-overgang van product- naar sfeerbeeld op productkaarten.
- Sliding fill op knoppen en een schuivende pijl bij links.
- Paginaovergang: korte fade-out (260 ms) bij interne links, fade-in bij laden.
- Mega menu, mobiel menu, lade, dialoog en toasts met CSS-transities.
- Cursorbeeld bij de doelgroeplijst op de homepage (alleen bij `hover: hover`).

**Uitgangspunten:** geen scroll-hijacking, geen loader, geen zware parallax.

**Toegankelijkheid:** een inline script in de `<head>` zet de klasse `js` en, als de bezoeker geen verminderde beweging vraagt, de klasse `motion`. Verborgen beginstanden gelden alleen onder `.js.motion`. Met `prefers-reduced-motion` of zonder JavaScript is alle inhoud direct zichtbaar.

## 6. Lettertypen, kleuren, spacing en designprincipes

### Typografie

- **Manrope** (variabel lettertype, lokaal meegeleverd via npm, licentie SIL OFL 1.1).
- **Titels:** Manrope **Bold (700)** in hoofdletters (`.display` en titelklassen), letter-spacing ±0 tot 0.04em, line-height 1.0–1.2.
- **Lopende tekst:** Manrope **Regular (400)**, 16 px, line-height 1.65. Intro-alinea's (`.lead`) zijn 18–21 px.
- **Citaten** (`.big-quote`, citaattegel): Regular, zonder hoofdletters.
- In de CSS heten de fontvariabelen nog `--serif` (titels) en `--sans` (tekst); beide wijzen nu naar Manrope.

Titelschaal (fluid met `clamp()`):

| Klasse | Grootte |
|---|---|
| `.display--xxl` | 38 → 98 px |
| `.display--xl` | 32 → 68 px |
| `.display--l` | 26 → 48 px |
| `.display--m` | 21 → 30 px |
| `.display--s` | 17 → 20 px |
| `.hero__title` | 36 → 84 px |

### Kleuren (`:root` in `main.css`)

| Token | Waarde | Gebruik |
|---|---|---|
| `--kalk` | `#f4efe7` | Hoofdachtergrond |
| `--kalk-2` | `#efe8dd` | Alternatieve sectie |
| `--zand` | `#e7ddcd` | Zandkleurige secties, beeldachtergrond |
| `--card` | `#e2d9c9` | Kaarten |
| `--linnen` | `#d6c8b2` | Accenten op donker |
| `--steen` | `#b9a88e` | Lijnen, details |
| `--teak` | `#8b5e3c` | Warm accent (nummers, focus, knop-hover) |
| `--terra` | `#a8603f` | Spaarzaam accent (actieve pin) |
| `--olijf` | `#3f4236` | Donkere secties |
| `--nacht` | `#24211c` | Tekst, donkerste vlakken, footer |
| `--ink-2` / `--ink-3` | `#5a5348` / `#8a8173` | Secundaire tekst |

### Spacing en layout

- Paginapadding `--pad`: `clamp(20px, 4vw, 64px)`. Maximale contentbreedte `--max`: 1520 px.
- Sectiepadding `.section`: `clamp(80px, 11vw, 180px)`; `.section--tight`: `clamp(56px, 7vw, 110px)`.
- Headerhoogte `--header-h`: 76 px (64 px op mobiel).
- Easing: `--ease` `cubic-bezier(0.22, 1, 0.36, 1)` en `--ease-in-out` `cubic-bezier(0.65, 0, 0.35, 1)`.
- Breakpoints: 1180 px, 900 px en 520 px, plus `(hover: none)` en `(prefers-reduced-motion: reduce)`.

### Designprincipes

1. **Sfeer boven product.** Producten worden altijd in een setting getoond (productbeeld → sfeerbeeld, scènes met hotspots).
2. **Elke sectie een eigen ritme.** Typografisch statement, beeldvullende splitsing, rail, donkere sectie, interactieve scène, lijst met hover-beeld.
3. **B2B overal.** Topbalk "Uitsluitend voor zakelijke partners", showroom-CTA in de header, interesselijst in plaats van winkelwagen, geen prijzen of checkout.
4. **Rust en ruimte.** Veel witruimte, warme natuurlijke kleuren, geen mediterrane clichés.
5. **Toegankelijk.** Skiplink, zichtbare focus, ARIA-tabs, toetsenbordbediening, Escape sluit lades en dialogen.

## 7. Ontbrekende bestanden en externe afhankelijkheden

**Gecontroleerd:**

- Er zijn **geen** externe URLs, CDN's, API's of afhankelijkheden van de Claude-omgeving.
- Alle beelden, het lettertype en het kaartmasker staan lokaal in het project (of komen via npm).
- Er staan **geen** API-sleutels, wachtwoorden of tokens in het project.
- In `index.html` staat een `<meta name="claude:search">`-tag. Die wordt alleen door de Claude-artifactviewer gebruikt, heeft geen invloed op de site en kan veilig weg.

**Niet meegeleverd** (bewust):

- `node_modules/`: wordt opnieuw geïnstalleerd met `npm install`.
- `dist/`: wordt gemaakt met `npm run build`.

**Nog aan te leveren voor de echte website:**

- **Fotografie:** eigen product-, sfeer- en productiefotografie. De huidige beelden in `public/images/` zijn tijdelijk, met AI gegenereerd (via Magnific) en geen echte House of MAVI producten of productieplaatsen. Vervang ze vóór livegang; controleer de gebruiksvoorwaarden als je ze tijdelijk wilt laten staan.
- **Productdata:** namen, maten, materialen, afwerkingen, stoffen en downloads (productbladen, onderhoud).
- **Content:** namen, rollen en portretten van de eigenaren (nu `[Naam]`/`[Rol]`), showroomadres, openingstijden, telefoon en e-mail (nu tussen `[ ]`).
- **Integraties:** formulierafhandeling (e-mail/CRM), kaart (bijv. Mapbox of Google Maps), dealerportaal met Silvasoft, meertaligheid (NL/EN/DE).
- **Juridisch:** privacyverklaring, cookiemelding, algemene voorwaarden.

**Licenties van gebruikte pakketten:**

- **GSAP:** standaard "no charge"-licentie van GSAP (gsap.com/standard-license); gratis, ook voor commercieel gebruik.
- **Manrope:** SIL Open Font License 1.1.

## 8. Aandachtspunten voor Astro + Sanity CMS

### Structuur in Astro

| Concept | Astro |
|---|---|
| `partials/header.html`, `partials/footer.html` | `src/components/Header.astro`, `Footer.astro` in een `src/layouts/BaseLayout.astro` (inclusief het inline `js`/`motion`-script in `<head>`) |
| `index.html`, `over.html`, … | `src/pages/index.astro`, `over.astro`, `samenwerken.astro`, `inspiratie.astro`, `verkooppunten.astro`, `dealer.astro` |
| `indoor.html` / `outdoor.html` | Eén template, bijv. `src/pages/[world]/index.astro` met `getStaticPaths()` voor `indoor` en `outdoor` |
| `product.html?id=…` | `src/pages/producten/[slug].astro`; statisch gegenereerd uit Sanity in plaats van client-side gerenderd |
| `src/styles/main.css` | Globaal importeren in de layout; kan later per component opgesplitst worden. Tokens behouden als CSS custom properties |
| `src/js/motion.js` | Ongewijzigd als `<script>` in de layout; de data-attributen werken op server-gerenderde HTML |
| Interactieve onderdelen | Filters, galerij, rail, hotspots, interesselijst, boekingsformulier: als `<script>` per component of als kleine islands. Een framework is niet nodig |

### Aandachtspunten bij de migratie

- **Client-side naar server-side rendering.** Nu rendert JavaScript product- en collectiepagina's uit `data.js` (`product.js`, `collection.js`). Render die in Astro op de server uit Sanity-data. Behoud dezelfde HTML-structuur en klassen, dan blijven CSS en animaties werken. De markup staat in de template-strings in `components.js` (`productCard`) en in de page-modules.
- **Filters en URL's.** Filters staan nu in de querystring (`?cat=…&coll=…&mat=…&fin=…`). Behoud dat voor deelbare links. Kies bewust of filteren client-side blijft (snel, weinig producten) of via aparte pagina's per categorie (beter voor SEO).
- **Paginaovergang.** `layout.js` doet een eigen fade bij interne links. Bij gebruik van Astro View Transitions moet die vervangen worden, en moeten `initMotion()`/ScrollTrigger na elke navigatie opnieuw starten (`astro:page-load`).
- **Afwerkingen.** De swatches kleuren nu de foto met een CSS-filter (alleen visualisatie). In productie: echte foto per afwerking uit Sanity.
- **Beelden.** Gebruik de Sanity image pipeline (`@sanity/image-url`) of Astro `<Image>` voor `srcset`. Nu zijn er twee formaten (`.webp` en `-sm.webp`).
- **Formulieren.** Aanvraag, showroomafspraak en lookbook zijn gesimuleerd. Koppel ze via een Astro API-route of serverless function aan e-mail of CRM, met spam-bescherming. De validatielogica (`validate()` in `inquiry.js`) is herbruikbaar.
- **Interesselijst.** Blijft client-side (`localStorage`), maar verwijst naar product-ID's. Gebruik in Sanity stabiele slugs als ID.
- **Header-state.** De header is transparant over een hero (`body.has-hero`). Geef dat door als layout-prop.
- **Meertaligheid.** Plan i18n vanaf het begin: Astro i18n-routing (`/nl`, `/en`, `/de`) en vertaalbare velden in Sanity.
- **Store locator.** Dealers als Sanity-documenten met coördinaten; vervang de gestileerde kaart door een echte kaart (de huidige x/y-percentages gelden alleen voor het SVG-masker).
- **Dealerportaal.** Valt buiten de publieke site; nu alleen een ingang. Koppeling met Silvasoft in een latere fase.

### Voorgestelde Sanity-schema's

Afgeleid van `src/js/data.js`:

- **`product`**: naam, slug, collectie (referentie), werelden (`indoor`/`outdoor`), categorie (referentie), materialen, korte omschrijving, maten (key/value), specificaties (key/value), afwerkingen (referenties), stoffen (referenties), productbeeld, sfeerbeeld, galerij, downloads (bestanden), uitgelicht (boolean).
- **`collection`**: naam, slug, ondertitel, verhaal, beeld.
- **`category`**: label, slug, beeld.
- **`finish`** / **`fabric`**: naam, swatchkleur, eventueel beeld.
- **`scene`** (inspiratie): titel, slug, tekst, tags (binnen/buiten/lounge/dining), beeld, palet (kleuren), hotspots (array van `{ product → referentie, x %, y %}`).
- **`dealer`**: naam, type, plaats, land, adres, coördinaten, contact.
- **`audience`** (doelgroepen), **`faq`**, **`siteSettings`** (topbalktekst, contactgegevens, showroom, footer).
- **Pagina's**: homepage en Over/Samenwerken als singleton-documenten met secties, of als page builder met blokken die de bestaande secties volgen.
