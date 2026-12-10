# Expanded Mini-game Mechanic Props — MG-13 to MG-26

Date: 2026-12-10
Status: generated-unintegrated; not runtime-integrated.

## Source basis
The 14 additional mechanic names and interaction descriptions are taken from Section 14.1 of `ZTAGAME-docs/docs/MINIGAMES.md`. This batch does not invent extra mechanic IDs or separate game engines.

## Contents
Fourteen editable 512×512 SVG mechanic props: Read the Room, Quiz Sprint, Trade & Haggle, Budget Balancer, Steady Trace, Balance Stack, Route Planner, Mix Lab, Clue Board, Pace Meter, Aim & Shoot, Plate Spinner, Tune Dial and Calm Reset.

Stable IDs, paths, anchors, provenance and reuse are in `public/assets/minigames/props/expanded-manifest.json`. A contact sheet is included.

## Automated checks
All 14 SVGs parse as XML, declare 512×512 viewBoxes and render to PNG previews.

## Acceptance gates
These are visual props only, not playable implementations. The seven documented family engines, controls, accessible alternatives, scene prompts, result/aftermath states, readiness parameters, deterministic scoring and runtime mapping must be implemented and tested separately. MG-26 Calm Reset must remain non-failing as specified in MINIGAMES.md.


## Expanded background plates
The same MG-13–MG-26 catalogue also has fourteen 1600×900 SVG background plates in `public/assets/minigames/backgrounds/`, with stable IDs registered in the canonical manifest. The combined mini-game background set now covers MG-01–MG-26. All fourteen expanded backgrounds parse as XML and render to preview images.

These backgrounds are presentation assets only; they do not implement controls, mechanics, accessibility alternatives, deterministic scoring or result/aftermath behavior.
