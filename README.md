# Samary City Build

Android build of the supplied Three.js city-building game.

GitHub Actions builds a debug APK on every push to `main` and uploads it as the `samary-city-build-apk` workflow artifact.

The game is offline single-player; local save slots are retained.

## Required source bundle
Upload `samary-city-build-source.zip` to the repository root (do not extract it). The ZIP must contain the `samary-city-build/` folder with the original game, branded icon, splash/loading artwork, and Capacitor files. The push will start the Android APK workflow.
