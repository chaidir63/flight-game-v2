# Bingo Dawn — Kalahari Serum Run

A single page canvas flight game about a bush pilot carrying serum between clinics over the Kalahari salt pans. The default chase camera shows a built aircraft, prop blur, rolling horizon, salt pans, rivers, acacia clusters, mesas, dunes, a growing target ring and a shadow on approach.

Open `game/index.html` directly via `file://`, or run `node serve.ts` and visit `http://localhost:8080`. The named JavaScript files load as classic scripts in dependency order, without a build step or network dependencies.

## Controls

- Arrow keys or WASD: pitch and roll
- Shift / Control: throttle up / down
- Space: divert around or push through a storm wall
- P: pause
- R: restart career (or repair in the refit bay)
- U: upgrade aircraft in the refit bay
- Enter: log a landing and launch the next sortie

Career mode has 12 sorties, 4 aircraft, 18 refits and deterministic seeded flight conditions. Landings are graded by touchdown speed, sink rate and centerline error. Use `?scene=cover`, `?scene=storm`, `?scene=touchdown`, or `?scene=season` for deterministic capture scenes.
