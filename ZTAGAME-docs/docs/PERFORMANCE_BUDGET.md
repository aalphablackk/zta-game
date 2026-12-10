# ZTA Runtime Performance Budget

**Status:** mandatory acceptance contract for Phase 2.5 onward  
**Applies to:** mobile-first home hub, scenes, mini-games, wardrobe, city and future content packs.

ZTA must feel immediate on ordinary mid-range phones, not only on a developer workstation. Performance is a product requirement. A visually rich screen that blocks input, downloads the entire asset library or stutters during ordinary play is not accepted.

## 1. User-perceived performance targets

Measure production builds on a representative mid-range Android device and throttled mobile network. Record device, browser, network profile, build commit and test date with every result.

| Metric | Target | Hard failure |
|---|---:|---:|
| Largest Contentful Paint (LCP) | <= 2.5 s | > 4.0 s |
| Interaction to Next Paint (INP) | <= 200 ms | > 500 ms |
| Cumulative Layout Shift (CLS) | <= 0.10 | > 0.25 |
| First usable interaction | <= 2.0 s | > 3.5 s |
| Main-thread long task during normal hub use | none > 50 ms | repeated blocking tasks |
| Scene transition feedback | <= 100 ms | no feedback > 300 ms |
| Input response | next frame / <= 100 ms | visible input lag |
| Animation | target 60 fps | sustained < 45 fps on supported mid-range devices |

Targets are measured in production mode, not the development server. Report p75 for field metrics when real-user monitoring is introduced.

## 2. Initial-load and transfer budgets

- Initial route JavaScript: target <= 200 KB gzip; hard review threshold 250 KB gzip.
- Initial critical CSS: target <= 60 KB gzip; hard review threshold 80 KB gzip.
- Initial image/font transfer: target <= 500 KB before first interaction, excluding explicitly user-requested optional content.
- Initial route total transfer: target <= 1.0 MB compressed on the first visit.
- No full-library preload. Load only the current scene's critical assets.
- Use responsive image variants and modern formats (AVIF/WebP where supported); do not ship oversized source artwork to small screens.
- Fonts: one primary family with limited weights; use system fallbacks and font-display: swap.
- Audio must not autoplay or download the complete soundtrack on initial load.

These are budgets, not claims about the current build. Measure actual output before marking them passed.

## 3. Runtime architecture rules

1. Keep simulation functions pure and synchronous, with bounded work per action. Do not run world-wide simulation loops on every React render.
2. Keep UI state separate from canonical game state. Update only the changed slice; avoid broad subscriptions that rerender the whole game shell.
3. Memoize expensive derived data only where profiling shows a real cost. Do not add memoization blindly.
4. Keep the first playable home route lean. Load wardrobe previews, city districts, career packs, minigame engines and large atlases on demand.
5. Preload only the next likely scene after a player action or idle opportunity; cancel obsolete requests and never block input on speculative preload.
6. Use explicit asset dimensions/aspect ratios to prevent layout shifts. Decode large images before revealing a scene where practical.
7. Use CSS transforms and opacity for motion. Avoid animating layout properties, large blur filters, expensive shadows or full-screen backdrop filters on low-end devices.
8. Respect prefers-reduced-motion and provide a non-animated state. Do not run decorative motion while the page is hidden.
9. Pause scene loops, audio and timers when a scene is inactive or the document is hidden. The game calendar advances only through explicit simulation actions.
10. Use stable asset IDs and a typed manifest lookup. Missing assets must show a lightweight fallback and must never crash the scene.
11. Keep rendering resolution and image sizes appropriate to the viewport and device pixel ratio; cap unnecessarily high DPR for large canvas scenes.
12. Keep persistence writes small and off the critical interaction path. Debounce non-critical writes, preserve explicit save boundaries, and handle quota errors without blocking gameplay.

## 4. Asset delivery rules

- Separate critical scene assets from optional content packs.
- Use a scene-level manifest to request only assets needed by the active scene.
- Deduplicate shared textures and cache decoded assets with bounded memory.
- Release scene-specific resources when leaving heavy scenes; do not retain every minigame atlas in memory.
- Prefer SVG for scalable interface icons and appropriately sized raster artwork for painted scenes.
- Do not render 512x512 source sprites at tiny icon sizes when a compact derivative is available.
- Compress transparent PNGs or provide WebP/AVIF derivatives where alpha and browser support allow.
- Keep audio files short, normalized, streamed/loaded on demand and user-controllable.

## 5. Required performance test matrix

Run on 320, 360, 390, 768, 1024 and 1440 CSS-pixel viewports. Include:
- cold first load and warm repeat load;
- new game, saved game restore and corrupted-save recovery;
- select each home object, preview an action and confirm it;
- repeated interactions for at least 10 minutes;
- enter and leave a heavy scene/minigame;
- switch between mobile and desktop layout;
- background/foreground tab transitions;
- reduced-motion mode and keyboard/touch interaction;
- slow 4G and CPU throttling.

Record screenshots and traces for regressions. Test the production build and do not use development-mode timing as an acceptance result.

## 6. CI and release gates

- Unit tests must prove simulation complexity is bounded and deterministic; no browser APIs or network calls inside the pure engine.
- Build output must be inspected for route JS/CSS size and unexpected large dependencies.
- A performance budget regression blocks release until explained and approved.
- Lighthouse mobile: Performance >= 90, Accessibility >= 95, Best Practices >= 95 as a release goal; investigate any score below 85.
- No release may claim "fast" without recorded production measurements on a representative mobile device.
- Visual polish must not introduce continuous off-screen animation, layout thrashing or avoidable re-renders.

## 7. Current status

The repository has not yet recorded production Lighthouse/Web Vitals measurements for the playable home slice. Therefore all targets above are **acceptance targets, not measured results**. Phase 2.5 remains open until functional, responsive and performance checks are completed together.
