# Design System — JN FIT&GYM

## Colour Tokens (`src/styles/tokens.css`)

| Token               | Value                    | Role                                             |
| ------------------- | ------------------------ | ------------------------------------------------ |
| `--bg-primary`      | `#0B0B0B`                | Primary canvas background                        |
| `--bg-secondary`    | `#111111`                | Alternating section surface                      |
| `--surface-carbon`  | `#1C1C1C`                | Elevated card / border backing                   |
| `--red-power`       | `#D93838`                | Display accents, rim highlights, section indices |
| `--red-interactive` | `#EF4444`                | Hover/focus ring highlights                      |
| `--red-deep`        | `#A91E24`                | Gradient shadows and deep accents                |
| `--text-primary`    | `#F5F5F5`                | Primary white copy and headlines                 |
| `--text-secondary`  | `#B8B8B8`                | Supporting paragraphs and links                  |
| `--text-muted`      | `#929292`                | Captions, disclaimers, snapshot labels           |
| `--border-subtle`   | `rgba(255,255,255,0.12)` | Hairline structural grids                        |

## Typography System (Self-Hosted WOFF2 via `@fontsource`)

- **Display**: `Anton` (`400`) — condensed, high-impact uppercase headlines (`clamp(68px, 8.8vw, 154px)` on desktop hero, scaling smoothly to mobile `clamp(44px, 13.5vw, 76px)`).
- **Condensed UI / Subheads**: `Barlow Condensed` (`600`, `700`, `800`) — eyebrows, buttons, category headers, navigation links, stats.
- **Body**: `Manrope` (`400`, `500`, `600`, `700`) — crisp legibility across descriptions, service summaries, and addresses.

## Button Hierarchy

- **Primary**: `#F5F5F5` fill with `#0B0B0B` text (turns `#D93838` on hover).
- **Secondary**: Dark translucent surface with `rgba(245,245,245,0.42)` outline.
- **Accent**: `#C82828` fill with `#FFFFFF` text for high-contrast WCAG AA readability.
