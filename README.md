# House of MAVI · websiteconcept

Een werkend, interactief prototype van de website van House of MAVI, een B2B-merk voor indoor en outdoor meubelen in een verfijnde mediterrane stijl. Het prototype is bedoeld als creatieve en functionele referentie voor de webdeveloper: het laat zien hoe het merk moet aanvoelen, hoe de catalogus werkt en hoe bezoekers in contact komen.

> Alle beelden zijn tijdelijk en met AI gegenereerd. Alle productdata, verkooppunten, adressen en namen zijn voorbeelddata. Niets hiervan mag als authentieke House of MAVI content gepubliceerd worden.

## Lokaal draaien

Vereist Node.js 18 of hoger.

```bash
npm install
npm run dev        # ontwikkelserver op http://localhost:5173
npm run build      # productiebuild in /dist
npm run preview    # productiebuild lokaal bekijken
```

Tip: klik linksonder op **Concept · notities tonen**. Op elke pagina verschijnen dan korte toelichtingen voor de developer: waarom een sectie zo is opgebouwd en wat er later gekoppeld moet worden.

## Pagina's

| Pagina | Bestand | Inhoud |
|---|---|---|
| Home | `index.html` | Hero, intro, Indoor & Outdoor, uitgelichte stukken, vakmanschap & oorsprong, inspiratie met hotspots, samenwerking per doelgroep, belofte, showroom-CTA |
| Indoor / Outdoor | `indoor.html`, `outdoor.html` | Collectiepagina met categorienavigatie, filters (categorie, collectie, materiaal, afwerking), sortering, sfeer- en citaattegels, collectieverhalen |
| Product | `product.html?id=…` | Galerij met zoom en swipe, afwerkingen en stoffen, informatie aanvragen, op de interesselijst, showroom, accordeons met maten, specificaties en downloads, collectieverhaal, "Maak de setting compleet" |
| Inspiratie | `inspiratie.html` | Settings met klikbare hotspots, kleurpalet en de producten per setting, filter op binnen, buiten, lounge en dining, lookbook |
| Over MAVI | `over.html` | Visie, mensen (placeholders), vakmanschap in Indonesië, materialen, werkwijze |
| Samenwerken | `samenwerken.html` | Per doelgroep (tuincentra, meubelzaken, interieur, exterieur), stappenplan, wat u kunt verwachten, **showroomafspraak in 3 stappen**, lookbook aanvragen, veelgestelde vragen |
| Verkooppunten | `verkooppunten.html` | Store locator met zoeken, filter op type, lijst en gestileerde kaart |
| Dealerlogin | `dealer.html` | Ingang naar het dealerportaal (gesimuleerd) |

## Creatieve richting

**"Het gevoel van een zomer in het zuiden."** Niet het losse product staat centraal, maar de sfeer en de setting waarin het product thuishoort. De site werkt als een rustig, redactioneel magazine dat ook een goed werkende catalogus en een zakelijk contactpunt is.

- **Kleur**: kalkwit (`#f4efe7`), zand, linnen en steen als basis. Teak en terracotta als warme accenten. Olijf en nacht voor donkere, contrasterende secties. Geen felle kleuren en geen mediterrane clichés zoals blauw-wit of mozaïek.
- **Typografie**: Manrope voor de hele site. Titels in Manrope Bold, in hoofdletters. Lopende tekst in Manrope Regular. Citaten blijven in Regular zonder hoofdletters, zodat ze rustig leesbaar zijn.
- **Ritme**: elke sectie heeft een eigen opbouw (typografisch statement, beeldvullende splitsing, horizontale rail, donkere vakmanschapssectie, interactieve scène, lijst met hover-beeld). Zo voelen secties niet als herhalingen van hetzelfde blok.
- **Beeld**: groot, warm licht en veel lucht. Productfoto's op een warme, egale achtergrond, die bij hover overgaan in een sfeerbeeld.

## Belangrijkste ontwerpbeslissingen

1. **Interesselijst in plaats van winkelwagen.** Partners verzamelen producten en vragen er in één keer informatie over aan, of nemen ze mee naar een showroomafspraak. Er zijn geen prijzen, geen checkout en geen consumentenflow.
2. **B2B op elke pagina.** Een vaste topbalk ("Uitsluitend voor zakelijke partners"), de knop "Plan een showroombezoek" in de header, een dealerhint op de productpagina en een eigen pagina per doelgroep.
3. **Collecties en settings centraal.** Producten zijn ingedeeld in collecties (Kayu, Rupa, Rami, Desa, Java) en zijn vanuit inspiratiescènes via hotspots te ontdekken.
4. **Persoonlijk en dichtbij.** De werkwijze (bezoeken aan producenten, advies over assortiment en presentatie) is een vast terugkerend verhaal, zonder verzonnen historie.
5. **Mega menu met beeld** voor Indoor en Outdoor, met live productaantallen per categorie. Op mobiel een rustig volledig scherm-menu met uitklapgroepen.

## Animaties en interacties

Alles is gebouwd met GSAP + ScrollTrigger en CSS. Er is geen scroll-hijacking, geen loader en geen zware parallax.

- Koppen onthullen regel voor regel (`data-lines`).
- Beelden worden van onder naar boven onthuld en schalen subtiel terug (`data-mask`).
- Lichte parallax op enkele grote beelden (`data-parallax`).
- Elementen verschijnen bij het scrollen met kleine vertraging (`data-reveal`, gebatcht).
- Productkaarten tonen bij hover het sfeerbeeld via een clip-path-overgang.
- Horizontale rails met slepen, pijlen, toetsenbord en voortgangsbalk.
- Hotspots met een productkaartje. Op de inspiratiepagina lichten ze het bijbehorende product in de lijst op.
- Een beeld dat de cursor volgt bij de doelgroeplijst op de homepage (alleen op apparaten met hover).
- Header die bij naar beneden scrollen verdwijnt en bij omhoog scrollen terugkomt, plus zachte paginaovergangen.

**Toegankelijkheid**: met `prefers-reduced-motion` worden alle animaties uitgeschakeld. Zonder JavaScript is alle inhoud zichtbaar, want verborgen beginstanden gelden alleen onder `.js.motion`. Verder: skiplink, focus-stijlen, ARIA-tabs, toetsenbordbediening voor mega menu, galerij en rails, en Escape sluit lades en dialogen.

## Wat is overgenomen uit de presentatie

- De positionering: indoor en outdoor in een verfijnde mediterrane stijl, uitsluitend voor zakelijke partners.
- De doelgroepen tuincentra, meubelzaken en wederverkopers, interieurontwerpers en exterieurontwerpers, elk met een eigen pagina.
- Collecties als kern van de catalogus.
- Een productpagina met grote sfeerbeelden, detailbeelden, duidelijke informatie en bijpassende producten uit dezelfde collectie.
- Inspiratie, lookbooks, store locator, dealerlogin (in een latere fase gekoppeld aan Silvasoft, met prijzen en voorraad) en de wens om meertalig te worden (NL/EN/DE-schakelaar als placeholder).

## Wat is verbeterd ten opzichte van het eerdere concept

- **Meer merkverhaal**: een eigen Over-pagina, vakmanschap en oorsprong op de homepage, en collectieverhalen op collectie- en productpagina's.
- **Minder statisch**: subtiele scrollanimaties, hover-overgangen, hotspots en rails.
- **Secties die van elkaar verschillen** in opbouw, kleur en ritme.
- **Een andere productpresentatie**: product én sfeer in één kaart, sfeertegels in het raster en "Maak de setting compleet".
- **Een sterkere B2B-route**: interesselijst, showroomafspraak in stappen, doelgroeptabs, dealerlogin en verkooppunten.

## Nog in te vullen

- **Fotografie**: alle beelden in `public/images/` vervangen door eigen product-, sfeer- en productiefotografie. Vervang de AI-beelden van werkplaatsen en handen in elk geval door echte beelden.
- **Productdata** (`src/js/data.js`): echte namen, maten, materialen, afwerkingen, stoffen en downloads (productbladen, onderhoudsadvies). Bij voorkeur uit een PIM of CMS.
- **Merkverhaal en mensen**: namen, rollen en portretten van de eigenaren (nu `[Naam]` en `[Rol]`).
- **Contactgegevens**: showroomadres, openingstijden, telefoon en e-mail (nu tussen `[ ]`).
- **Verkooppunten**: echte dealerlijst en een kaartintegratie (bijvoorbeeld Mapbox of Google Maps met een eigen, warme kaartstijl).
- **Formulieren**: koppeling aan e-mail of CRM voor informatieaanvragen, showroomafspraken en lookbookaanvragen.
- **Dealerportaal**: inloggen en de koppeling met Silvasoft (prijzen, voorraad, orders).
- **Meertaligheid**: NL/EN/DE (de taalschakelaar toont nu een melding).
- **Juridisch**: privacyverklaring, cookiemelding en algemene voorwaarden.

### Gesimuleerd in dit prototype

Het versturen van formulieren, het inloggen als dealer, het weergeven van afwerkingen (een CSS-filter op de foto), de downloads, de kaart en de taalschakelaar. De interesselijst wordt alleen in de browser opgeslagen (`localStorage`).

## Techniek

- [Vite](https://vitejs.dev/) multi-page, vanilla JavaScript (ES modules), geen framework.
- `partials/header.html` en `partials/footer.html` worden via een kleine Vite-plugin (`vite.config.js`) in elke pagina ingevoegd.
- Elke pagina heeft `<body data-page="…">`. `src/js/main.js` laadt dan `src/js/pages/<page>.js`.
- Animaties zijn declaratief via data-attributen (`src/js/motion.js`). Stijlen en tokens staan in `src/styles/main.css`.
- Lettertypen worden lokaal geleverd via `@fontsource`.

```
index.html, indoor.html, …   pagina's
partials/                     header en footer (incl. lade, dialoog, toast)
src/js/data.js                voorbeelddata: producten, collecties, scènes, dealers
src/js/layout.js              header, mega menu, mobiel menu, notities, overgangen
src/js/inquiry.js             interesselijst, aanvraagdialoog, validatie
src/js/components.js          productkaart, hotspots, rail, toast
src/js/motion.js              GSAP-animaties
src/js/pages/                 paginaspecifieke logica
src/styles/main.css           alle stijlen
public/images/                tijdelijke beelden (WebP, groot en -sm)
```

De beelden zijn tijdelijk gegenereerd met een AI-beeldgenerator (Magnific). Er zijn geen beelden van andere meubelmerken gebruikt.
