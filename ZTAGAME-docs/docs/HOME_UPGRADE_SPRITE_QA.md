# Home Functional Upgrade Sprites — QA

Date: 2026-12-10
Status: generated-unintegrated; not runtime-integrated.

## Contents
Fifteen editable 512×512 SVG sprites provide three visual tiers for five upgrade families: computer setup (basic laptop, desktop, high-performance workstation), kitchen (starter, improved, premium), bathroom (basic, improved, premium), entertainment (basic TV, large display, premium media) and lighting/decor (basic, coordinated, premium).

Stable IDs, family and tier ordering are in `public/assets/home/upgrades/manifest.json`.

## Automated checks
All 15 SVGs parse as XML, declare 512×512 viewBoxes and render to PNG previews. A contact sheet is included.

## Acceptance gates
Engine owns price, ownership, prerequisites and functional modifiers. Validate object footprints, placement compatibility, depth order, visible installed-state changes, mobile layout and scene mapping before production approval.
