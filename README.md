<div align="center">

# 🖼️ Grid Maker

**Split photos into Instagram grids, panoramas, collages and square pics — entirely on your phone.**

[![Expo SDK](https://img.shields.io/badge/Expo-SDK%2054-000020?logo=expo&logoColor=white)](https://docs.expo.dev/versions/v54.0.0/)
[![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?logo=react&logoColor=black)](https://reactnative.dev/)
[![WebView](https://img.shields.io/badge/react--native--webview-13.15-2ea44f)](https://github.com/react-native-webview/react-native-webview)
[![Android](https://img.shields.io/badge/Android-com.gridmaker.app-3DDC84?logo=android&logoColor=white)](#-building-for-the-play-store)
[![Offline](https://img.shields.io/badge/100%25-Offline-blue)](#-privacy)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

---

## 📌 Overview

**Grid Maker** is an all-in-one photo tool for making an Instagram profile look deliberate instead of accidental. Split one image into a seamless 3×3 grid, turn a wide shot into swipeable panorama slides, fit any photo into a square without cropping, build collages, or just crop and rotate.

Every operation runs in the browser engine on the device. **No photo ever leaves the phone** — there is no server, no account, and no network call in the entire app.

---

## 📸 Screenshots

| Home | Grid Maker | Panorama |
|:----:|:----------:|:--------:|
| <img src="docs/screenshots/home.png" width="240" alt="Home screen with Grid Maker, Panorama, Square Pic, Collage and Crop tiles" /> | <img src="docs/screenshots/grid-maker.png" width="240" alt="A photo under a draggable 3x3 grid overlay with ratio and tile-size controls" /> | <img src="docs/screenshots/panorama.png" width="240" alt="A wide photo divided into three swipeable panorama slides" /> |

| Square Pic | Collage | Crop |
|:----------:|:-------:|:----:|
| <img src="docs/screenshots/square-pic.png" width="240" alt="A tall photo fitted into a square with a blurred background and blur slider" /> | <img src="docs/screenshots/collage.png" width="240" alt="Three photos combined in a stacked collage layout with layout presets" /> | <img src="docs/screenshots/crop.png" width="240" alt="Crop screen with corner handles, flip and rotate buttons and ratio presets" /> |

---

## ✨ Features

### Five tools

| Tool | What it does |
|------|--------------|
| 🔲 **Grid Maker** | Split one photo into a seamless grid (1×1 up to 2×3 and beyond). Drag the frame, pick a ratio, export every tile in correct posting order. |
| 🏞️ **Panorama** | Turn a wide photo into 1–8 swipe slides that reassemble into the full scene on your profile. |
| ⬜ **Square Pic** | Fit any photo into a perfect square with a blurred or solid background — no cropping, no lost edges. |
| 🖼️ **Collage** | Combine several photos into layout presets (L1–L4) with adjustable padding, ratio and background. |
| ✂️ **Crop** | Crop from any edge or corner with Free / Square / 4:5 / 16:9 / 9:16 / 4:3, plus flip and rotate. |

### Editing toolkit
Filters · blur amount · borders · padding · shadow · aspect ratios · transform · text · stickers

### Built for the job
- 📵 **Works fully offline** — no network permission needed
- 🔐 **No login, no sign-up, no analytics**
- 💾 **One-tap save** straight to the device gallery
- 🌗 **Light & dark theme**, following the system setting
- ⬅️ **Android back button** navigates inside the app before exiting

---

## 🏗️ Architecture

Grid Maker is a **single-file web app wrapped in a native shell**. The entire editor — UI, canvas logic, filters, export — lives in one dependency-free `index.html`. A tiny Expo app hosts it in a WebView and provides the two things a web page cannot do on its own: write to the photo gallery and open native share sheets.

```
index.html                    ← the whole editor (HTML + CSS + vanilla JS, no build step)
     │
     │  node my-app/build-html.js      (npm run sync-html)
     │  inlines the file into a JS string
     ▼
my-app/htmlContent.js         ← generated, git-ignored
     │
     │  import { HTML }
     ▼
my-app/App.js                 ← Expo shell: <WebView source={{ html: HTML }} />
     │
     │  window.ReactNativeWebView.postMessage(JSON)
     ▼
Native bridge                 save to gallery · share · open external links
```

### Why this shape
- **One file, zero dependencies** — the editor runs in any browser by double-clicking `index.html`, which makes iterating on UI instant.
- **No bundler for the web layer** — nothing to configure, nothing to break.
- **Thin native surface** — `App.js` is ~120 lines, so almost all logic is testable in a desktop browser.

### The native bridge
The web layer sends JSON messages; `App.js` handles three types:

| Message | Native action |
|---------|---------------|
| `{type:'save', data, name}` | Decode base64 → write to cache → `MediaLibrary.saveToLibraryAsync` → report success back into the page |
| `{type:'share', text}` | Open the system share sheet |
| `{type:'open', url}` | `Linking.openURL` for Instagram, Play Store, privacy policy, email |

Permissions are deliberately minimal: `requestPermissionsAsync(true)` asks only for **write** access, and `app.json` explicitly blocks `READ_MEDIA_AUDIO`, `READ_MEDIA_VIDEO` and `SYSTEM_ALERT_WINDOW`.

---

## 📂 Project Structure

```
Grid App/
├── index.html                  # ⭐ The entire editor — edit this to change the app
├── grid-maker-old.html         # Previous single-file version, kept for reference
├── privacy-policy.html         # Privacy policy (host this for the Play Store)
├── PLAY_STORE_GUIDE.md         # Step-by-step publishing walkthrough
├── docs/screenshots/           # Screenshots used in this README
├── store-assets/               # Play Store listing pack
│   ├── icon-512.png            #   App icon
│   ├── feature-graphic.png     #   1024×500 feature graphic
│   ├── 01-home.png             #   Phone screenshot
│   ├── store-listing.txt       #   Copy-paste listing text
│   └── privacy-policy.html
└── my-app/                     # Expo native shell
    ├── App.js                  #   WebView host + native bridge
    ├── build-html.js           #   Inlines ../index.html -> htmlContent.js
    ├── htmlContent.js          #   GENERATED — never edit, never committed
    ├── app.json                #   Expo config, Android package, permissions
    ├── eas.json                #   EAS build profiles (preview APK / production AAB)
    └── assets/                 #   Icon, splash, adaptive icon
```

> ⚠️ **Never edit `my-app/htmlContent.js`.** It is regenerated from `index.html` on every start and build, so any change there is silently overwritten.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js 18+** and npm
- The [Expo Go](https://expo.dev/go) app, or an Android emulator

### Run it

```bash
git clone https://github.com/areebairfan535-cmyk/grid-maker-app.git
cd grid-maker-app/my-app
npm install
npm start
```

`npm start` runs `build-html.js` first, so `index.html` and the app are always in sync. Press `a` for Android, or scan the QR code with Expo Go.

### Work on the editor alone

The editor is a plain web page — the fastest loop is to skip the native shell entirely:

```bash
# from the repo root, just open it
start index.html          # Windows
```

Everything works in a desktop browser except saving to the gallery (that needs the native bridge). When you are happy with the change:

```bash
cd my-app && npm run sync-html
```

### Configure your links

Open `index.html` and edit the `CONFIG` block near the top:

```js
const CONFIG = {
  instagramUser: "",                              // TODO: your Instagram handle, without the @
  feedbackEmail: "areebairfan535@gmail.com",
  playStoreId:   "com.gridmaker.app",
  privacyUrl:    "",                              // TODO: add after hosting the policy
  appVersion:    "v1.0"
};
```

Any field left blank is treated as *not set yet* — the matching button shows a toast rather than opening a dead link, so shipping with a blank is safe.

Then run `npm run sync-html` so the change reaches the native build.

---

## 📦 Building for the Play Store

Builds run in the cloud with EAS — no Android Studio required.

```bash
cd my-app
npx eas-cli login

npm run apk                                        # test APK (preview profile)
npx eas-cli build -p android --profile production  # AAB for the Play Store
```

| Profile | Output | Use |
|---------|--------|-----|
| `preview` | `.apk` | Install directly on a device for testing |
| `production` | `.aab` | Upload to the Play Console |

Both profiles run `build-html.js` first via the npm scripts, so the bundled HTML is never stale.

📖 **The full publishing walkthrough — store listing, privacy policy hosting, data-safety answers, content rating and rollout — is in [PLAY_STORE_GUIDE.md](PLAY_STORE_GUIDE.md).**

> ⚠️ EAS manages your Android keystore. Keep that Expo account safe — every future update must be signed with the same keystore.

---

## 🔐 Privacy

Grid Maker processes every photo **on-device**. There is no backend, no account, no analytics, and no advertising SDK. Photos are read from the picker, edited in a canvas, and written back to the gallery — nothing is uploaded.

The full policy is in [privacy-policy.html](privacy-policy.html); host it and paste the URL into the Play Console.

---

## 🗺️ Roadmap

- [ ] Fill in the Instagram handle and the hosted privacy-policy URL in `CONFIG`
- [ ] More collage layouts and a free-form layout editor
- [ ] Batch export as a ZIP
- [ ] Undo/redo across every tool (currently Grid and Panorama only)
- [ ] iOS build and App Store release

---

## 👩‍💻 Author

**Areeba Irfan**
IT Graduate · Mobile App & Full-Stack Developer

---

## 📄 License

Released under the **MIT License** — see [LICENSE](LICENSE).

<div align="center">

Make your feed stand out. ✨

</div>
