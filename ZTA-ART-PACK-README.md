# ZTA Art Direction Pack — Initial Pass

Extract this ZIP into the repository root, preserving folders.

## Included
- `public/assets/world/starter-room-background.webp` — original clean room environment artwork (1600×900). Intended as the room scene background.
- `docs/art/visual-reference-life-hub.webp` — generated visual concept reference only. It includes illustrative UI text and values; do not use it as live UI or authoritative data.

## Production rules
- Keep HUD, labels, buttons, player values and interactions as real UI, never baked into environment artwork.
- Furniture must become separate, independently selectable assets.
- Player characters must be separate transparent sprites with consistent views, idle/walk/use poses and outfit layers.
- All gameplay state remains authoritative in the existing TypeScript simulation engine.
- Keep this file as asset provenance documentation. Review generated assets before production use.
