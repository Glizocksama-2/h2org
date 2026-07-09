# Design System

Specifications and visual design system definitions used in the website.

## Color Palette

### Core Brand Colors
| Variable | Value (HEX/RGBA) | Description |
| :--- | :--- | :--- |
| `--navy` | `#0F1B2D` | Main background (dark sections, headers) |
| `--navy-mid` | `#1B2B4B` | Medium navy shade |
| `--navy-light` | `#243554` | Light navy accent shade |
| `--teal` | `#00B4C5` | Primary brand action color |
| `--teal-dark` | `#0096A0` | Hover state brand color |
| `--teal-glow` | `#5EEEF5` | Highlight text and glow effect color |
| `--teal-muted` | `rgba(0,180,197,0.12)` | Background tint for icons/cards |

### Semantic Colors
| Variable | Value | Description |
| :--- | :--- | :--- |
| `--amber` | `#F5A623` | Warnings / Status (Planned projects) |
| `--green` | `#22C55E` | Success / Primary CTAs (Donations) |
| `--green-dark` | `#16A34A` | Success hover state |

### Neutrals
| Variable | Value | Description |
| :--- | :--- | :--- |
| `--white` | `#FFFFFF` | Base text and light section backgrounds |
| `--off-white`| `#F7F9FC` | Secondary light backgrounds |
| `--text` | `#0F172A` | Primary body text color (dark gray) |
| `--text-muted`| `#64748B` | Secondary/placeholder text color |
| `--gray-50` to `--gray-800` | Slates | Slate scale for borders, cards, and text |

---

## Typography

- **Headings (`h1`, `h2`, `h3`, `h4`, `h5`)**:
  - Font Family: `'Outfit'`, sans-serif
  - Weights: `700` to `900` (Tight tracking `-0.025em`, leading `1.1`)
- **Body & Controls**:
  - Font Family: `'Outfit'`, sans-serif
  - Weights: `400` (leading `1.65`, 65ch max-width)

---

## UI Components & Border Radii

- **Small Radius (`--radius-sm`)**: `8px` — Used for small details, tag badges, simple buttons.
- **Medium Radius (`--radius-md`)**: `14px` — Used for testimonial cards, gallery items, regular buttons.
- **Large Radius (`--radius-lg`)**: `20px` — Used for standard page section grid cards (Impact, About, Projects).
- **Extra Large Radius (`--radius-xl`)**: `28px` — Used for major interactive panels (Donation form card).

---

## Shadows & Effects

- **Base transition**: `0.3s cubic-bezier(0.4, 0, 0.2, 1)`
- **Shadows**:
  - `--shadow-sm`: `0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)`
  - `--shadow-md`: `0 4px 16px rgba(0,0,0,0.08)`
  - `--shadow-lg`: `0 12px 40px rgba(0,0,0,0.12)`
  - `--shadow-glow`: `0 0 30px rgba(0,180,197,0.25)`
