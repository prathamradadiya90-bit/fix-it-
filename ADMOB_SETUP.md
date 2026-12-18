# AdMob Setup Guide

## Current Configuration

`app.json` and `src/services/adService.ts` currently use **Google's official Test App IDs and Test Ad Unit IDs**:

- **Android Test App ID**: `ca-app-pub-3940256099942544~3347511713`
- **iOS Test App ID**: `ca-app-pub-3940256099942544~1458002511`
- **Android Test Interstitial**: `ca-app-pub-3940256099942544/1033173712`
- **Android Test Rewarded**: `ca-app-pub-3940256099942544/5224354917`

## Before Production Release

1. Create an app in your Google AdMob console.
2. Replace `androidAppId` and `iosAppId` in `app.json`.
3. Replace the production unit IDs in `src/services/adService.ts` (`AD_UNIT_IDS`).
4. Rebuild the native Android `.aab` / iOS `.ipa` so the updated `AndroidManifest.xml` / `Info.plist` metadata is baked in.
