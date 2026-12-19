# Figma → code token map

Source: Figma file `p2yqDgoRg5CoXB6bc1ZPCj` (CNX Website - Dev), Foundations page `114:134723`, read from text specs on 19 Dec 2026. Variables were not pulled (needs a layer selected in Figma desktop). Code: `app/globals.css` `@theme` and media blocks, `site.config.ts`.

Status: ✅ matches · ⚠️ differs or incomplete · ❌ missing in code

## 01 Colour

| Figma token | Hex | Code | Status |
|---|---|---|---|
| brand/primary | #1B2B69 | `--color-primary` | ✅ |
| brand/secondary | #D5AC5D | `--color-secondary` | ✅ |
| brand/tertiary | #7A83CC | `--color-tertiary` | ✅ |
| base/white, base/black | #FFFFFF, #000000 | `--color-white`, `--color-black` | ✅ |
| surface/1, surface/2 | #EAEDF8, #F8F8F8 | `--color-surface-1/2` | ✅ |
| neutral/1 … neutral/11 | #0A0D1B … #F3F3F4 | `--color-neutral-1…11` | ✅ |
| status/error, success, warning | #B3261E, #1B6B45, #8A5A00 | `--color-error/success/warning` | ✅ values match. Code comment still says "placeholder, not from Figma yet" — remove it |
| chart/perc, topcon, hjt, bc | #A5B3BE, #5387BB, #00AAB8, #1C3C55 | `--color-chart-*` | ✅ Figma has #5387BB, code has #5387bb (same colour) |
| border/divider | (Figma: neutral/9 #CECFD1 in light) | none | ❌ add `--color-border-divider` |
| Theme tokens: bg/section, bg/section-alt, bg/card, text/heading, text/body, text/muted, border/subtle, accent, button/primary-bg, button/primary-text | Light and Dark values defined in Figma | none | ❌ add as semantic aliases. Light values are listed in the map below. Dark mode is not used on the site, so keep light only unless the client asks |

Semantic aliases to add (light):

| Alias | Value |
|---|---|
| `bg/section` | white |
| `bg/section-alt` | surface-2 #F8F8F8 |
| `text/heading` | neutral-1 |
| `text/body` | neutral-3 |
| `text/muted` | neutral-4 |
| `border/subtle` | neutral-10 #E7E7E8 |
| `accent` | primary #1B2B69 |
| `button/primary-bg` | secondary #D5AC5D |
| `button/primary-text` | the Figma value was not captured. Check the Components page |

## 02 Typography

Font: Figma says Inter. **Decision (19 Dec 2026): keep Switzer** (`--font-sans: var(--font-switzer)`). Figma font is not changed to match code.

| Figma style | Size / line | Letter spacing (Figma) | Code | Status |
|---|---|---|---|---|
| Mobile H1 | 36 / 44 SemiBold | -0.36 | `text-h1` 36/44, -0.36 | ✅ |
| Tablet H1 (768) | 48 / 56 SemiBold | -0.48 | 48/56, -0.48 | ✅ |
| Desktop H1 | 64 / 72 SemiBold | -0.64 | 64/72, -0.64 | ✅ |
| Desktop H1 Hero | 64 / 72 Bold | -0.64 | not defined | ❌ Hero weight. Add a bold variant or use `font-bold` on `text-h1` |
| Desktop H2 | 48 / 56 SemiBold | -0.72 | 48/56, -0.72 | ✅ |
| Tablet H2 | 40 / 48 SemiBold | -0.6 | 40/48, -0.6 | ✅ |
| Mobile H2 | 32 / 40 SemiBold | -0.48 | 32/40, -0.48 | ✅ |
| Desktop H3 | 40 / 48 SemiBold | -0.4 | 40/48, -0.4 | ✅ |
| Tablet H3 | 32 / 40 SemiBold | -0.32 | 32/40, -0.32 | ✅ |
| Mobile H3 | 28 / 36 SemiBold | -0.28 | `text-h3` mobile 28/36, -0.28 | ✅ |
| Desktop H4 | 32 / 40 SemiBold | -0.32 | 32/40, -0.32 | ✅ |
| Tablet H4 | 28 / 36 SemiBold | -0.28 | 28/36, -0.28 | ✅ |
| Mobile H6 | 18 / 26 SemiBold | -0.09 | 18/26, -0.09 | ✅ |
| Tablet H6 | 20 / 28 | -0.1 | 20/28, -0.1 | ✅ |
| Body/P2 Medium, Regular | 18 / 28 | -0.09 | `p2` 18/28, -0.09 | ✅ |
| Body/P3 Regular | 16 / 24 | -0.08 | `p3` 16/24, -0.08 | ✅ |
| Body/P4 Regular, Medium | 14 / 20 | 0 | `p4` 14/20, 0 | ✅ |
| Button/Large | 18 / 24 SemiBold | -0.09 | `btn-lg` 18/24, -0.09 | ✅ |
| Badge | 16 / 24 Medium | -0.08 | `badge` 16/24, -0.08 | ✅ |
| Desktop H5, H6, Mobile H4/H5 | not fully captured | | | ⚠️ values from the Figma type table were not fully extracted. Confirm in Figma |

Type table in Figma uses six device columns (1600, 1440, 1280, 1024, 768, 375). The extracted H1 row shows 64/72 · 56/64 · 48/56 · 32/40. ❌ **The code has no 1440 step (56/64) and no 1024 step (32/40 at that width).** Code uses only three steps: mobile below 768px, tablet from 768px, desktop from 1280px. Check the H1 values for 1440 and 1024 in Figma before changing the breakpoints.

## 03 Spacing

Figma: `space/12, 16, 20, 24, 40, 48, 60, 64, 80, 100, 120`. Code: `--spacing: 1px`, so any Tailwind value works. ✅ Scale matches. No named tokens needed. Use the Figma numbers directly, e.g. `p-24`, `gap-40`.

## 04 Radius

| Figma | Code | Status |
|---|---|---|
| radius/4, 8, 12, 16, 20, 24, 32, full | `--radius-4…32`, `--radius-full` | ✅ |

## 05 Layout and breakpoints

Figma has six frames with their own mode: 1600, 1440, 1280, 1024, 768, 375.

| Figma token | 1600 | 1440 | 1280 | 1024 | 768 | 375 | Code now | Status |
|---|---|---|---|---|---|---|---|---|
| layout/content-width | 1320 | 1200 | 1080 | 896 | 640 | 335 | `--container-max` 1320 (cap) | ❌ Code has one cap at 1320. The 1440, 1280, 1024, 768 and 375 widths need their own content widths |
| layout/gutter | 140 | 120 | 100 | 64 | 20 (*) | 20 | `--gutter` 20 below 768, 64 from 768 | ❌ Code has no 100/120/140 steps. (*) The Figma gutter list has 5 values for 6 frames. Confirm the 768 value |
| section/space-same-bg | 80 | | | | | | none | ❌ add |
| section/space-different-bg | 96 | | | | | | none | ❌ add |
| section/heading-to-content | 48 / 40 / 32 | | | | | | none | ❌ add per breakpoint |
| grid/gap-columns | 24 | | | | | | none | ❌ add |
| grid/gap-cards | 16 | | | | | | none | ❌ add |
| header/height | 88 (desktop) | | | | | 56 (mobile) | none | ❌ add. Check that the header uses 88 and 56 |
| header/top-bar | shown on desktop | | | | | hidden on mobile | ⚠️ check the top bar's breakpoint in code |

## 06 Motion

| Figma | Code | Status |
|---|---|---|
| duration/fast 150ms | not checked in this pass | ⚠️ |
| duration/base, slow, reveal, mask, image-reveal | `--ease-out`, `--ease-mask`, `--image-reveal-scale 1.06` exist. Durations not checked | ⚠️ |

## Summary: what to fix first

1. Add the missing semantic colours (border/divider, border/subtle, bg/section, bg/section-alt, text/heading, text/body, text/muted, accent, button/primary-bg). Remove the "placeholder" comment on status colours.
2. Add layout tokens: section spacing 80/96, heading-to-content, grid gaps 16/24, header height 88/56.
3. Add the Figma breakpoints (1440 and 1024) to the layout and type scale, or confirm with the Figma author that only the three steps are used.
4. Decide the font: Inter (Figma) or Switzer (code).
5. Confirm with the Figma file: H1 values at 1440 and 1024, the 768 gutter, and the button primary text colour.
