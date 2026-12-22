# Design: Rotule, auto parts, Casablanca

"Rotule" is the ball joint: the small part that holds the wheel and that every Moroccan mechanic knows by name.

## Who it is for
The driver whose mechanic has just said "bring me the pads", standing in front of the car with a phone, afraid of buying the wrong part. And the mechanic who types a reference and wants a yes or a no.

**Main action:** choose the car once, add the parts that fit, send the quote list by WhatsApp.

## Signature
**The vehicle strip.** The chosen car stays pinned at the top of every page. While no car is chosen it is graphite; once chosen it turns green, and the whole site answers for that car: the catalogue hides what does not fit, each part says yes or no, the quote carries the car's name.

With it, an **exploded car**: a drawing pulled apart, each group of parts leading to its shelf.

## Idea
A workshop manual, not a shop window. Every part is drawn, never photographed: thin lines, centre lines, dimensions with letters that match the table beside them.

## Colours
| Name | Value | Use |
|---|---|---|
| Page | `#ffffff` | background |
| Graphite | `#262c31` | text, drawings, empty strip |
| Steel | `#56616a` | secondary text |
| Rule | `#c9d1d6` | separators |
| Tray | `#edf1f2` | quiet areas |
| Signal green | `#12d978` | "it fits", main action, and nothing else |
| Deep green | `#00693a` | green text on white |
| Stop red | `#bf2a17` | "does not fit", errors |

Green always means compatible or go. It is never decoration.

## Type
- Sofia Sans Extra Condensed, heavy: headings and part names. Fits long part names on one line.
- Sofia Sans Semi Condensed: everything else.
- B612 Mono, drawn for aircraft cockpits: references only, because 0/O and 1/I must not be confused.
- Arabic: Noto Sans Arabic, condensed to the same width.

## Layout
- Search first: the field is the largest thing in the header.
- Dense rows, not cards: drawing, reference, name, size, stock, price, add. Everything left aligned on fixed columns.
- Part page: drawing with lettered dimensions, table of the same letters, verdict for the chosen car.

## Motion
None, except the strip turning green when a car is chosen. Filtering is instant.

## Avoided
Hero photo, dark racing look, chrome, carbon texture, sliders, discount badges. Nothing from the magazine (restaurant), side rail (clinic) or notebook (bookshop).
