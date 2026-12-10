# NPC Portrait Starter Batch — QA

Date: 2026-12-10
Branch: `feature/phase-2-core-engine`
Status: generated-unintegrated; no runtime integration.

Eight distinct NPC portrait crops were exported as 384×384 transparent RGBA PNGs with stable IDs. Intended reuse: dialogue, relationships, career scenes and events. The art is a starter supporting cast, not the full 20–30 important NPC identities specified by the catalogue.

## Automated checks
- All eight exports have 384×384 dimensions.
- All four canvas corners are fully transparent.
- Every portrait has a non-empty alpha bounding box.
- A contact sheet and source sheet are retained in the working package.

## Assets
- `npc-mentor-professional-male`
- `npc-creative-partner-female`
- `npc-elder-craftsman-male`
- `npc-athlete-competitor-male`
- `npc-medical-professional-female`
- `npc-creator-musician-male`
- `npc-community-leader-female`
- `npc-elder-community-mentor-female`

## Acceptance gates
Manual review remains required for hair edges, shoulders, white clothing and checkerboard fringe. Do not mark approved until native-size review, repository placement, renderer loading and in-game checks pass.

The canonical `src/content/assets/manifest.json` registers all eight NPC portrait IDs and the batch metadata. The working package contains the eight individual PNGs, source sheet, contact sheet and per-batch manifest. The binary images are not yet committed to the repository.
