# SafePath: setup guide

## 1. Firebase (Spark plan, no card)
1. At console.firebase.google.com, create a project. Google Analytics is not needed.
2. **Build → Realtime Database → Create database.** Singapore (`asia-southeast1`) is a close region to Nepal. Choose locked mode.
3. Open the **Rules** tab, replace everything with the contents of `database.rules.json`, and **Publish**.
4. **Project settings → Your apps → Web (`</>`)**. Copy the config. Check that it includes `databaseURL`.
5. Paste it over the block marked `// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAhKdsB1RbPAq-Drc_qEXjdKJgaOPb3xT4",
  authDomain: "safepath-34fae.firebaseapp.com",
  projectId: "safepath-34fae",
  storageBucket: "safepath-34fae.firebasestorage.app",
  messagingSenderId: "518203988196",
  appId: "1:518203988196:web:d9152ba48d4a00116874f1",
  measurementId: "G-LBNKWPYYD1"     HERE` in **both** `tracker.html` and `dashboard.html`.

## 2. Map key (optional, free for personal use)
CARTO Dark Matter requires an API key. Request one at https://carto.com/basemaps/apikey and put it in `CARTO_API_KEY` in both HTML files. You can restrict the key to your `username.github.io` host. Left empty, the Dark layer is OpenStreetMap with a dark filter.

## 3. GitHub Pages
1. Create a **public** repository and upload every file in this folder to its root.
2. **Settings → Pages → Deploy from a branch → main → / (root).**
3. Phones: `https://USERNAME.github.io/REPO/tracker.html`
   Laptop: `https://USERNAME.github.io/REPO/dashboard.html`

After editing any file later, change `VERSION` in `sw.js` (for example to `safepath-v2`).

## 4. Phones
- Open the tracker **once with internet** so it can save itself for offline use.
- Install it: Android Chrome → "Install app". iPhone Safari → Share → "Add to Home Screen". On iPhone the installed app has its own storage, so enter the PIN and name inside the installed app.
- Allow location with **precise** accuracy.

## Choose a strong PIN
The PIN is the only lock. Anyone who knows or guesses it can see, change and delete your family's locations. Your database address is visible in a public repository, and a script can try short PINs. Use **Create a strong new PIN** on the dashboard (12 characters). To refuse short PINs entirely, change `>= 4` to `>= 12` in both rules lines before anyone starts using the app.

## Limits
- **The screen must stay on with SafePath in front.** Web apps stop receiving GPS when the phone is locked or another app is open. This uses noticeable battery; carry a charger on long trips.
- Offline GPS works with Wi-Fi and mobile data off, but Location must be on. The first fix can take minutes without internet.
- Nothing is sent while offline. This is not an emergency or SOS service.
- Alerts appear only while the dashboard is open. There are no push notifications.
- Battery level is not available on iPhone or some browsers.
- Maps need internet. Offline, the trail is still recorded.
- A browser can delete stored data if site data is cleared; queued points would be lost.
- Spark plan: 100 simultaneous connections, 1 GB stored, 10 GB downloaded per month.
- OpenStreetMap tiles are a shared volunteer service meant for light use.
- Route dates follow each phone's local date.
- Tell family members they are being tracked, and let them stop when they choose.

## Test before relying on it
1. On the dashboard, add a safe zone around your home.
2. On a phone, start tracking and confirm the member card appears.
3. Turn Wi-Fi and mobile data off, walk a few hundred metres with the screen on, and watch the queued count rise.
4. Come home, turn internet on, and confirm the count returns to 0, the route appears under History, and "Safe Arrival" shows.
