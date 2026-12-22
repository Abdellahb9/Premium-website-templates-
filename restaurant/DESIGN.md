# Tafarnout: design brief

**Business (fictional).** A wood-fire restaurant in Guéliz, Marrakech. One oven, lit at six in the morning, cooks everything. *Tafarnout* is the Amazigh word for the bread oven and its bread.

**Customer.** Marrakchi couples and families choosing tonight's dinner, and visitors who want real Moroccan cooking without the folklore. Mostly on a phone.

**Main action.** Request a table by WhatsApp. Second: read the menu.

## Palette
| Token | Hex | Role |
|---|---|---|
| ash | `#E3E5DF` | Page ground: cool wood ash, deliberately not cream |
| ash-light | `#F1F2EE` | Fields and raised areas |
| olive | `#23281B` | Text and dark grounds: olive wood |
| beet | `#6E1535` | Actions, prices, the evening |
| lemon | `#F2C230` | Solid blocks and the current moment: preserved lemon |
| smoke | `#565B4C` | Secondary text |

Colour comes in large flat blocks. No gradients, no tinted shadows.

## Type
- **Young Serif** for display: heavy, round and warm, like a loaf. One weight, used large.
- **Hanken Grotesk** for text and interface: neutral, compact, clear figures for prices.
- Arabic: **El Messiri** for display (same soft weight), **IBM Plex Sans Arabic** for text.

## Layout
- Start-aligned and asymmetric. Photographs run off one edge of the screen; text holds the other.
- Header with only the name, the menu, booking and a "Sommaire" button that opens a full-screen index.
- The menu is set as a printed carte: dish, description, price. No cards.
- Corners are square on photographs; only controls are rounded.

## Signature: L'heure du four
The hero follows the oven through its day. Six moments, from the first bread to the embers covered at night. The page opens on the current one, on Marrakech time, and the visitor can move through the day. Everything around it stays quiet.

## Motion
One cross-fade when the moment changes and one curtain for the index. Nothing appears on scroll. Both are removed with `prefers-reduced-motion`.

## Avoided on purpose
Horseshoe arches and zellige as decoration, cream and terracotta, icon rows, small capital labels above headings, centred hero with two buttons.
