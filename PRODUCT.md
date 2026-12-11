# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Diners deciding whether to visit Hamlet Restaurant & Tea Room, most often on a phone in the afternoon or early evening. They want to know what the place is, whether it is open right now, what is on the menu, and how to book a table. *(Inferred from the brief; the user declined the interview and asked to proceed.)*

## Product Purpose

A one-page site for Hamlet Restaurant & Tea Room that turns a visitor into a reservation call or a menu read. It also serves as a sample build in Mabbele Studios' Work section. *(Inferred: the page already lives in the studio's Work section as a sample.)*

## Positioning

A restaurant and a tea room in one house, cooking across borders rather than from a single cuisine, with a long single sitting from 1:00 PM to 8:30 PM.

## Operating Context

Open six days, closed Wednesdays. Reservations by phone. Two menus published as AnyFlip flipbooks (food and drinks). Instagram is the live channel for new plates.

## Capabilities and Constraints

- Self-contained static HTML/CSS/JS at `public/hamlet-demo/index.html`, served by the studio's Vite dev server on port 5175 at `/hamlet-demo/index.html`.
- No build step, no framework, no external JS beyond the vendored Lenis smooth-scroll file.
- Fonts load from Google Fonts.
- Must work on phones first; the studio's own site requires light and dark themes, but this demo carries its own single brand theme.

## Brand Commitments

- Name: **Hamlet Restaurant & Tea Room**, Instagram `@hamletbyharvest`.
- The user bound the design to the brand's own colours: "design style colour from the brand itself".
- Confirmed palette sampled from the supplied logo: navy `#232848` (wordmark), aged ivory `#F3EFE2` / paper `#FBF8EE` (plaque), olive-moss landscape tones (`#6A644B`, `#45422F`, `#90947D`), sand gold `#C5AD7B`.
- The logo's oval cartouche and arched cupola glyph are recognizable brand traits.

## Evidence on Hand

- Apify scrape: category Restaurant; cuisine "Globally-inspired cuisines"; hours 1:00 PM–8:30 PM, closed Wednesdays; reservations 9362882441; menu `https://anyflip.com/bookcase/opiuu` (two flipbooks: "Hamlet Food Menu", "Drinks Menu"); Instagram 2,460 followers, 18 posts, verified.
- Supplied logo image, 150×150, painterly landscape with an ivory oval plaque.
- **Absent, must not be fabricated:** street address, Google Maps pin, dish names, prices, founding history, awards, chef names, photographs of the venue or food.

## Product Principles

1. Every factual claim on the page traces to the scrape or the logo; nothing is invented to fill a section.
2. The hours are live, not printed — the page answers "are they open now?" without a phone call.
3. The menus are a doorway, not a transcription; the flipbooks stay the source of truth until real menu text is supplied.
4. One decisive action per viewport: call to reserve.
