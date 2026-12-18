# Offline Drawing Engine Guide

## Pipeline (`src/engine/drawing/`)

1. **Coordinate Normalization (`toLogicalCoordinates`)**: Maps screen `(x, y)` to logical `(0..360, 0..420)` independent of device DPI or aspect ratio.
2. **Preprocessing (`normalizeStroke`)**:
   - `deduplicatePoints(points, 2.0)` removes redundant micro-jitter.
   - `smoothStroke(points, 1)` applies Chaikin corner-cutting while preserving endpoints.
   - `resamplePoints(points, 48)` creates 48 equidistant samples.
   - Computes `BoundingBox`, `length`, and `isClosed`.
3. **Shape Classification (`classifyShape`)**:
   - Computes `straightness`, `circularity` (radial CV), `cornerCount` (RDP simplification + angle threshold), and polygon fill ratio.
   - Classifies: `line`, `curve`, `arc`, `circle`, `ellipse`, `rectangle`, `triangle`, `polygon`, `v_shape`, `l_shape`, `u_shape`, `open_path`.
4. **Validation (`validateDrawing`)**:
   - Rejects empty drawings (`EMPTY_DRAWING`) and accidental taps < 14 logical units (`TAP_TOO_SHORT`).
   - Checks `forbiddenZones` (`HIT_FORBIDDEN_ZONE`) and `permittedBounds` (`OUT_OF_BOUNDS`).
   - Evaluates `shape_in_zone`, `template_match` (unit-square normalized chamfer distance), `connect_anchors`, `region_coverage`, `multi_stroke_parts`, and `physics_rescue`.
