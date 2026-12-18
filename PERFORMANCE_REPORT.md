# Performance Report

## Optimizations Implemented

- **No Per-Touch Validation**: `DrawingCanvas` only appends deduplicated points (`>= 2.2` logical units apart) during `onUpdate` and runs `validateDrawing()` once after `onEnd` (with a 180ms–650ms debounce for multi-stroke puzzles).
- **Bounded Resampling**: `normalizeStroke()` resamples strokes to 48 points (`32` for template matching), keeping `chamferDistance` and `simulateRescuePhysics` O(1) bounded.
- **Measured Validation Speed**: In `src/__tests__/drawingEngine.test.ts`, 100 consecutive stroke normalizations + validations completed well under 250ms in Node/Jest.
- **Vector Scene Rendering**: All 100 puzzle illustrations are lightweight declarative vector primitives rendered via `react-native-svg`, avoiding large bitmap decoding overhead and keeping APK/AAB size compact.
