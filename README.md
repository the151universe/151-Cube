# 151 Cube

Learn the 2x2 and the 3x3 cube like a game: pick a cube, choose your method, learn it stage by stage, then time your solves. Android, or any browser.

Part of The 151 Universe family of apps.

## Download

From the [latest release](https://github.com/FrankTheRagnetto/151-Cube/releases/latest):

- **Android**: [151-cube.apk](https://github.com/FrankTheRagnetto/151-Cube/releases/latest/download/151-cube.apk)
- **Any computer (Linux, Windows, macOS)**: [151-cube-web.zip](https://github.com/FrankTheRagnetto/151-Cube/releases/latest/download/151-cube-web.zip) – unpack it and open `index.html` in your browser. Nothing to install, works offline.

**Android** – download the APK on the phone, open it and allow your browser to install apps when Android asks. If you already have a copy of this app that you built yourself, uninstall it first: Android does not update an app signed with a different key. Release APKs are signed with the certificate SHA-256 `BA:F6:6C:75:55:C0:EE:8A:72:ED:FF:86:93:2B:78:A5:97:37:A5:8E:F8:B0:FE:D2:27:D2:D9:D6:8C:64:8F:B1` (`apksigner verify --print-certs <file>.apk`).

Every release lists the SHA-256 of its files in its notes.

<img src="docs/screenshots/cube-home.png" alt="Choose your method" width="280"> <img src="docs/screenshots/cube-case.png" alt="A case, played move by move" width="280">

*Choose your method; a case played move by move.*

## What it does

- **2x2**: Ortega (12 move lists), CLL (42), EG (128). **3x3**: Layer by layer, CFOP in 4 looks, full CFOP (119 move lists), Roux.
- Every method is split into stages; every move list has a flat picture of the case and a 3D cube that plays it move by move.
- **Timed solve**: a scramble, a full-screen timer, your best time and the averages of 5 and 12.
- **Train the cases**: a random case from the stages you pick, weighted towards the ones you miss, with a timer and "knew it / didn't".
- **Which method is fastest?** – the methods side by side, in plain words.
- **Settings**: the six colours of your cube, the same on the 2x2 and the 3x3 (they start classic; change each colour and its name), the face you start from, the speed of the 3D cube, start over.
- No network, no permissions, no accounts: progress stays on the device.

Every move list in the app is checked by the cube model in `tools/verifica.js` before it is shipped: the ones that fail are dropped.

## Known limits

- The browser version keeps progress in that browser only (local storage); it does not sync with the phone.
- The browser version is checked in Chromium on Linux; other browsers and systems are not tested.

## Sources

- 2x2 Ortega: [speedsolving.com wiki, OLL (2x2x2)](https://www.speedsolving.com/wiki/index.php?title=OLL_(2x2x2)) and [PBL](https://www.speedsolving.com/wiki/index.php?title=PBL).
- 2x2 CLL, EG-1, EG-2 and 3x3 F2L, OLL, PLL, CMLL: [SpeedCubeDB](https://www.speedcubedb.com/) (top-voted algorithms; `tools/prendi-algoritmi.py` fetches them again).
- 3x3 layer by layer and the 2-look last layer: the speedsolving.com wiki ([Layer by layer](https://www.speedsolving.com/wiki/index.php?title=Layer_by_layer), [2-look OLL](https://www.speedsolving.com/wiki/index.php?title=2-look_OLL)).

The source lists are in `tools/fonti/`; `node tools/fai-casi.js` rebuilds `app/src/main/assets/web/cases.js` from them.

## How it is made

- `app/src/main/assets/web/` – the whole app, plain JavaScript with no libraries: `cube.js` cube model, `cube3d.js` 3D cube, `draw.js` colours and pictures, `methods.js` cubes and methods, `app.js` screens, `style.css`, `cases.js` (generated).
- `app/src/main/java/…/MainActivity.kt` – a WebView on those files; Android back = back in the app.

## Build

JDK 21 and the Android SDK (`ANDROID_HOME`), then one command: `./gradlew assembleDebug`. The APK is in `app/build/outputs/apk/debug/`.

Signing is optional: put `keystore.properties` and your keystore in `.signing/` (ignored by git); without it debug uses the Android debug key and `assembleRelease` gives an unsigned APK.

## Tests

`npm install` once (Playwright and ESLint), then `npm test`: the cube model, every move list and its practice setup, the code checks, then the real app in headless Chromium on a phone-sized screen. Exits non-zero if anything fails or the page console shows an error. About a minute.

`node tests/telefono.mjs <adb serial>` runs the list of functions inside the real app on a connected phone with an inspectable WebView (a debug build).

Code comments are in Italian.

## License

MIT (see `LICENSE`). AndroidX keeps its own license (Apache 2.0). Algorithms are from the sources above.

A personal project, shared as is: no support, but issues are welcome.
