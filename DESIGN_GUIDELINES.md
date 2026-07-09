# Design Guidelines — J. Visser Stenenwebshop.nl

Dit document legt de visuele huisstijl van **J. Visser / stenenwebshop.nl** vast, gebaseerd op de huidige live website (screenshots van homepage en productpagina). Waarden gemarkeerd als *"geschat"* zijn visueel afgeleid uit screenshots — de sessie kon stenenwebshop.nl niet rechtstreeks bereiken (netwerkpolicy blokkeert uitgaande verzoeken), dus deze hex-codes zijn zo dicht mogelijk benaderd maar niet 1-op-1 uit de CSS gehaald. Verifieer ze met de browser-devtools (kleurenpicker op het element) of de originele brand-assets voordat je ze als pixel-exacte waarden gebruikt, en werk dit bestand daarna bij.

## 1. Merk

- **Bedrijfsnaam:** J. Visser
- **Website / merknaam:** stenenwebshop.nl
- **Branche:** verkoop van klinkers, kasseien, tegels, grind/split, beton en opsluitbanden
- **Tone of voice:** praktisch, vakkundig, no-nonsense — Nederlandse vakhandel-stijl. Nadruk op ervaring ("Ruim 20 jaar ervaring"), assortiment, persoonlijk advies en snelle levering.

## 2. Logo

- **Opbouw:** "J. VISSER" in witte, vette hoofdletters op de header, met daarboven vier vierkanten in een grijswaarden-verloop (donkergrijs → wit, van links naar rechts). Deze vierkanten verwijzen visueel naar het productassortiment (klinkers/stenen). Direct daaronder staat de subtekst "STENENWEBSHOP.NL" in wit, kleiner, met duidelijke letterspacing (tracking) en een lichter lettergewicht dan de hoofdnaam.
- **Gebruik:** het logo is ontworpen voor gebruik op de donkere antraciet header-achtergrond (zie §3) — daar blijft het wit goed leesbaar. Gebruik geen andere kleurvariant zonder deze te laten aansluiten op het grijswaarden-concept van de vierkanten.
- **Witruimte:** houd rondom het logo een duidelijke vrije marge aan (geen navigatie-elementen of tekst die het logo raken). Neem de exacte marge over uit de brand-assets zodra beschikbaar; als vuistregel: minimaal de hoogte van één van de vier logo-vierkanten aan elke zijde.
- **Niet doen:** het logo uitrekken/vervormen, de vierkanten een andere kleur geven dan het grijswaarden-verloop, of het logo op een lichte achtergrond plaatsen zonder aanpassing (wit op wit is onleesbaar).

## 3. Kleurenpalet

### Primair

| Kleur | Gebruik | Hex (geschat) |
|---|---|---|
| Antraciet (donker) | Header-achtergrond, donker uiteinde van de gradient | `#2B2B2B` |
| Middengrijs | Header-achtergrond, licht uiteinde van de gradient | `#6B6B6B` |
| Merkgroen | CTA-knoppen ("Bestellen", "Toevoegen aan winkelwagen"), prijzen, vinkjes | `#4C7A1E` |
| Wit | Achtergrond productpagina's, logotekst, knoptekst | `#FFFFFF` |

De header gebruikt een diagonale/horizontale gradient van Antraciet naar Middengrijs (donker linksboven, lichter naar rechts/onder).

### Secundair / neutraal

| Kleur | Gebruik | Hex (geschat) |
|---|---|---|
| Lichtgrijs (pagina-achtergrond) | Achtergrond onder de header, rond productcategorieën | `#D9D9D9` |
| Lichtgrijs (infovlak) | Achtergrondvlak van blokken zoals "De voordelen" | `#EFEFEF` |
| Donkergrijze tekst | Body-tekst, categorietitels | `#333333` |
| Grijze rand | Randen van invoervelden (bv. aantal-selector) | `#CCCCCC` |

### Accent

| Kleur | Gebruik | Hex (geschat) |
|---|---|---|
| Helder groen | Ronde badge rechtsboven in de header (vermoedelijk chat-/support-widget) | `#39B54A` |

> Let op: de heldere accentgroen hoort mogelijk bij een third-party widget (bv. chat) en is niet per se een kernmerkkleur — neem 'm niet zomaar over in nieuwe merkuitingen zonder dit te bevestigen.

**Regel:** gebruik geen andere groentinten dan het merkgroen voor CTA's, prijzen en bevestigingselementen (vinkjes) — dit groen is het meest consistente herkenningspunt van de site.

## 4. Typografie

- **Lettertype:** schreefloos (sans-serif), modern en strak — visueel vergelijkbaar met Helvetica/Arial/Roboto. Bevestig het exacte font-family via de CSS/devtools voor 100% zekerheid; vul hieronder aan zodra bekend.
- **Merknaam "J. VISSER":** vet, hoofdletters, groot.
- **Subtekst "STENENWEBSHOP.NL":** regular tot medium gewicht, hoofdletters, ruime letterspacing, kleiner formaat.
- **Navigatie:** vet, wit op donkere achtergrond; actieve pagina krijgt een onderstreping (zie "Home" in de header).
- **Productprijzen:** vet, groen, opvallend groot (bv. "€5.35").
- **Categorie-/producttitels:** regular tot medium gewicht, donkergrijs, gecentreerd.
- **Body-tekst:** regular gewicht, donkergrijs (`#333333`) op wit of lichtgrijs.
- **Linkstijl:** onderstreept, zelfde donkergrijze kleur als de omliggende tekst (geen blauwe linkkleur) — bv. de categorielinks "6x20x100, Beton, Opsluitbanden".

## 5. Buttons / CTA's

- **Vorm:** rechthoekig met licht afgeronde hoeken (geschat ~2–4px radius).
- **Achtergrond:** merkgroen (`#4C7A1E`, geschat).
- **Tekst:** wit, vet, gecentreerd.
- **Voorbeelden:** "Bestellen" (op categoriekaarten), "Toevoegen aan winkelwagen" (op productpagina's).
- **Consistentie:** alle primaire acties (bestellen, toevoegen) gebruiken dezelfde groene knopstijl — geen afwijkende kleuren voor primaire CTA's.

## 6. Layout & witruimte

- **Header:** volle breedte, donkere gradient-balk (antraciet → middengrijs). Logo linksboven, hoofdnavigatie + winkelwagen-status rechtsboven, verticaal gecentreerd.
- **Content-achtergrond:** lichtgrijs (`#D9D9D9`) direct onder de header, met daarop witte/foto-kaarten voor productcategorieën.
- **Productcategorie-grid:** 4 kolommen op desktop (Klinkers, Kasseien, Tegels, Grind/Split), elk met: vierkante/rechthoekige sfeerfoto → gecentreerde titel → gecentreerde groene knop. Gelijke breedte en gelijke verticale ruimte tussen de elementen per kolom.
- **Infoblokken** (bv. "De voordelen"): lichtgrijs vlak (`#EFEFEF`), ruime interne padding, vetgedrukte titel gevolgd door een checklist met groene vinkjes en donkergrijze tekst per regel.
- **Productdetailpagina:** witte achtergrond (`#FFFFFF`), productfoto links, prijs + bestelinformatie rechts. Prijs staat prominent bovenaan in groen, direct gevolgd door de aantal-selector en de groene actie-knop.
- **Witruimte:** genereuze ruimte tussen secties (koptekst, productgrid, infoblokken) — de site voelt open en niet vol; vermijd het opeenstapelen van elementen zonder marge.

## 7. Iconografie

- Simpele, minimalistische lijniconen in wit (op donkere achtergrond) of groen/grijs (op lichte achtergrond):
  - Tasje/hangslot-icoon voor winkelwagen (header)
  - Vergrootglas voor productfoto-zoom
  - Rond groen vinkje voor de voordelenlijst
- Iconen zijn functioneel en sober — geen decoratieve of gedetailleerde illustraties.

## 8. Fotostijl

- **Sfeerfoto's:** afgewerkte tuinen, opritten en terrassen met de stenen/klinkers in gebruik, in natuurlijk daglicht — laten het eindresultaat bij de klant thuis zien.
- **Materiaal-detailfoto's:** grind/split-soorten in vlakverdeling, van bovenaf gefotografeerd, om textuur en kleurverschil tussen varianten te tonen.
- **Losse productfoto's:** op effen witte achtergrond, product vrijstaand, voor gebruik op productpagina's (bv. opsluitband).

## 9. Openstaande punten

Vul aan zodra beschikbaar (via devtools, brand-assets, of toegang tot de broncode van de site):

- [ ] Pixel-exacte hex-codes bevestigen voor: header-gradient (begin/eind), merkgroen, accentgroen, lichtgrijze achtergronden
- [ ] Exacte font-family + fallback-stack
- [ ] Exacte button-border-radius en padding
- [ ] Exacte marges rond het logo
- [ ] Logo-bestand (SVG/PNG) met transparante achtergrond, incl. lichte-achtergrond-variant indien die bestaat
