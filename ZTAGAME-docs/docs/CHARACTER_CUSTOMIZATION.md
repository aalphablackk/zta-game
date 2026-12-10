# Character Creation, Identity & Customisation

Status: approved design direction; implementation remains in a later phase.

## 1. Purpose

The player should recognise their character as *their* person. Character creation and customisation are expressive systems, not stat-optimisation screens. Appearance must never determine competence, access to opportunities, relationship worth or career eligibility. The character grows through lived experience while remaining recognisably the same person.

## 2. Character creation flow

1. **Welcome to Zero:** explain the premise: build a life that feels meaningful to you; there is no single correct definition of Alpha.
2. **Identity basics:** display name and optional pronouns; keep fields editable later and avoid asking for unnecessary personal information.
3. **Appearance:** body presentation presets, skin-tone range, face shape, eyes, brows, nose, mouth, hair styles/textures/colours, facial hair where supported, and optional marks/accessories. Use inclusive, non-stereotyped choices.
5. **Starting outfit:** choose from several free starter looks. All starter choices are cosmetic and equivalent in gameplay.
6. **Background:** optional life context that changes introductory dialogue and a few starting connections/resources, never locks a career. Include a neutral/skip choice.
7. **Starting direction:** choose a career aspiration or “I don't know yet”. The player can explore, combine roles or pivot later.
8. **First day:** enter the actual game world with a short guided first action, not a long tutorial wall.

## 3. Appearance model

Represent appearance as structured, versioned data: selected male/female avatar base, body/build preset, skin tone, face features, hair, facial hair where supported, outfit slots, colour variants and equipped accessories. Keep display name and optional pronouns as separate identity fields. Separate stable identity choices from changeable cosmetics. Use IDs from a content catalogue rather than storing asset URLs in the save. Missing/retired assets must fall back to a neutral supported asset.

## 4. Wardrobe and inventory

Slots: tops, bottoms, footwear, outerwear, hair, accessories and optional career-specific gear. Items carry `item_id`, slot, unlock source, cosmetic tags, compatible body/presentation tags, colour variants, owned/equipped state and optional condition. Items may be earned, bought with clearly disclosed in-game USD, gifted, crafted or unlocked through milestones. No loot boxes, paid currency or real-money advantage.

Clothing can express style identities (for example: comfortable, formal, street, performance, practical) and may affect *contextual presentation* in selected scenes, but must not gate core content or imply that expensive clothes make a person more valuable. Career gear may have functional effects only when clearly explained and separated from appearance.

## 5. Character progression and continuity

- Character appearance can change at any time through the wardrobe, barber/salon or relevant shop interactions; time and cost are shown before confirmation.
- NPCs may acknowledge a major style change as optional flavour, never as a persistent penalty.
- Outfit presets allow saved looks for work, performance, exercise, formal events and everyday life.
- The character preview updates immediately; the player can rotate/inspect where supported, with a simple static fallback on low-powered devices.
- Character customisation is accessible: keyboard/touch navigation, labels, high contrast, no colour-only choices and reduced-motion support.

## 6. Responsive presentation

On narrow screens, show a large character preview above a scrollable category/selection area; on wider screens use a two-column preview and wardrobe grid. Never force horizontal scrolling. Provide clear selected, owned, locked and equipped states, and show any cost before purchase.

## 7. Data and validation

The pure TypeScript engine owns unlock rules, item ownership, purchase validation and equipped-slot constraints. UI state only previews selections. Currency changes use integer USD cents and trusted transaction resolution. Saves store stable item IDs and appearance values, not arbitrary client-supplied prices or privileged asset paths.

## 8. Acceptance criteria

- A new player can create a distinct avatar and begin without buying anything.
- Every cosmetic starter option has equal gameplay value.
- The player can change outfits and save multiple looks.
- Item costs and unlock conditions are visible before commitment.
- Appearance never blocks a career, relationship, safe option or core event.
- Layout works at 320 px, 390 px, tablet and desktop widths.
- Missing catalogue assets do not break save loading.


## 9. Male and female avatar parity

- Character creation presents two equally prominent choices: Male and Female. The selection updates the avatar preview immediately.
- Each base must have a comparable range of skin tones, face options, hair styles, body/build presets, clothing fits and starter outfits. Do not make one option visibly more complete.
- The selection does not affect skill, energy, confidence, pay, romance eligibility, NPC respect, event frequency or career access.
- Clothing is tagged for fit/compatibility, not used to block expression; where a garment can be adapted across bases, provide the adapted version.
- Allow the player to revisit the avatar-base choice through a clearly labelled character editor. Confirm the visual change before saving; do not reset progression, relationships or owned items.
- Keep pronouns optional and independent. NPC dialogue uses the player's chosen pronouns when supplied and neutral phrasing otherwise.

## 10. Character creation acceptance additions

- Both Male and Female creation paths are fully usable and visually represented in the visual handoff.
- Switching avatar base in the editor preserves save integrity, inventory ownership, saved outfits where compatible, career progress and relationships.
- No system derives ability, personality or social value from avatar base, appearance, body/build or clothing.


## 10. Avatar base choice and presentation parity

At initial creation, present two clear avatar-base choices: **Male** and **Female**. This is a character presentation/base-model choice, not a gameplay class. Both options receive equivalent depth of customisation, starter clothing, animation coverage, story access, career access, relationship options and progression opportunities. The selection must not alter starting wealth, stats, skills, job eligibility, NPC treatment rules or event probability.

Keep optional pronouns and display name as separate editable fields; do not infer pronouns from the selected avatar base. Allow players to change hairstyle, clothing, accessories and other supported appearance details later. Any broader body/face customisation must remain compatible with the selected base and the available asset catalogue. Avoid stereotyping occupations, personality or relationship roles based on avatar selection.

**Acceptance criteria:** both avatar bases can complete the same tutorial and career/event paths; both can equip the same compatible cosmetic catalogue wherever assets support it; saves preserve appearance IDs and gracefully fall back if an asset is unavailable.


## 11. Starter wardrobe implementation note

The initial home-engine wardrobe exposes two shared starter hoodie options: `streetwear-hoodie-charcoal-01` and `streetwear-hoodie-violet-01`. Male and Female avatar bases may equip either option; the selected base only determines the default starter look. This is a deliberately small parity-safe starter set, not the completed wardrobe system. Owned-item inventory, broader slot compatibility validation, saved outfit presets, purchase/unlock provenance and rendered garment assets remain outstanding.
