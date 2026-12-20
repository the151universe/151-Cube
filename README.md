# 151 Cube

Learn the 2x2 cube by heart: Ortega (12 cases), then CLL (42) and EG (128). Android, or any browser.

Part of The 151 Universe family of apps.

## Download

Version 0.1.1, from the [latest release](https://github.com/FrankTheRagnetto/151-Cube/releases/latest):

- **Android**: [151-cube.apk](https://github.com/FrankTheRagnetto/151-Cube/releases/latest/download/151-cube.apk)
- **Any computer (Windows, macOS, Linux)**: [151-cube-web.zip](https://github.com/FrankTheRagnetto/151-Cube/releases/latest/download/151-cube-web.zip) – unpack it and open `index.html` in your browser. Nothing to install, works offline.

**Android** – download the APK on the phone, open it and allow your browser to install apps when Android asks. If you already have a copy of this app that you built yourself, uninstall it first: Android does not update an app signed with a different key. Release APKs are signed with the certificate SHA-256 `BA:F6:6C:75:55:C0:EE:8A:72:ED:FF:86:93:2B:78:A5:97:37:A5:8E:F8:B0:FE:D2:27:D2:D9:D6:8C:64:8F:B1` (`apksigner verify --print-certs <file>.apk`).

Every release lists the SHA-256 of its files in its notes.

<img src="docs/screenshots/cube-home.png" alt="The three levels" width="280"> <img src="docs/screenshots/cube-case.png" alt="A case, played move by move" width="280">

*The three levels; a case played move by move.*

## Known limits

- The browser version keeps progress in that browser only (local storage); it does not sync with the phone.
- The browser version was checked in Chromium on Linux; other browsers and systems not tested yet.

## What it does
- Every case: a flat picture of the top (and bottom) layer, a 3D cube that plays the algorithm move by move, alternatives that also work.
- Practice: a random case from the sets you pick, a timer, "knew it / didn't"; a case counts as learned after 3 in a row.
- Settings: the colour of your first face (it goes at the bottom), cube speed, start over.
- Standard colour scheme: white opposite yellow, blue opposite green, red opposite orange (white on top, green in front by default).
- No network, no permissions, no accounts: progress stays on the phone.

Every algorithm in the app is checked by the cube model in `tools/verifica.js` before it is shipped: the ones that fail are dropped.

## Sources
- Ortega OLL and PBL: [speedsolving.com wiki, OLL (2x2x2)](https://www.speedsolving.com/wiki/index.php?title=OLL_(2x2x2)) and [PBL](https://www.speedsolving.com/wiki/index.php?title=PBL).
- CLL, EG-1, EG-2: [SpeedCubeDB](https://www.speedcubedb.com/a/2x2/CLL) (top-voted algorithms, taken 2026-12-06; `tools/prendi-algoritmi.py` fetches them again).

The source lists are in `tools/fonti/`; `node tools/fai-casi.js` rebuilds `app/src/main/assets/web/cases.js` from them.

## How it is made
- `app/src/main/assets/web/` – the app, plain JavaScript with no libraries: `cube.js` cube model, `cube3d.js` 3D cube, `draw.js` colours and pictures, `app.js` screens, `style.css`, `cases.js` (generated).
- `app/src/main/java/…/MainActivity.kt` – a WebView on those files; Android back = back in the app.

## Build
JDK 21 and the Android SDK, then `./gradlew assembleDebug` (or `assembleRelease`). Signing is optional: put `keystore.properties` and your keystore in `.signing/` (ignored by git); without it debug uses the Android debug key and release is unsigned.

## Tests
`npm install` once (Playwright), then `npm test` (`node tests/run.mjs`): the cube model, every case and its practice setup, then the real app in headless Chromium on a phone-sized screen. Screenshots go to `tests/out/`. Exits non-zero if anything fails or the page console shows an error.

Code comments are in Italian.

## License
MIT (see `LICENSE`). AndroidX keeps its own license (Apache 2.0). Algorithms are from the sources above.

A personal project, shared as is: no support, but issues are welcome.
