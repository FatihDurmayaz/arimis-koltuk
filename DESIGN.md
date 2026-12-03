# Arimis Koltuk: design notes

## Brief

- **Subject:** Arimis Koltuk Sistemleri (Arimis Seating Systems), Hamzabey OSB, İnegöl / Bursa.
  Makes operator seats, cushion kits, spare parts and cab trim for tractors and combines,
  forklifts and industrial machines, lawn and garden machinery.
- **Audience:** OEM purchasing and aftermarket dealers abroad (the old site says 90 % of output is
  exported, to 18 countries), plus Turkish customers. The owner sees it first, as a pitch.
- **Job:** look like a serious manufacturer, let a buyer find a model by its code, and ask for a quote.
- **Assets:** logo, six category banners, 274 product photos on white, product codes and the
  spec lines from the archived arimisseat.com (Dec 2019 snapshot), contact data.
- **Language:** Turkish at `/`, English at `/en/`.
- **Constraint:** free static hosting (GitHub Pages), no backend: the quote form opens the mail app.

Facts used (all from the archived site): factory opened October 2015 in Bursa; pneumatic,
mechanical, steel and plastic mould seats; vinyl, cloth or stitched finish; 90 % export; 18
countries listed; ISO 9001:2008 and CE; Agritechnica 2017 (Hall 17, booth 29), EIMA 2016 and 2018;
phone, fax, sales e-mail, address.
**To verify with the owner:** ISO certificate version (2008 has expired; probably 9001:2015 now),
whether the country list and the 90 % are still true, current product range.

## Concept

Three candidates:

| | Idea | Anchor | Signature | O/F/Fe/P |
|---|---|---|---|---|
| A. Material | **Sönüm (damping):** the ground under the page is rough, everything that sits on the seat moves smoothly. Two traces run through the site, the terrain (input) and the seat (output), like a seat vibration test | they build pneumatic and mechanical suspension seats; seat vibration is measured as input vs. output | a live two-line trace in the hero: the grey terrain line jitters as you scroll, the red seat line follows it softened, and the real seat photo rides the red line | 4 / 5 / 4 / 2 |
| B. Place | **İnegöl stitch:** İnegöl is Turkey's furniture town; the site is upholstery, sections are panels joined by stitch lines | the town and the "stitched finish" option | a seam stitches itself down the page | 3 / 3 / 4 / 3 |
| C. Formal | **The code sheet:** the catalog as a drawing sheet with a title block; model codes (T1-ES-201, F20/MA2-SA) are the typography | their code system and "technical drawings on request" | codes type in like a plotter | 3 / 4 / 5 / 3 |

**Pick A.** It is the one idea only a seat-suspension maker can own, it produces layout, motion,
copy and the transition, and it is cheap to run (SVG on one ticker, no GL).
From C: product pages are set like a drawing sheet with a title block. From B: nothing.

```
Idea:        The ground shakes; an Arimis seat turns it into a soft line.
Metaphor:    a seat vibration test bench: terrain trace in, seat trace out
Signature:   hero trace (driver module src/motion/ride.ts): terrain line rough, seat line damped by a
             real spring-damper, the seat photo rides the seat line; scroll speed = driving speed
Emotion:     solid, calm, engineered. Rough below, steady above.
Motion verb: settle like suspension: things arrive, overshoot once a little, and come to rest
Screenshot:  the huge headline over the two traces, the black seat sitting on the red line
```

Every category has its own ground (a rule, used on the home index and category pages):
tractor = furrowed field (regular, tall), forklift = warehouse floor (flat with floor joints),
lawn & garden = turf (low, frequent), cushion kits = soft (gentle swell), spare parts = gravel
(random small), cab interiors = road (long, low waves).

## System

**Palette** (white ground on purpose: all 274 product photos are shot on white, so they sit in
the page without boxes):

| Role | Hex | Use |
|---|---|---|
| ground | `#FFFFFF` | page |
| ink | `#141517` | text, black vinyl, terrain trace |
| muted | `#5E6167` | secondary text (7:1 on white) |
| line | `rgba(20,21,23,.12)` | hairlines, grid |
| accent | `#E2131E` | Arimis red (logo): seat trace, CTA fill, focus ring. Nothing else |
| curtain / dark field | `#141517` | footer, transition |

**Type:** Archivo variable (wdth 62 to 125, wght 100 to 900, latin-ext for Turkish).
Display: Archivo wdth 112, wght 800, tracking -0.035em, leading 0.88. The width axis is part of
the concept: display words compress (wdth 90) under load and spring back.
Text: Archivo wdth 100, wght 400/600. Data and model codes: IBM Plex Mono 500.
Scale: tokens in `src/styles/tokens.css` (mega to xs).

**Grid:** 12 columns, gutter clamp(16px..40px). Three hanging lines: col 1, col 5, col 9.
Section rhythm: hero full viewport, index tight, explainer airy, facts tight, export airy, footer full.

**Shape:** radius 0 everywhere except pills for filter chips (999px). One rule: rectangles are
machine parts, pills are controls.

**Motion:** engine eases; one custom ease `settle` (a small damped overshoot) for arrivals.
Hover treatments: nav = underline that draws; CTA = red fill rising from the bottom like a
spring loading; product cards = the seat photo drops 6 px and springs back; index rows = the
row's terrain trace gets rougher and the preview image follows the pointer.
Page transition: the dark curtain rises with a terrain-shaped top edge, then settles off.
No loader: a catalog site does not earn one. The hero intro is the trace drawing in.
Idle: the hero trace keeps driving slowly (the concept moves at rest), paused off screen,
static under reduced motion.

## Composition

```
HOME
[logo]                                   [Ürünler Hakkımızda İletişim  TR/EN]
ZEMİN SARSAR.                                  (poster: mega type over col 1..12)
KOLTUK SÖNÜMLER.
~~~~~~~~~~~~~~ terrain (grey) ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [seat photo]
______________ seat (red) _________________________________________/
[İnegöl / Bursa 40.06 N 29.51 E]    [lead text col 5..8]     [Teklif iste ->]

INDEX (index list + cursor preview)
01..06 rows: model count | category name | ground name | mini trace

EXPLAINER (sticky narrative)
[sticky seat F10/MA2 photo, col 1..6]   chapters col 8..12: süspansiyon, sırt, kolçak, kaplama

FACTS (data)       %90 | 18 | 274 | 2015 | ISO 9001 + CE

EXPORT (statement)  one long sentence of countries at t-l across col 1..10

FOOTER (finale, dark)  TEKLİF İSTEYİN (mega) + address/phone/mail + the trace ends flat
```
Catalog: filter chips + search, a white grid of seats (photos on white, codes in mono).
Product page: drawing sheet: photo left, title block right (code, category, spec lines, finish,
quote button), related models below.

## Genericness test

- A generic model would ship: dark hero photo of a tractor with an overlay, red pill buttons,
  four stat counters, three feature cards, a country chip cloud. That is what the old one-page
  draft had. Changed: no photo hero, the hero is the damping trace; stats are a data row in
  tabular figures; the countries are one sentence; features are a sticky explainer on a real seat.
- Generic "industrial" font (Barlow Condensed / Oswald) replaced by Archivo with its width axis
  used as a motion property.
