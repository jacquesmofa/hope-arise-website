# Brand DNA: Hope Arise Community Services

Direction: "Daybreak" (chosen by the studio on 28 Nov 2026; Jacques asked for one strong direction per site).

## 1. Brief
- Who: Community services organisation: food bank and pantry, family support, seniors outreach, newcomer welcome, clothing and essentials, community wellness.
- Visitors must: get help (food first), volunteer or join, give, contact.
- Personality: warm, hopeful, dignified. Not: not pitying, not churchy-generic.
- Roots: Sunrise after a hard night; morning light through arched windows; terracotta, linen and gold.
- Real assets: None yet (owner will send). Hidden until added; Contact page shows a short "being set up" note and links to Get Help. No logo or own photos yet (see PLACEHOLDERS.md).

## 2. Design system (tokens in `tailwind.config.ts`)
| Role | Colour | Meaning |
| --- | --- | --- |
| Linen | `#FBF6EE (2 #F4EADB)` | morning light: background |
| Clay | `#A64128 (soft #D9714D, pale #F6DDD0)` | terracotta sunrise: brand, buttons with white text |
| Dusk | `#2B2034 (2 #3B2E46)` | deep text and dark sections |
| Sun | `#F2B544 (pale #FBE7B9)` | sunrise gold: accents, dusk text on it |
| Bark | `#6B5A56` | body text |

All text/background pairs used pass WCAG AA (checked 28 Nov 2026).

- Type: Fraunces Variable (soft optical serif, italic accents in clay) + Nunito Sans 400–700.
- Layout rhythm: Calm, generous spacing; staggered three-column arches; editorial index list of services; soft shadows, no hard rules.
- Shape language: Arch-topped photo windows (`.arch`, `.arch-sm`), pill buttons, 2 rem rounded cards; arch-shaped icon tiles.
- Imagery: Families, seniors, hands sharing food; warm light; photos inside arches with a linen border.
- Motion: Sun rises on load and its rays turn very slowly; gentle fade-ups; soft zoom on hover. (`prefers-reduced-motion` turns it off; content is never hidden without JavaScript).
- Signature moment: The rising sun with turning rays (`Sun.tsx`) behind arch windows, in the hero, the quote band and the invite band.

## 3. Must not look like
Any other studio client. In particular: no Playfair/Inter, no navy+gold, no LDII serif/green, no Sankofa ink/red/gold, and none of the other two sites built the same day (NCCSD "Matchday", CRRY "Dispatch", Hope Arise "Daybreak").
