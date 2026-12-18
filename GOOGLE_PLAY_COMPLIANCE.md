# Google Play & App Store Compliance Guide

## Verified Configuration (`app.json`)

- **Android Package**: `com.fixitgames.drawsolve`
- **iOS Bundle Identifier**: `com.fixitgames.drawsolve`
- **Orientation**: Portrait (`"orientation": "portrait"`)
- **App Bundle (`.aab`)**: Configured in `eas.json` (`"buildType": "app-bundle"`) and Gradle `bundleRelease`.
- **Permissions**: Minimal — only `AD_ID` for AdMob. No sensitive permissions.
- **Intellectual Property**: 100% original code, vector illustrations, puzzles, and brand assets.
- **Minimum Functionality**: 100 playable levels, 17 functional screens, offline drawing & physics engines, daily challenges, achievements, cosmetics, and backup/restore.

## Store Listing Information (Ready to Paste into Google Play Console)

- **App Name**: Fix It! — Draw & Solve
- **Short Description (<= 80 chars)**: Draw the missing piece, connect circuits, and rescue cute characters offline!
- **Category**: Puzzle
- **Content Rating**: Everyone (PEGI 3 / ESRB E) — no violence, no gambling, no user-generated public content.
- **Privacy Policy URL**: Host `PRIVACY_POLICY.md` on your public website and paste the URL in Play Console.
