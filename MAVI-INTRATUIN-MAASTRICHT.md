# House of MAVI — Shop-in-Shop Intratuin Maastricht

Productie-runbook bij Promptpack v2. Vastgelegd op basis van de werkelijke
staat van het Magnific-project op 9 september 2026.

**Project:** `886398fa-92d9-4f27-9503-f2c902d47d90`

---

## 1. De master

| | |
|---|---|
| **Creation** | `79GhDbHJAL` |
| **Bestandsnaam** | `magnific_elevated-threequarter-vie_ovqE7Xr829.jpg` |
| **Type** | upload (geëxporteerd en teruggezet als werkmaster) |
| **Formaat** | 1760 × 1328 px — beeldverhouding 1,325 ≈ **4:3** |
| **Aangemaakt** | 9 sep 2026, 11:28:50 UTC |

Dit is de goedgekeurde wide establishing (30°). Alle passes uit Deel A
werken hierop. Composities, licht en vloer zijn bevroren.

---

## 2. Bevindingen — waarom passes 5 en 7 niet gedaan hebben wat er stond

Drie problemen in de bestaande run, alle drie terug te zien in de metadata
van de creations zelf.

### 2.1 De passes zijn als text-to-image gedraaid, niet als region-edit

`1lPD33Br4r` / `0ehluvPTfW` (pass 5, softscape) en `UP2tDndwny` (pass 7,
parasoldisplay) zijn alle drie gedraaid met de **text-to-image** tool,
mode `seedream-5-pro`, output **2048 × 2048**.

Twee gevolgen:

- **Vierkant tegen een 4:3 master.** De master is 1760 × 1328. Een output
  van 2048 × 2048 kan de compositie per definitie niet vasthouden — het
  beeld is opnieuw uitgekaderd. De zin *"Everything outside the region
  stays unchanged"* staat wel in de prompt, maar de tool honoreert die
  niet: text-to-image genereert een nieuw beeld, het maskeert er geen
  regio in.
- **Niets is pixel-behoudend.** Wat buiten het "masker" hoorde te blijven
  staan, is hergegenereerd. Elke pass die zo draait, laat de bevroren
  compositie opnieuw los.

De tool die wél doet wat Deel A beschrijft is **`images_retouch`**: die
neemt de master plus een zwart-wit masker van exact hetzelfde pixelformaat
(wit = wijzigen, zwart = behouden) en laat de rest ongemoeid.

### 2.2 Het hele promptpack is in pass 7 terechtgekomen

De prompt van `UP2tDndwny` is de pass 7-tekst, gevolgd door een `;` en
daarna **het volledige promptpack** — zonekaart, assetgroepen, alle passes,
alle zeven shots, Deel C, tot en met "Geen muziek — Victor praat eroverheen."

Die generatie heeft dus niet pass 7 uitgevoerd. Ze heeft pass 7 plus het
complete document als één prompt gelezen, inclusief alle instructies voor
de andere zes shots. Kosten: 75 credits.

### 2.3 De `[mavi-*]` tokens binden aan niets

`library_list` geeft nul referenties terug voor "mavi". De tokens
`[mavi-teak-dining]`, `[mavi-teak-lounge]`, `[mavi-soft]` en
`[mavi-tables]` bestaan niet als library-asset — ze worden als letterlijke
tekst tussen blokhaken meegestuurd en sturen het model dus niet aan.

De productfoto's staan er wél, als uploads in het project (modulaire
fauteuils, poefs, chaises longues). Productidentiteit koppel je door die
creations mee te geven als `references`:

```
references: [{ type: "image", identifier: "<creation id>" }]
```

Dat sluit precies aan op de eigen regel uit het promptpack — **nooit meer
dan drie per generatie** — want dat is het aantal productassets per call.

---

## 3. Deel A — master aanvullen

Elke pass draait op het resultaat van de vorige. Volgorde is bindend:
6 → 7 → 8 → 9.

**Tool per pass:** `images_retouch`, mode `replace`.

```
creationIdentifier      = <resultaat vorige pass>   (pass 6: 79GhDbHJAL)
maskCreationIdentifier  = <masker, 1760 × 1328 px>
mode                    = replace
prompt                  = <promptblok hieronder>
folderReference         = 886398fa-92d9-4f27-9503-f2c902d47d90
```

### Maskers

Het masker is een zwart-wit PNG van **exact 1760 × 1328 px**. Wit is het
gebied dat verandert, zwart blijft ongemoeid. Onderstaande rechthoeken zijn
een **startvoorstel afgeleid van de zonekaart, niet visueel ingemeten** —
leg ze over de master en corrigeer ze voor je ze gebruikt.

| Pass | Regio | Voorstel (x, y, b, h in px) |
|---|---|---|
| 6 | open plek midden rechts + linker ronde tafel vooraan | twee vlakken: ca. `(950, 560, 480, 360)` en `(210, 890, 430, 360)` |
| 7 | rechtervoorhoek travertijn, buiten de ligbedden | ca. `(1300, 800, 440, 470)` |
| 8 | smalle strook langs de linker plasterwand | ca. `(60, 430, 300, 620)` |

Zachte rand van 8–12 px op de maskergrens houdt de overgang onzichtbaar.

### Pass 6 — zone 3 en zone 4 corrigeren

```
In this region only.

Add one round teak table 80 cm in the open space to the right of
the rectangular dining tables, with four teak armchairs evenly
spaced around it, squared and tucked in. It sits on the same axis
as the other tables, parallel to the walls.

Change the round table at the front left so it has only TWO teak
armchairs, facing each other across the table — a bistro setting,
not a four-seat table. Remove the other two chairs and leave clean
empty travertine floor where they stood.

Keep the position, scale and shadow of every other object exactly
as it is. Match the existing light direction, colour temperature
and floor texture. Everything outside the region stays unchanged.

Tables and chairs are pale blond honey teak, freshly sanded, matte,
fine straight grain. Chair seats are teak slats or woven natural
rattan in pale straw.

No people, no text, no clutter on tables.
```

### Pass 7 — zone 7, het parasoldisplay

```
In this region only.

Add a parasol display in the front right corner of the travertine
floor: four canvas parasols standing UPRIGHT AND FULLY OPEN, side
by side in a neat row, all at the same height, on round black
powder-coated bases. Two smaller ones of 2 m in off-white and
sand, two larger ones of 2.5 m in sand and off-white. Four spare
black round bases stacked neatly beside them.

The parasols stand clear of the sunloungers with visible floor
between them. They are a product display, arranged with the same
order and spacing as the rest of the zone.

Canopies are matte cotton canvas, warm off-white and sand, with a
slim pale teak pole. Keep the light direction and shadow
direction identical to the rest of the scene.

Everything outside the region stays unchanged.

No closed parasols, no folded parasols, no tilted parasols, no
scalloped edges, no fringe, no logos, no text.
```

### Pass 8 — stoelencollectie langs de linkerwand

```
In this region only.

Add a chair display along the left plaster wall: ten teak dining
chairs in five pairs, lined up in one straight row, all facing the
same direction, evenly spaced, backs close to the wall. Five
different models, two of each, alternating plain teak slat seats
and woven natural rattan seats.

They read as a product line-up, calm and orderly, not as a seating
area. Leave clear travertine floor between the row and the dining
tables.

Chairs are pale blond honey teak, freshly sanded, matte, fine
straight grain, with teak slat or woven natural rattan seats.

Keep the light and shadow direction identical. Everything outside
the region stays unchanged.

No tables, no cushions, no clutter, no text.
```

### Pass 9 — egaliseren

Niet als generatie draaien. Egaliseren van korrel, kleurtemperatuur en
micro-contrast is precies wat `images_upscale` in een **precision**-mode
doet, zonder objecten te verplaatsen:

```
images_upscale
  creationIdentifier = <resultaat pass 8>
  mode               = ultra-photo
  scale              = 4x
  grain              = laag
  sharpness          = midden
```

Een creatieve upscale (`mode: creative`) hertekent details en kan meubels
van vorm laten veranderen — niet gebruiken op de master.

Het resultaat hiervan is de **definitieve master**.

---

## 4. Deel B — de zeven shots

Elke shot: de definitieve master als `references[0]` (`type: "image"`),
plus maximaal drie productassets als extra references, plus het
continuïteitsblok.

```
images_generate
  prompt          = <continuïteitsblok> + <shotblok>
  references      = [{type:"image", identifier:"<definitieve master>"}, ...max 3 assets]
  aspectRatio     = 4:3          ← nooit 1:1, de master is 4:3
  mode            = seedream-5-pro
  count           = 4            ← vier varianten in één call, niet vier calls
  folderReference = 886398fa-92d9-4f27-9503-f2c902d47d90
```

### Continuïteitsblok — voor elke shot identiek

```
CONTINUITY — identical to the master image:
Travertine floor in warm off-white, precise rectangle, crisp
edges. Limewashed plaster walls in soft sand along the back and
left, 2.4 m high. Front and right open to the garden centre,
polished grey concrete beyond, brighter and out of focus. Ceiling
5.5 m, white steel, translucent roof panels.
Warm directional daylight rakes from the upper left at 4500K.
Warm pools on the plaster wall. All shadows fall to the lower
right, long and soft.
Two mature olive trees in aged terracotta pots in the back
corners. One open sand parasol above the teak lounge back left.
Same furniture, same positions, same layout as the master.

MAVI MATERIAL LAW:
Teak is pale blond honey teak, freshly sanded, matte, fine
straight grain. NOT weathered, NOT grey, NOT dark, NOT orange.
Chair seats are teak slats or woven natural rattan in pale straw.
Soft seating is pale warm taupe in a flat fine even weave — NOT
boucle, NOT knitted, NOT fluffy.
Cushions in off-white and sand linen, matte.
Metal only as black powder coat on parasol bases.

NEGATIVE, every shot:
No people, no signage, no price tags, no logos, no text, no
watermark. No closed parasols. No dark or charcoal upholstery. No
continuous sectional sofa. No clutter on tables. No chrome, no
glass tops, no varnish. No hard cast shadows, no fisheye.
```

### Shot 1 — vanuit de Intratuin-gang · 28mm, ooghoogte 1,6 m

```
Standing in the garden centre aisle outside the zone, looking in
diagonally from the front left. The left third of the frame is
ordinary garden centre shelving on grey concrete, soft and out of
focus. The travertine edge cuts across the floor and the House of
MAVI zone opens up: the bistro table with two teak armchairs
closest, the round tables beyond it, the long teak dining table
across the middle, and the open sand parasol of the teak lounge
rising at the back left. The contrast between grey concrete and
warm travertine is the subject of the frame.
```

### Shot 2 — de voorste rij · 35mm, ooghoogte 1,5 m

```
Standing at the front of the zone, looking straight back. In the
foreground the three round teak tables in a clean row: a bistro
table 80 cm with two armchairs, a table 80 cm with four, and a
table 90 cm with four, all chairs squared and tucked in, seats
alternating teak slats and woven rattan. Behind them a wide empty
walkway of travertine, then the long teak dining table. The taupe
modular seats are visible at the back right. Calm and symmetrical.
```

### Shot 3 — de eetas · 35mm, ooghoogte 1,5 m

```
Standing on the central walkway looking back and slightly left.
The long teak dining table 3.8 x 1.1 m fills the left foreground
with six teak armchairs, two with plain teak slat seats and four
with woven natural rattan seats, three per side. A folded
off-white linen runner lies across it. To the right the teak
table 2.4 m with four armchairs with off-white linen cushions, and
beyond it a round teak table 80 cm with four armchairs. The teak
lounge and its parasol close the frame at the back left.
```

### Shot 4 — de stoelencollectie · 35mm, ooghoogte 1,5 m

```
Standing along the left side of the zone, looking down the length
of the plaster wall. The row of ten teak dining chairs runs away
from the camera in sharp perspective, five pairs, alternating teak
slat seats and woven rattan seats, evenly spaced, all facing the
same way. The nearest chair is sharp and fully readable in the
foreground. Warm light rakes across the plaster wall behind them.
Shallow depth of field, the row softening into the distance.
```

### Shot 5 — de KAYU lounge · 35mm, camera verlaagd naar 1,2 m

```
Close to the teak lounge setting in the back left corner. One low
teak lounge chair sharp in the foreground, its pale blond frame
and woven seat clearly readable, with an off-white linen cushion.
Behind it the low teak lounge table 1.8 m, two small round teak
coffee tables and two teak stools. One shallow ceramic bowl on the
table. The large open sand canvas parasol fills the top of the
frame. An olive tree in an aged terracotta pot anchors the corner.
Shallow depth of field.
```

### Shot 6 — de softscape · 35mm, ooghoogte 1,5 m

```
Standing at the back of the zone looking towards the right corner.
Five separate rounded modular seats in pale warm taupe form a
gentle open arc with clear visible floor between every module —
five individual pieces, not one connected sofa. Each is a single
rounded volume with a thick base and a low rolled backrest, no
frame, no legs, one soft seam. Two low cream and taupe drum poufs
sit loosely in front. One low round teak coffee table 80 cm at the
centre with a shallow ceramic bowl. Warm light pools on the
plaster wall behind. The fabric is a flat fine even weave.
```

### Shot 7 — terugkijkend naar buiten · 28mm, ooghoogte 1,6 m

```
Standing at the back of the zone against the plaster wall, looking
forward towards the open shopfront. The dining tables lead the eye
out along one straight axis, the round tables beyond them. To the
right the four open parasols of the display stand in a row, and
the two teak sunloungers sit parallel along the edge. Through the
opening the wider garden centre is visible, brighter and out of
focus. The full depth of the zone reads in one frame.
```

---

## 5. QC per shot — voor je doorgaat naar video

Loop deze lijst af op elke geselecteerde frame. Het zijn de eisen uit het
promptpack die een model het vaakst laat vallen.

- [ ] Teak is **bleek blond**, niet verweerd, niet grijs, niet oranje.
- [ ] Geen enkele parasol dicht, gevouwen of scheef.
- [ ] Softscape leest als **vijf losse modules** met vloer ertussen, niet
      als één doorlopende bank.
- [ ] Stof is vlak fijn geweven — geen boucle, geen gebreid, geen pluis.
- [ ] Alle schaduwen vallen naar rechtsonder, lang en zacht.
- [ ] Bistrotafel vooraan links heeft **twee** stoelen, de andere ronde
      tafels vier.
- [ ] Stoelenrij links: tien stoelen, vijf paar, allemaal dezelfde kant op.
- [ ] Geen mensen, geen tekst, geen logo's, geen prijskaartjes.
- [ ] Geen chroom, geen glasplaten, geen lak.
- [ ] Tafels leeg op de drie afgesproken styling-touches na.

---

## 6. Deel C — doorloop

Montagevolgorde 1 → 2 → 3 → 4 → 5 → 6 → 7. Per shot 5 seconden
image-to-video, 35 seconden totaal.

| Shot | Beweging |
|---|---|
| 1 – 3 | langzaam vooruit |
| 4 | trage dolly langs de stoelenrij |
| 5 | lichte opwaartse kanteling naar de parasol |
| 6 | trage pan naar rechts |
| 7 | langzaam achteruit |

Snijden op de gedeelde elementen. Controleer die overlap **vóór** je de
clips maakt — als een van de twee frames het element niet toont, klopt de
snit niet:

- shot 3 en 4 delen de plasterwand links
- shot 5 en 6 delen de achterwand
- shot 6 en 7 delen de rechterhoek

Geen muziek — Victor praat eroverheen.

---

## 7. Kosten

Stand bij vastleggen: **4.161 credits** beschikbaar van 20.000.

Een text-to-image op `seedream-5-pro` bij resolutie 1.5k kost **75 credits**
per beeld. Vier varianten per shot × 7 shots = 28 beelden ≈ 2.100 credits,
plus Deel A en de upscale. Dat past binnen het saldo, maar niet twee keer —
draai de shots pas als de definitieve master staat en goedgekeurd is.
