# Google Play Data Safety Guide

Based on the actual SDKs and behavior of **Fix It! — Draw & Solve**:

- **Does the app collect or share user data?**
  - **App core gameplay**: No personal data collected, no backend, no analytics SDKs, no crash-reporting SDKs.
  - **Google Mobile Ads SDK (`react-native-google-mobile-ads`)**: When ads are active (non-Ad-Free users), the AdMob SDK may collect:
    - *Device or other IDs* (Advertising ID) — Collected, Ephemeral/Shared with Google AdMob for Advertising/Marketing.
    - *App activity / Diagnostics* (Ad impressions/clicks) — Collected by AdMob SDK for Advertising & Fraud prevention.
- **Data Encryption**: AdMob SDK traffic uses HTTPS/TLS in transit.
- **Data Deletion**: No user accounts exist; local progress is deleted on uninstall or via in-app Reset.
- **Permissions**: Only `com.google.android.gms.permission.AD_ID` (declared in `app.json` for AdMob). No camera, microphone, location, contacts, or storage permissions.
