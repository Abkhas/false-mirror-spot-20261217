# The False Mirror — drag the tide to expose 14 lies, or Mirrorwright Sable floods the last 6 causeways

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/false-mirror-spot-20261217/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/false-mirror-spot-20261217/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

**Drag the tide to expose 14 lies — or Mirrorwright Sable floods
the last 6 causeways.** Sable forged the right-hand estuary at
ebb, and her lies are painted, not alive. Scrub the big tide
slider from ebb to flood and every honest thing moves in both
twins: the waterline climbs, boats bob and rise, buoys climb,
the windmill sails turn, shadows swing, and reflections slide
and stretch across the water. A lie stays frozen at the tide it
was forged at — the sun's path that refuses to follow the sun,
sails that never turn, a buoy that keeps its ebb height at
flood, the inn sign relettered TIED INN, a third duck. Click a
lie in either twin; found lies ring in red, numbered, on both,
and the counter always says how many remain.

The atlas behind the scene: **28 estuaries × 24 tide-states × 18
hours = 12,096 plates**, 14 lies a plate, **169,344 differences**
across **124 kinds** of lie (30 scene objects × their allowed
stamps, counted from the anchor table). `node tools/verify.mjs`
audits every plate: all 12,096 signatures unique, every kind
used, lie centres at least 46px apart, and the atlas screen
re-runs the same audit live in the browser. The backdrop — sky,
hills, cottages, water — is identical on both twins by
construction, so every visible change is a clickable lie.

Wrong clicks cost 8 seconds and the streak; Hint costs 20
seconds and names one lying object, Blink costs 30 and flickers
every lie gold once. Sable floods one causeway every 45 seconds;
six floods and the village is cut off. The results screen names
every exposed lie and how it lied.

Play: open `game/index.html` in a desktop browser. Drag the
tide slider (or arrow keys), click lies, keys 1/2 for tools,
A for the atlas of false mirrors, N for the next plate.
No network, no build step.

Source layout: `game/src/catalogue.js` (estuaries, anchors,
stamps, plate generator and audit), `game/src/tide.js` (the
drag-the-tide mechanic: honest motion vs frozen lies),
`game/src/scene.js` (the twin estuary painting and reflections),
`game/src/main.js` (hunt, slider, tools, atlas and results),
`game/src/style.css`, `tools/verify.mjs`, `main.ts` (dossier).
MIT licensed.
