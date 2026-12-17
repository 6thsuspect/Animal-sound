# Animal Friends

A gentle, toddler-friendly animal sound explorer. The Android app reuses the React interface, hand-drawn SVG animal artwork, catalogue, and bundled recordings from this repository through a Capacitor Android shell.

## What it does

- Explore over 100 animals with animated, custom-drawn artwork.
- Tap to hear an animal, swipe or use the large arrow buttons to browse, or let **Play all** move through the collection.
- Open the animal picker to jump straight to a friend.
- Press and hold the grown-ups button for usage notes and per-recording attribution.
- Play offline: animal recordings are bundled with the app; there are no accounts, ads, purchases, or runtime network requests.
- Android system Back closes an open picker or grown-ups panel before exiting the app.

## Run the web app

Requirements: Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

To verify the production bundle:

```sh
npm run build
```

## Build the Android app

Requirements: Node.js 20.19+ or 22.12+, JDK 21, and Android SDK Platform 35. Android Studio can provide the JDK and SDK.

```sh
npm ci
npm run android:sync
npm run android:open
```

In Android Studio, choose **Build > Build Bundle(s) / APK(s) > Build APK(s)**. For a command-line debug APK:

```sh
cd android
./gradlew assembleDebug       # macOS / Linux
# gradlew.bat assembleDebug   # Windows
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`. On pushes to an `arena/**` branch, the GitHub Actions build also uploads a short-lived APK artifact and places a copy at `android-release/Animal-Friends-debug.apk` on that branch for direct download. Re-run `npm run android:sync` after changing the web UI, artwork, catalogue, or sounds. Synced web assets are intentionally ignored by Git and regenerated from `dist/`.

The project ID is `com.animalfriends.toddlers`; the displayed app name is **Animal Friends**. A debug APK is for testing/sideloading, not Google Play. Configure and protect your own release signing key before publishing; no production signing key is included here.

## Where things live

- `src/App.tsx` — animal player and touch interactions
- `src/components/Overlays.tsx` — animal picker and grown-ups panel
- `src/art/` — reusable SVG animal illustrations and animation helpers
- `src/data/catalog.ts` and `src/data/animals.ts` — animal metadata and local sound URLs
- `src/sounds/` and `src/data/credits.json` — bundled recordings and attribution
- `android/` — Capacitor Android project

Recording credits and license details are also shown inside the app. See `src/data/credits.json` for the complete attribution data.
