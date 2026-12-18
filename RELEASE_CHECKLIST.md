# Release Checklist — Fix It! — Draw & Solve

- [x] TypeScript strict compilation (`npx tsc --noEmit`) — 0 errors
- [x] ESLint (`npx expo lint`) — 0 errors, 0 warnings
- [x] Automated test suite (`npx jest --ci --runInBand`) — 19/19 passing (100/100 levels validated)
- [x] App icons & Google Play Store Feature Graphic generated
- [ ] Replace AdMob test IDs with your live AdMob App IDs & Ad Unit IDs
- [ ] Connect Google Play Billing / Apple StoreKit product `fixit_premium_ad_free` in `src/services/purchaseService.ts`
- [ ] Host `PRIVACY_POLICY.md` at a public HTTPS URL for Play Console & App Store Connect
- [ ] Sign Android `.aab` with your production upload keystore (`android/app/my-upload-key.keystore`) before uploading to Google Play Console
- [ ] Enroll in Apple Developer Program & configure provisioning profiles for iOS App Store submission
