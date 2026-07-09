# Workspace Rules for lively-pasteur

## 1. Obsidian Vault Maintenance
- This project contains an Obsidian vault located at the root directory in the `obsidian/` folder.
- After every significant change or milestone, the agent MUST update the relevant notes inside the `obsidian/` folder (e.g., `Development Log.md`, `Active Tasks.md`, `Design System.md`).
- Before starting any new development or checking history, the agent should read the contents of the `obsidian/` folder (starting with `Home.md`) to get up to speed quickly on context, architecture, design system, and tasks.

---

## 2. Premium Design Standards (Stitch Archetype)
When developing high-end modern interfaces (excluding brutalist contexts):
- **Typography**: `Inter` is BANNED for premium contexts. Use `Geist`, `Satoshi`, `Cabinet Grotesk`, or `Outfit` for display (weight 700-900, tight tracking `-0.025em`, leading `1.1`). Body text should use the same family at weight 400 (leading `1.65`, 65ch max-width).
- **Accents**: Select exactly ONE accent color per project (e.g., Emerald Signal `#10B981`, Electric Blue `#3B82F6`, Deep Rose `#E11D48`, or Amber Warmth `#F59E0B`). Avoid neon AI-Purple gradients.
- **Visual Composition**:
  - Center-aligned Hero layouts are BANNED. Use asymmetric splits or left-aligned structures.
  - The "3 equal cards in a row" pattern is BANNED for features. Use asymmetric Bento grids or zig-zag rows.
  - Card elements must use a very diffused shadow (wide spread, 40px blur, -15px offset) with a 1px semi-transparent border and high radius (`2.5rem`).
- **Responsive Layout**: Revert multi-column bento grids to 100%-width stacked blocks on mobile (< 768px). Never allow horizontal scroll overflow.

---

## 3. Technical & Telemetry Design (Brutalist Archetype)
When building raw, tactical, or data-dense telemetry interfaces:
- **Swiss Industrial Mode**: Off-white substrate background (`#F4F4F0`), carbon ink text (`#111111`), and hazard red accents (`#E61919`). All layout borders exactly 90 degrees (no border-radius).
- **Tactical CRT Mode**: Emissive phosphor text (`#EAEAEA`) on dark gray substrate (`#121212`). Apply CSS CRT scanline backgrounds and global SVG noise filters.
- **Grids & Compartments**: Define strict `display: grid; gap: 1px;` dividing lines. Decorate headers and telemetry readouts with ASCII markers (e.g. `[ STATUS ]`, `>>>`).

---

## 4. Development Anti-Patterns (Strictly Banned)
- **No Emojis**: Emojis are completely banned in the UI, code comments, and alt texts.
- **No Generic Placeholders**: Never use generic names like "John Doe", "Sarah Chan", "Acme", or "Nexus". Use organic, specific data.
- **No AI Copywriting Clichés**: Words like "Elevate", "Seamless", "Unleash", "Next-Gen", "Revolutionize", and "Transform" are strictly BANNED from code, content, and logs.
- **No Circular Spinners**: Standard circular loading indicators are banned. Use proportional skeleton shimmers exclusively.
- **No Layout Overlaps**: Text, headers, and media layers must never stack on top of each other via absolute positioning unless building standard nav/modal overlays.
- **No Inline Flex Calc**: Flexbox percentage math (e.g. `calc(33% - 1rem)`) is banned. Use CSS Grid for structural layout.
