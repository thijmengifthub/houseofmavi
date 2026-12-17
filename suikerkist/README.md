# Suikerkist: website

One-page website voor **Suikerkist**, Urban Grand Café op de Havermarkt in Breda.
Gebouwd met [Astro](https://astro.build) (statische HTML + CSS, ±2 KB JavaScript), zonder CMS en zonder externe afhankelijkheden in de browser.

---

## Snel starten

Vereist: **Node.js 18.20.8 of hoger** (20 of 22 LTS aanbevolen).

```bash
npm install
```

```bash
npm run dev
```

De site draait nu op http://localhost:4321. In dev-modus zie je op plekken waar nog configuratie ontbreekt een rode, gestippelde hint (die verschijnt nooit op de live site).

```bash
npm run build
```

Draait eerst `astro check` (types en templates) en bouwt daarna naar `dist/`. Die map kan op elke statische host (Netlify, Vercel, Cloudflare Pages, een gewone webserver).

```bash
npm run preview
```

Bekijk de productiebuild lokaal op http://localhost:4321.

> De eerste build duurt ±1 minuut, omdat alle foto's dan in WebP en JPEG op meerdere formaten worden gegenereerd. Daarna gebruikt Astro een cache.

---

## Links en reserveringstool aanpassen

**Alles staat in één bestand: [`src/config/site.ts`](src/config/site.ts).**
Een leeg veld (`''` of `[]`) wordt op de site niet getoond, zodat er nooit lege of kapotte links ontstaan.

| Wat | Veld | Opmerking |
| --- | --- | --- |
| Domein (canonical, Open Graph) | `site.url` | Controleer het definitieve domein. Pas ook `public/robots.txt` en `public/sitemap.xml` aan. |
| Reserveren | `reservation` | Zie hieronder. |
| Menukaarten (PDF) | `menus` | Bestanden staan in `public/menukaart/`. |
| Werken-bij-website | `careers.url` | De knop "Bekijk de vacatures" verschijnt zodra dit is ingevuld. |
| Adres, telefoon, e-mail, routelink | `contact` | |
| Openingstijden | `openingHours` | Bijv. `{ days: 'Ma t/m do', hours: '10:00 – 00:00' }` |
| Social media | `socials` | Bijv. `{ label: 'Instagram', url: 'https://…' }` |

### Reserveringstool koppelen

Nu staat reserveren op **SevenRooms** in de stand `mode: 'link'`: elke "Reserveer"-knop opent de SevenRooms-boekingspagina in een nieuw tabblad. Overstappen naar een andere tool (bijv. Zenchef) doe je door `url` en `provider` te wijzigen, of door een van de andere standen te kiezen.

Alle "Reserveer"-knoppen (header, hero, sectie, footer, mobiele balk) lezen uit dezelfde config via [`src/components/ReserveButton.astro`](src/components/ReserveButton.astro). Er zijn drie standen:

1. **`mode: 'none'`**: knoppen scrollen naar de sectie `#reserveren`. Daar staan het telefoonnummer en/of e-mailadres uit `contact`, of anders de tekst "Online reserveren is binnenkort mogelijk."
2. **`mode: 'link'`** (huidige stand): vul bij `url` de boekingslink van de aanbieder in. Alle knoppen openen die link in een nieuw tabblad.
   ```ts
   export const reservation = { mode: 'link', url: 'https://…', provider: 'Zenchef', embedHeight: 720 };
   ```
3. **`mode: 'embed'`**: de module wordt in de sectie `#reserveren` geladen en alle knoppen scrollen ernaartoe.
   - Standaard als `<iframe>` met `url` (hoogte via `embedHeight`).
   - Levert de aanbieder een eigen script- of widget-snippet? Plak die in [`src/components/ReservationEmbed.astro`](src/components/ReservationEmbed.astro) in plaats van de iframe. Gebruik `<script is:inline src="…">` voor externe scripts.

### Menukaart vervangen

Overschrijf het bestand in `public/menukaart/` met dezelfde naam:

- `suikerkist-lunch.pdf`
- `suikerkist-diner.pdf`
- `suikerkist-drinks.pdf`

Houd PDF's klein voor mobiele bezoekers. De aangeleverde drankkaart was 83 MB en is verkleind naar 3,8 MB (afbeeldingen naar 200 dpi):

```bash
gs -q -dNOPAUSE -dBATCH -dSAFER -sDEVICE=pdfwrite -dCompatibilityLevel=1.6 \
   -dDetectDuplicateImages=true -dDownsampleColorImages=true -dColorImageResolution=200 \
   -dColorImageDownsampleType=/Bicubic -dAutoFilterColorImages=false -dColorImageFilter=/DCTEncode \
   -dJPEGQ=82 -sOutputFile=uit.pdf in.pdf
```

---

## Fotografie

- Bronfoto's ("masters") staan ongecomprimeerd in `src/assets/photos/`, in de hoogste resolutie die beschikbaar is. Comprimeer deze bestanden **niet** zelf.
- Bij de build maakt Astro daar automatisch **WebP + JPEG-fallback** van (kwaliteit 85) in breedtes van 640 tot 3200 px, nooit groter dan het origineel. Via `sizes` laadt een telefoon een klein bestand en een groot retina-scherm het scherpste bestand.
- AVIF is bewust uitgezet: bij deze kwaliteit werden de bestanden groter dan WebP zonder zichtbare winst.
- Foto's worden altijd geplaatst via [`src/components/Photo.astro`](src/components/Photo.astro) (lazy loading, `sizes`, juiste formaten). De hero-foto laadt met voorrang.

Een foto toevoegen of vervangen:

```bash
npm run optimize:photos -- pad/naar/originele-fotos
```

Dit zet alles in die map klaar in `src/assets/photos/` als hoogwaardige JPEG (kwaliteit 90, max. 3200 px). Gebruik altijd de originele camera- of fotograafbestanden. Importeer de foto daarna in het component, bijvoorbeeld:

```astro
import nieuweFoto from '../assets/photos/nieuwe-foto.jpg';
<Photo src={nieuweFoto} alt="Beschrijvende alt-tekst" sizes="(min-width: 900px) 40vw, 100vw" />
```

---

## Projectstructuur

```
suikerkist/
├── public/
│   ├── fonts/               Lettertypen als woff2 (subset Latin), lokaal gehost
│   ├── menukaart/           PDF-menukaarten (openen in nieuw tabblad)
│   ├── favicon.svg / -32.png / apple-touch-icon.png
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   └── optimize-photos.mjs  Originele foto's klaarzetten (max. 3200 px)
├── src/
│   ├── assets/
│   │   ├── photos/          Fotografie (hoge-resolutie masters)
│   │   ├── brand/           Logo, ratje, bladeren, tekeningen, gin-fles, texturen
│   │   └── fonts-source/    Originele lettertypebestanden (bron voor de woff2's)
│   ├── components/
│   │   ├── Header.astro       Navigatie + mobiel menu
│   │   ├── Hero.astro         Openingssectie
│   │   ├── Intro.astro        Introductie (redactioneel)
│   │   ├── Atmosphere.astro   Sfeerbeleving (twee rustige fotorijen)
│   │   ├── Band.astro         Lopende band met merkslogans
│   │   ├── Menu.astro         Menukaart (PDF-links)
│   │   ├── Reservation.astro  Reserveren
│   │   ├── ReservationEmbed.astro  Plek voor de officiële widget
│   │   ├── Careers.astro      Werken bij
│   │   ├── Footer.astro       Contact, openingstijden, socials
│   │   ├── MobileBar.astro    Vaste actiebalk op mobiel
│   │   ├── ReserveButton.astro  Alle reserveerknoppen
│   │   ├── Photo.astro        Responsive foto
│   │   └── Logo.astro         Inline logo
│   ├── config/site.ts       ← CENTRALE CONFIGURATIE
│   ├── layouts/Base.astro   <head>, SEO, Open Graph, structured data
│   ├── lib/svg.ts           Hulpfunctie voor inline SVG's
│   ├── pages/index.astro    De pagina (volgorde van de secties)
│   ├── scripts/motion.ts    Animaties en interactie
│   └── styles/global.css    Design tokens, typografie, knoppen, animatie-basis
├── astro.config.mjs
├── package.json / package-lock.json
└── tsconfig.json
```

---

## Huisstijl in code

**Kleuren** (`src/styles/global.css`, uit "Suikerkist Kleurcodes 2024"):

| Token | Hex | Gebruik |
| --- | --- | --- |
| `--sk-ink` | `#1e1e1c` | Basis, achtergrond |
| `--sk-gold` | `#d6be6c` | Accent, knoppen, koppen |
| `--sk-green` | `#688a5a` | Secties menukaart / werken bij |
| `--sk-leaf`, `--sk-leaf-deep` | `#75955b`, `#617b4b` | Uit de bladeren |
| `--sk-red` | `#e94a33` | Uit het hartje van het ratje, spaarzaam |
| `--sk-cream` | `#f1ebdd` | Tekst op donker |

**Lettertypen** (lokaal, `public/fonts/`):

| Font | Gebruik |
| --- | --- |
| Big Noodle Titling | Koppen, knoppen, navigatie |
| Bahnschrift (variabel: gewicht + breedte) | Lopende tekst, labels |
| Lobster 1.4 | Script-accenten ("borrel", "Dit is Suikerkist.", menunamen) |
| Prequel | Geregistreerd als `--font-accent`, momenteel niet zichtbaar gebruikt |

**Merkelementen:** logo (2022), ratje met hartje, twee groene bladeren, lijntekeningen (fles, glas, karaf, Blond-glas), gin-fles en de groene en zwarte korrelachtergrond. De zware SVG-bestanden met ingesloten bitmaps zijn omgezet naar geoptimaliseerde PNG/WebP/JPG.

---

## Animaties

Alles staat in [`src/scripts/motion.ts`](src/scripts/motion.ts) en `global.css`:

- **Reveals** met `data-reveal` (korte fade-up), `data-reveal="photo"` (rustige fade voor foto's) en `data-lines` (koppen regel voor regel).
- Bewust **geen parallax en geen zoom** op foto's: dat oogt rustiger en houdt de fotografie scherp.
- De hero-foto fadet eenmalig in. De band loopt langzaam en pauzeert bij hover.
- In de hero toont een klein script "Vandaag open …" op basis van `openingHours` in de config.
- Geen scroll-hijacking en geen laadanimatie. Bij **prefers-reduced-motion** staat alle beweging uit.
- Zonder JavaScript is alle inhoud direct zichtbaar (de `.js`-class wordt pas door script gezet).

---

## Toegankelijkheid en SEO

- Semantische HTML (`header`, `main`, `section` met `aria-labelledby`, `nav`, `footer`, `address`), één `h1`.
- Skip-link, zichtbare focusstijlen, toetsenbord-bedienbaar mobiel menu (Esc sluit).
- Alt-teksten op alle foto's. Decoratieve elementen hebben `aria-hidden`.
- Externe links en PDF's melden aan screenreaders dat ze in een nieuw tabblad openen.
- Meta description, canonical, Open Graph en Twitter-card (afbeelding 1200×630 wordt automatisch gemaakt), `theme-color`, favicon en schema.org `Restaurant` (alleen met ingevulde gegevens).

---

## Nog aan te leveren

Reservering (SevenRooms), werken-bij-link, adres, telefoon, openingstijden en social media zijn ingevuld in `src/config/site.ts`. Nog open:

1. **E-mailadres** voor `contact.email` (optioneel; zonder e-mail wordt het gewoon niet getoond).
2. **Definitief domein** voor `site.url`, `robots.txt` en `sitemap.xml` (nu `https://www.suikerkist.nl`).
3. **Licenties lettertypen en beeld**, zie hieronder.

### Licenties: controleren vóór livegang

- **Bahnschrift** is een Microsoft-lettertype (meegeleverd met Windows). Webembedding valt doorgaans niet onder die licentie. Controleer dit, of neem een weblicentie.
- **Prequel Demo** is een demoversie ("All rights reserved"). Voor commercieel gebruik is een volledige licentie nodig. Dit font wordt op de site momenteel niet zichtbaar gebruikt.
- **Big Noodle Titling** (freeware) en **Lobster** (SIL Open Font License) mogen op het web worden gebruikt.
- **Ratje**: het bestand heet "Banksy_ratje". Controleer of het gebruik van dit beeld op de website binnen de rechten van Suikerkist valt.

Wil je een font vervangen? Zet een nieuwe `.woff2` in `public/fonts/` en pas de `@font-face` en de variabelen `--font-*` aan in `src/styles/global.css`.
