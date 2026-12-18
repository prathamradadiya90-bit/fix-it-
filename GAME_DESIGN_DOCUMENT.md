# Game Design Document — Fix It! — Draw & Solve

## Core Loop

1. Present an illustrated puzzle scene (`360x420` logical canvas) with a clear, concise objective.
2. Player draws directly on the scene using one finger.
3. Touch coordinates are normalized to logical space and rendered via Skia.
4. On stroke completion (with multi-stroke debounce), `validateDrawing()` evaluates the strokes.
5. **Success**: Reveals completion illustration, character reaction, gentle haptic feedback, awards stars (without duplicating on replay), and unlocks chapters/cosmetics/achievements.
6. **Needs Adjustment**: Displays a helpful, non-punitive nudge (e.g., *"Careful! Avoid drawing over the protected or hazard area."*) and allows immediate retry, undo, or progressive hints.

## Four Gameplay Modes

1. **Missing Part (35 levels)**: Draw missing components of everyday objects, animals, vehicles, tools, and fantasy items.
2. **Connect & Repair (25 levels)**: Restore electrical circuits, water pipes, roads, and matching color terminals while avoiding hazards.
3. **Draw & Rescue (20 levels)**: Build bridges, ramps, covers, and barriers tested by a deterministic 2D physics simulator.
4. **Think Differently (20 levels)**: Visual reasoning, pattern completion, shading, and observation puzzles with fair clues.

## Hint & Progression System

- **4-Stage Progressive Hints**:
  1. Contextual text clue (free)
  2. Dashed target region highlight (free)
  3. Partial outline guide (rewarded hint / offline fallback)
  4. Full solution guide (rewarded hint / offline fallback)
- **Daily Challenge**: Deterministic FNV-1a hash of the `YYYY-MM-DD` UTC date key selects a daily puzzle. Duplicate daily rewards are prevented.
