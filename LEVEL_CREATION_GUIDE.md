# Level Creation Guide

All puzzles conform to `LevelDefinition` in `src/types/level.ts` (`LEVEL_SCHEMA_VERSION = 1`).

## Adding a New Level

1. Choose the appropriate builder in `src/levels/builders.ts`:
   - `buildMissingPartLevel`
   - `buildConnectRepairLevel`
   - `buildDrawRescueLevel`
   - `buildThinkDifferentlyLevel`
2. Define:
   - Unique `id` and `chapterId`
   - Concise `objective` and `accessibilityDescription`
   - Hand-drawn `elements` (`IllustrationElement[]`) using `INK_OUTLINE` (`#23202A`)
   - `validationRules` (and optional `alternativeSolutions`, `forbiddenZones`, `anchors`)
   - `solutionStrokes` fixture in `hints`
3. Add the level to the corresponding file in `src/levels/data/`.
4. Run `npm test` — `src/__tests__/levelCatalog.test.ts` automatically runs `validateLevelCatalog(LEVELS)` to verify IDs, bounds, anchors, assets, and that `hints.solutionStrokes` passes `validateDrawing()`.
