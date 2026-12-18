# Architecture — Fix It! — Draw & Solve

## Directory Structure

```
src/
├── app/                   # Expo Router screens (17 routes + _layout.tsx)
├── components/            # Shared UI & Canvas (DrawingCanvas, SceneRenderer, SketchButton, ScreenHeader)
├── engine/
│   ├── drawing/           # Geometry, shapeRecognizer, validator
│   ├── physics/           # Deterministic 2D rescuePhysics
│   └── progression/       # Achievements, cosmetics, unlock rules
├── levels/
│   ├── builders.ts        # Typed level & geometry builders
│   ├── chapters.ts        # 10 themed chapters
│   ├── catalog.ts         # 100-level catalog + UTC daily challenge selector
│   ├── levelValidator.ts  # Automated schema & solution fixture validator
│   └── data/              # missingPartLevels, connectRepairLevels, drawRescueLevels, thinkDifferentlyLevels
├── services/              # feedbackService (Haptics), adService (AdMob), purchaseService
├── store/                 # Zustand stores + AsyncStorage persistence & migrations
├── theme/                 # Light/Dark design tokens & spacing/radii
└── types/                 # Strict TypeScript definitions (drawing, level, progression)
```

## Separation of Concerns

- **Game & Recognition Logic (`src/engine/`)**: Pure TypeScript modules with zero React/UI dependencies. Runs identically in Jest and on iOS/Android.
- **Level Data (`src/levels/`)**: Versioned (`LEVEL_SCHEMA_VERSION = 1`), declarative data separated from rendering and validation.
- **Presentation (`src/app/`, `src/components/`)**: Thin React Native / Skia / SVG views consuming stores and engine functions.
- **Persistence (`src/store/`)**: Versioned Zustand stores persisted via AsyncStorage with safe sanitization (`migrateAndSanitizeProgress`) and manual JSON backup/restore.
