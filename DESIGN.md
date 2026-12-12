# DESIGN.md — Portfolio Dev Full-Stack

Design system for `index.html`. Every colour, size and motion value below is the
contract the stylesheet implements; change them in `style.css` `:root` first.

## Identity

Developer portfolio: dark surfaces, cyan accent, monospace type, terminal motif.
Density 3/10 (airy), variance 3/10 (restrained), motion 4/10 (subtle).
Era: 2020s developer. Dark only.

## Colors

| Token | Hex | Use |
| --- | --- | --- |
| `--black` | `#000000` | Page background |
| `--surface` | `#0A0A0A` | Section-internal panels, stack cells |
| `--panel` | `#1A1A1A` | Cards, chips |
| `--charcoal` | `#333333` | Ghost button border, strong dividers |
| `--line` | `#262626` | Default 1px borders |
| `--text` | `#E0E0E0` | Body copy |
| `--muted` | `#9A9A9A` | Secondary copy, labels |
| `--cyan` | `#00BCD4` | Accent: links, focus ring, primary button |
| `--on-cyan` | `#001317` | Text on cyan fills |

Contrast check: `#00BCD4` on `#000000` = 9.1:1, `#001317` on `#00BCD4` = 9.1:1,
`#E0E0E0` on `#000000` = 16.5:1, `#9A9A9A` on `#000000` = 7.5:1. All pass WCAG AA.

## Typography

JetBrains Mono, weights 400/500/600/700, loaded from Google Fonts with a
`ui-monospace` fallback.

| Role | Size | Weight |
| --- | --- | --- |
| Hero display | `clamp(2.5rem, 5vw, 4rem)` | 700, tracking −0.035em |
| Section h2 | `1.5rem` | 700 |
| Card h3 | `1.0625rem` | 700 |
| Body | `1rem` / 1.6 | 400 |
| Small | `0.875rem` | 400 |
| Eyebrow / meta | `0.75rem` uppercase, tracking 0.14em | 500 |

Body copy is capped at 68ch.

## Shape & spacing

- Radii: `8px` (`--radius-sm`), `16px` (`--radius-md`), `24px` (`--radius-lg`).
- Base unit `0.5rem`; section padding `clamp(4rem, 8vw, 8rem)`.
- Container `1280px` max, `1.5rem` side padding.
- Grid only: hero 1.05fr/0.95fr split, projects 2 columns, stack 2×2 hairline
  grid, timeline 190px + 1fr, certifications `auto-fit`.

## Components

- **Primary button** — cyan fill, near-black text, 8px radius, min height 44px.
  Hover: 8% darker fill + `0 2px 8px` accent shadow. Active: `translateY(1px)`.
- **Ghost button** — transparent, `#333` border, body-colour text. Hover fills
  with `--panel`.
- **Card** — `--panel` surface, 1px `--line` border, 16px radius. Hover: border
  lightens, background lifts one step, `0 2px 8px rgba(0,0,0,.5)`.
- **Nav** — sticky, `z-index: 100`, active item cyan with a 2px underline that
  scales in from the left.
- **Chips / badges** — 8px radius, `--panel` fill, `0.75rem` text.
- **Terminal** — 16px radius, three window dots, `#0D0D0D` body, blinking cyan
  block cursor.
- **Inputs** — none in this build (no form; contact is `mailto:` and links).

## Motion

- Entrance: fade + `translateY(16px) → 0`, 420ms, `cubic-bezier(.16,1,.3,1)`.
- Hero items stagger 60ms apart; list items 80ms apart, capped at 5 steps.
- Hover/press: 200ms.
- Only `opacity` and `transform` animate.
- `prefers-reduced-motion: reduce` removes every animation and leaves content
  visible.

## Layout contract

- z-index: base `0`, sticky nav `100`, mobile menu overlay `200`, modal `300`,
  toast `500`.
- Section order: Hero → Projects → Stack → Experience → Certifications → Contact.
- Breakpoints: `960px` (hero stacks), `860px` (nav collapses, timeline stacks),
  `720px` (single column), `480px` (facts stack).
- Hero uses `100dvh` minus header, never `100vh`.

## Do / Don't

- No gradients. No emoji — inline SVG icons only.
- No shadows heavier than `0 2px 8px`.
- No 3-column equal feature rows.
- No placeholder or invented content: every project links to the real repo.
- Cyan is the only accent; never violet.
