# 🚀 Grid Maker — Play Store Publishing Guide

Everything is tested and ready. Follow these steps in order.

**Status: ✅ App tested (22/22 checks, 0 errors) · ✅ Icon & splash · ✅ Permissions minimized · ✅ Privacy policy · ✅ Store graphics**

---

## STEP 1 — Build the app file (AAB) for Play Store

The Play Store needs an **.aab** file. We build it in the cloud with EAS (no Android Studio needed).

### 1a. Make a free Expo account
Go to **https://expo.dev/signup** and sign up (email + password, or Google).

### 1b. In your terminal, run these (one at a time):
```
cd "D:\Grid App\my-app"
npx eas-cli login
```
Enter your Expo email & password.

```
npx eas-cli build -p android --profile production
```
Answer the prompts:
- *Create EAS project?* → **Y**
- *Generate a new Android Keystore?* → **Y** (let EAS manage it — very important, keep this account safe)

The build runs in the cloud (~10–20 min). At the end you get a **link** to download the **.aab** file. Download it to your PC.

> ⚠️ Keep your Expo account + keystore safe. You need the SAME keystore for every future update.

---

## STEP 2 — Host the Privacy Policy (get a URL)

Play Store requires a public privacy policy link. Your policy is ready at:
`D:\Grid App\store-assets\privacy-policy.html`

**Easiest free way — Netlify Drop:**
1. Go to **https://app.netlify.com/drop**
2. Drag the `privacy-policy.html` file onto the page.
3. It gives you a public URL like `https://xyz.netlify.app/privacy-policy` — **copy it**.

(Alternatives: GitHub Pages, Google Sites, or any free web host.)

---

## STEP 3 — Google Play Console (one-time setup)

1. Go to **https://play.google.com/console** and create a **Developer account**
   (one-time **$25** fee, needs a Google account).
2. Click **Create app**:
   - App name: **Grid Maker**
   - Default language: English
   - App or game: **App**
   - Free or paid: **Free**
   - Accept the declarations.

---

## STEP 4 — Fill the store listing

Open **Main store listing** and use the ready text in
`D:\Grid App\store-assets\store-listing.txt`:

| Field | What to use |
|---|---|
| App name | Grid Maker |
| Short description | (from store-listing.txt) |
| Full description | (from store-listing.txt) |
| **App icon** | `store-assets/icon-512.png` |
| **Feature graphic** | `store-assets/feature-graphic.png` |
| **Phone screenshots** | `store-assets/01-home.png` + take 3–5 more on your phone |

> 📸 **Tip:** Open the app on your phone, go into Grid Maker / Square Pic / Collage / Crop with a nice photo, and screenshot each. Upload those — real screenshots look best. (Play needs at least 2.)

---

## STEP 5 — Required forms (Play Console asks these)

- **Privacy policy** → paste your URL from Step 2.
- **Data safety** → Choose: *No data collected / No data shared*. (Your app processes photos on-device only.) If you later add real AdMob ads, update this to mention advertising IDs.
- **App access** → All functionality available without login → *All functionality is available without special access*.
- **Content rating** → Fill the questionnaire honestly → you'll get **Everyone**.
- **Target audience** → 13+ (not designed for children).
- **Ads** → If you have no real ads yet, select **No**. (The banner in the app is a placeholder — see note below.)

---

## STEP 6 — Upload & release

1. Go to **Production → Create new release**.
2. Upload the **.aab** file from Step 1.
3. Add release notes (e.g., "First release 🎉").
4. **Review release → Start rollout to Production**.

Google reviews it (usually a few hours to a couple of days). Once approved, it's **live on the Play Store**! 🎉

---

## 📌 Notes / optional later
- **Real ads (earning):** the current bottom banner is a *placeholder*. To earn money, create a **Google AdMob** account, get a banner unit, and wire it in — tell me and I'll add it.
- **Your own Instagram / YouTube / email:** open `index.html`, edit the `CONFIG` block near the top (instagramUser, youtubeUrl, feedbackEmail, etc.), then in `my-app` run `npm run sync-html`.
- **Updating the app later:** bump `versionCode` in `my-app/app.json` (2, 3, …), run the build again, upload the new .aab.

---

**Files for you are all in:** `D:\Grid App\store-assets\`
