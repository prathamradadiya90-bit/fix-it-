# Bug Fix Report

During automated testing and static analysis, the following real issues were identified and permanently fixed:

1. **Square vs. Circle Misclassification (`shapeRecognizer.ts`)**:
   - *Root Cause*: Squares with equal aspect ratio had radial CV `circularity ≈ 0.77`, triggering the `circularity >= 0.62` circle branch before checking `cornerCount` and `fillRatio`.
   - *Fix*: Added `computePolygonArea` fill-ratio check and seam-corner counting for closed shapes, and prioritized `rectangle` classification when `cornerCount >= 4` or `(cornerCount === 3 && fillRatio >= 0.72)`.
2. **Smooth Arc Misclassification (`shapeRecognizer.ts`)**:
   - *Root Cause*: `rdpSimplify` with `epsilon = max(6, diag * 0.08)` simplified 120°–140° arcs into 3 points with a single ~45° vertex, triggering `l_shape`/`v_shape`.
   - *Fix*: Tightened RDP epsilon to `max(4, diag * 0.05)` and raised sharp-corner angle threshold to `50°` so smooth arcs classify as `arc`/`curve`.
3. **Ramp Sliding Physics (`rescuePhysics.ts`)**:
   - *Root Cause*: Tangent vector direction in `ramp` mode could oppose `dirX` when normal `nx` was near zero or negative.
   - *Fix*: Oriented the tangent vector `(tx, ty)` explicitly along `dirX` (`if (tx * dirX < 0) negate`) so the actor always slides smoothly down toward `goalZone`.
4. **Obstacle-Detour Solution Fixtures (`connectRepairLevels.ts`)**:
   - *Root Cause*: Default straight-line solution fixtures in `cr-04-detour`, `cr-08-core`, `cr-17-bee`, and `cr-20-squirrel` intersected their central `forbiddenZones`.
   - *Fix*: Added `solutionStrokes` override support in `ConnectRepairSpec` and provided curved detour fixtures around each obstacle.
5. **React Compiler & Skia Path Typing (`DrawingCanvas.tsx`, `index.tsx`, `play/[levelId].tsx`)**:
   - *Root Cause*: `useRef(...).current` during render, ref reads inside `useMemo`, `setState` in `useEffect`, and `Skia.Path.MakeFromSVGString` typing in Skia v2.14.
   - *Fix*: Replaced with `useState` lazy initializers, `key={level.id}` remounting, pure `setActivePoints` functional updaters, and `Skia.Path.MakeFromSVGString`.
