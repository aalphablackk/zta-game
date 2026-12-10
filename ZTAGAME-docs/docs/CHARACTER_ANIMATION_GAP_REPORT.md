# Character Animation Production Gap Report

The canonical shared animation vocabulary contains 25 named animations. The current working package does not contain production sprite sheets or rig atlases for these animations.

`public/assets/characters/animations/manifest.json` tracks all 25 as `not-produced` and deliberately leaves frame counts, views and anchors unspecified rather than inventing them.

Required work: author consistent player/NPC rigs, create the documented directional and interaction loops, retain frame metadata and anchors, validate gender/body parity, integrate with the scene renderer and review the animations in-game. Do not mark animation production complete until the actual frame/rig assets exist and pass those gates.
