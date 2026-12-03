# SolyMix Design System

Working rules for every page we build: solymix.com, the blog, landing pages, and any future surface. Derived from the pages already live, not invented. When a new page needs a decision this file does not cover, copy the nearest live pattern and add the rule here.

Last updated: 2026-12-03 (third pass: mobile header/footer breakpoint rules). Source of truth for what exists: `index.html` (landing), `/blog/` pages.

## 1. Brand feel

Warm, handmade, precise. SolyMix sells laser-cut and leather craft patterns, so the site should feel like a well-run workshop: cream paper backgrounds, dark wood ink, cognac leather accents, brass and gold highlights used sparingly. Nothing cold, nothing neon, nothing corporate blue. Generous whitespace, soft corners, soft shadows. The work (patterns, photos) is the loudest thing on the page; the chrome stays quiet.

## 2. Colour

### Core tokens (defined in `:root` on the landing page)

| Token | Hex | Where it is allowed |
|---|---|---|
| `--bg` | `#FAF6F0` | Page background only. Every light page starts here. |
| `--surface` | `#FFFFFF` | Cards, trust items, form inputs on light backgrounds. |
| `--surface-warm` | `#F3ECE2` | Pillar/quiet card backgrounds, tag backgrounds, secondary-button hover, card footer dividers. |
| `--ink` | `#1F1712` | Headings, primary text, promo-bar background, active filter pills, dark end of the brand gradient. |
| `--muted` | `#5C4F45` | Secondary text, descriptions, meta text. Never for headings. |
| `--cognac` | `#9A5B2F` | Primary buttons, links and link-style actions, accent borders on hover. The one action colour on light pages. |
| `--cognac-dark` | `#7B4520` | Hover state for cognac buttons/links; tag text on warm backgrounds. |
| `--brass` | `#C5964C` | Reserved metallic accent: ornaments, dividers, small details. Not for body text or large fills. |
| `--sage` | `#2F5238` | Success states, "laser cut" tags, deal/saving notes. Green always means craft-positive or success. |
| `--border` | `#E5D9C8` | All 1px borders on light surfaces. No other border colour on light. |
| `--gold` | `#F0C987` | Accents on dark surfaces only: badges, strong text, links, focus rings. |
| `--gold-btn` | `#E0A858` | Button background on dark surfaces only. |
| `--gold-btn-hover` | `#EDB86C` | Hover state for `--gold-btn`; small links on dark. |
| `--tag-laser-bg` | `#E8F1EB` | Background of the "laser cut" tag, with sage text. |
| `--tag-bundle-bg` | `#FBF0DC` | Background of the bundle tag, with `--tag-bundle-ink` text. |
| `--tag-bundle-ink` | `#8A5A10` | Text colour on `--tag-bundle-bg` only. |
| `--img-placeholder` | `#E9E2D5` | Image loading/placeholder background behind card photos. |

### Dark-surface palette (lead boxes, promo blocks)

Dark blocks are the only place these appear:

- Background: `linear-gradient(135deg, #241A14 0%, #3A271B 100%)`
- Primary text on dark: `#FAF6F0`
- Secondary text on dark: `#D8CBBF`; faint notes `#C7B8AA`
- Gold accents on dark: `--gold` (badges, links, focus rings). Alpha variants for badge fills/borders stay inline as `rgba(240, 201, 135, ...)`.
- Button on dark: background `--gold-btn`, hover `--gold-btn-hover`, text `--ink`
- Success panel on dark: background `rgba(47, 82, 56, 0.35)`, border `#6FAF82`, text `#E7F7EC`

### Rules

- Text on dark blocks uses the gold scale above, never the light-page tokens.
- Cognac is for actions. Sage is for status. Brass/gold is for small highlights. Do not cross-assign.
- New one-off hex values are not allowed. If a colour is needed twice, it becomes a token in this file first.

## 3. Typography

Fonts, loaded from Google Fonts:

- Headings/display: `'Cormorant Garamond', Georgia, serif` at weight 700
- Body/UI: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif`

Scale:

| Element | Font | Size | Line height | Notes |
|---|---|---|---|---|
| Hero H1 | Cormorant 700 | `clamp(2.4rem, 5vw, 3.8rem)` | 1.08 | Centered, max-width 820px |
| Section H2 | Cormorant 700 | `clamp(1.9rem, 3.2vw, 2.5rem)` | 1.15 | |
| Lead-box H2 | Cormorant 700 | `clamp(1.8rem, 3vw, 2.4rem)` | 1.15 | |
| Brand name | Cormorant 700 | 1.6rem | | Header only |
| Card H3 / Pillar H3 | Plus Jakarta 600-700 | 1.0-1.08rem | 1.35 | |
| Body | Plus Jakarta 400 | 0.95-1.05rem | 1.6 | Hero copy at 1.05rem |
| Small / meta | Plus Jakarta | 0.8-0.88rem | 1.5 | Muted colour |
| Tags / pills | Plus Jakarta 700 | 0.74-0.82rem | | Uppercase, letter-spacing 0.04-0.06em |
| Buttons | Plus Jakarta 600 | 0.92-0.98rem | | |

Rules:

- Serif is for headings and the brand mark only. Body text is always Plus Jakarta Sans.
- `-webkit-font-smoothing: antialiased` on the body.
- All-caps is allowed only on tags, pills, and badges.

## 4. Spacing and layout

- Content container: `max-width: 1120px`, centered, side padding 24px (16px below 600px).
- Sections: `margin-bottom: 64px`.
- Card grids: `repeat(3, 1fr)` with 20px gap; collapse to 2 columns at 900px, 1 at 600px.
- Smaller grids (trust strip, channels): 12-16px gap.
- Card padding: 22px. Small stat items: 14px 12px.
- Radius scale: 10px inputs and small controls, 12px stat items, 14px channel cards and image tops, 16px standard cards, 22px hero/lead blocks, 999px pills and buttons.
- Shadows: cards use `0 10px 30px rgba(31, 23, 18, 0.06)`; lead blocks use `0 18px 40px rgba(31, 23, 18, 0.16)`; primary button shadow `0 6px 18px rgba(154, 91, 47, 0.24)`. No other shadows.
- Motion: `transform 0.15-0.18s ease` hovers only. Cards lift `translateY(-3px)`, buttons `translateY(-1px)`. No other animation.
- Mobile (600px and below): the header wraps to two rows, brand on the first row and both nav buttons sharing the second row at 0.8rem with `white-space: nowrap`. Footer channel links stack vertically with the bullet separators hidden at 900px and below. Never hide a nav button on mobile.

## 5. Components

### Buttons

- Primary: pill (999px radius), cognac background, white text, cognac shadow. Hover: cognac-dark, lift 1px.
- Secondary: pill, white background, 1px `--border` border, ink text. Hover: surface-warm background.
- On dark surfaces only: gold button (`#E0A858` bg, ink text).
- Padding 11px 20px; hero CTAs 14px 26px.

### Cards

- White surface, 1px `--border`, 16px radius, standard card shadow, 22px padding.
- Hover: lift 3px, border turns cognac.
- Header row: tag pill left, format list right. Footer row: deal note (sage) left, link (cognac) right, separated by a 1px surface-warm divider.

### Tags and pills

- Default tag: surface-warm background, cognac-dark text.
- Laser tag: `--tag-laser-bg` background, sage text.
- Bundle tag: `--tag-bundle-bg` background, `--tag-bundle-ink` text.
- Filter pills: white with border; active/hover state inverts to ink background, cream text.

### Forms (lead capture)

- Dark lead box: gradient background (Section 2), 22px radius, 40px 36px padding, two-column grid collapsing to one at 900px.
- Form panel inside: `rgba(255,255,255,0.06)` background, `rgba(255,255,255,0.14)` border, 16px radius, 22px padding, 12px field gaps.
- Inputs: near-white background, 10px radius, gold focus border on dark, cognac focus border on light.
- Submit button: full width. Note text under the button at 0.76rem, faint.

### Promo bar

- Full-width ink bar at the very top, cream text, gold (`#F0C987`) for strong text and links, underlined links with 3px offset.

### Footer

- 1px `--border` top divider, centered muted text 0.88rem, social links in ink that turn cognac on hover.

## 6. Images

- Card images sit flush against the card top: negative margins matching card padding, 14px top radius, fixed height 190px, `object-fit: cover`.
- Placeholder/loading background: `--img-placeholder`.
- Hover: image scales to 1.045 over 0.35s.
- Product and process photos should read warm: wood, leather, craft paper. No cold white studio backgrounds when a warm alternative exists.
- No text baked into images, no watermarks, no borders or frames around photos beyond the card radius.

## 7. Never do

- No blue, purple, or cool-grey accents anywhere. The palette above is closed.
- No default browser link blue, no underlined body links outside the promo bar and prose.
- No serif body text. Serif is display-only.
- No gradients on buttons. The only gradients allowed are the brand mark and the dark lead-box background.
- No sharp-cornered CTAs or cards. Minimum radius on anything interactive is 10px.
- No new shadows, animations, or transition types beyond Section 4.
- No dark page backgrounds. Dark is for lead/promo blocks inside a light page.
- No centred body paragraphs outside the hero and lead box. Sections are left-aligned.
- No emoji as decoration in UI chrome. Icons are text-based or simple marks.

## 8. Where the live pages break these rules today

Recorded so we fix deliberately, not by drift. Do not restyle silently; fixes go through Ahmed's approval like any visible change.

1. ~~Blog index and blog posts are off-system.~~ Fixed 2026-12-03: blog pages now use this file's tokens, fonts, header, and footer.
2. ~~The hero "star pill" on the landing page is purple.~~ Fixed 2026-12-03: now surface-warm background, cognac-dark text, standard border.
3. ~~Gold-on-dark values are not tokenized.~~ Fixed 2026-12-03: `--gold`, `--gold-btn`, `--gold-btn-hover` added and in use.
4. ~~Channel cards use near-miss hexes.~~ Fixed 2026-12-03: now `--surface`, `--border`, `--muted`, `--cognac-dark`.
5. **The blog post gift form re-skins the dark lead form as a light cream panel through overrides.** One form component should exist in two sanctioned variants (on-dark, on-light), not a base style plus local patches. Still open.
6. ~~Tag and image placeholder colours are hard-coded.~~ Fixed 2026-12-03: `--tag-laser-bg`, `--tag-bundle-bg`, `--tag-bundle-ink`, `--img-placeholder` added and in use.
