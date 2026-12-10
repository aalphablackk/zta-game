# Original Background Music Loops — QA

Date: 2026-12-10
Status: generated-unintegrated; not runtime-integrated.

## Contents
Four original 20-second stereo 22.05 kHz 16-bit PCM WAV loops: home calm, city day, career focus and mini-game energy. The music is procedurally composed and synthesized from generated chords, melody, bass and percussion; no samples or third-party compositions are used.

Stable IDs, loop flags, durations and provenance are in `public/assets/audio/music/manifest.json`. The combined audio manifest includes the 16 earlier SFX/ambience files plus these four BGM tracks.

## Automated checks
WAV headers and sample data validate for stereo 22.05 kHz, 16-bit PCM and non-empty frames.

## Acceptance gates
Human listening review, seamless loop QA, dynamic mixing, volume/mute controls, platform playback and accessibility remain outstanding. Do not mark production-approved until listen-tested in the running game.
