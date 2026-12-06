# Stefanie Agahari — Brand Guidelines

Personal portfolio for Stefanie Aurelia Mercy Agahari, an iOS developer and Informatics undergraduate. The audience is recruiters and engineering managers. The voice is precise, calm, and specific.

## Voice

- Write in plain sentences. Name the work, the tools, and the outcome.
- Prefer short paragraphs and scannable lists over slogans.
- Do not invent metrics, quotes, or claims that are not in the portfolio data.
- Address the reader as a hiring partner, not a consumer.

## Visual identity

Tactile editorial scrapbook layered over a deep obsidian–royal blue atmospheric mesh (dark default). Light mode uses warm ivory ruled paper with the same scrapbook accents.

## Wordmark

The wordmark is **STEFANIE** in Anton display type on a high-contrast paper nameplate, with a tracked monospace subtitle for the full name. There is no symbol or generated logo. Do not stretch, recolor, outline, or add glow effects to the name.

## Color

### Dark (default)

| Role | Hex / value | Use |
| --- | --- | --- |
| Obsidian base | `#02040A` | Canvas |
| Surface glass | `rgba(8, 16, 36, 0.80)` | Cards / containers |
| Border subtle | `rgba(96, 165, 250, 0.22)` | Hairlines on dark |
| Text primary | `#F8FAFC` | Body on dark |
| Text muted | `#94A3B8` | Supporting copy |
| Action | `#2563EB` | Buttons, links, focus |

Mesh glows: royal `#0038FF`, cobalt `#001F8E`, electric `#1D4ED8`. Ruled grid overlay: `rgba(148, 197, 255, 0.055)` at 32px.

### Paper accents (both themes)

| Role | Hex | Ink |
| --- | --- | --- |
| Paper / nameplate | `#F8FAFC` | `#020617` |
| Sticky yellow | `#FDE047` | `#020617` |
| Sticky amber | `#F5C430` | `#020617` |
| Sticky sky | `#BAE6FD` | `#020617` |
| Sticky mint | `#A7F3D0` | `#020617` |
| Sticky coral | `#FECDD3` | `#020617` |

### Light mode

Warm ivory `#F7F6F2` with `#E4E2DA` ruled lines, `#0F172A` ink, `#2563EB` accents.

Text contrast stays at least 4.5:1.

## Typography

| Use | Family | Notes |
| --- | --- | --- |
| Display / section H1 | Anton | Condensed uppercase, tracking `-0.02em`, line-height `0.95` |
| Headings / card titles | League Spartan | Semibold / bold |
| Body | Glacial Indifference | 16–17px, line-height 1.65 |
| Script annotations | Caveat | Short labels only — never long paragraphs |
| Stamps / tabs | JetBrains Mono | Uppercase micro-labels |

Load Anton, Caveat, JetBrains Mono, and League Spartan with `next/font/google`. Load Glacial Indifference from `src/fonts` via `next/font/local`.

## Shape, elevation, motion

- Radius: 2px, 4px, 6px, 8px. Stickers and sticky notes stay slightly squared.
- Elevation: paper offset shadows (`shadow-tactile`) and 1px borders. Masking tape and stickers may tilt ±4deg; honor `prefers-reduced-motion`.
- Motion: 150–200ms color/border/subtle lift. No layout-shifting scale.
- Interactive targets: minimum 44px height with visible focus rings.

## Icons

Use Lucide, outlined, at one stroke weight. GitHub and LinkedIn use custom 24px stroke marks. Decorative icons next to a visible label are hidden from assistive tech.

## Imagery

Project cards use a device/window preview with monogram until screenshots exist via optional `project.image`. Do not use placeholder photos or broken image URLs. Polaroid frames may show academic ID / geometric crest content from verified education data — not stock portraits.
