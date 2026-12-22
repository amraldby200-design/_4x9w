# PUBG Mobile Sensitivity Generator Pro

A responsive, bilingual (Arabic/English) sensitivity starting-point generator. It is a standalone static site built with HTML, CSS, and vanilla JavaScript.

## Included
- Camera, ADS, Gyroscope, and ADS Gyroscope suggestions across eight scope levels.
- Device brand, screen size, frame-rate, playstyle, and gyro-mode preferences.
- Copy-all and per-category copy actions.
- Arabic RTL and English LTR interface.
- Best-effort local preference saving with graceful handling when storage is unavailable.
- A same-origin service worker for offline app-shell caching.
- Relative paths for GitHub Pages project sites and Netlify.
- No mandatory third-party runtime dependencies or remote images.

## Run locally
Open `index.html` in a browser for the core tool. For service-worker testing, serve the folder over localhost, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish on GitHub Pages
1. Upload the contents of this folder to the repository's publishing branch (usually `main`).
2. In GitHub, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Open the Pages URL after deployment. Relative asset paths are used so project-site URLs work.

## Publish on Netlify
1. Drag this folder into Netlify Drop, or connect the GitHub repository.
2. Set the publish directory to the folder containing `index.html` (if this folder is the repository root, use `.`).
3. No build command is required.

## Sensitivity data note
The values are heuristic starting suggestions, not official PUBG Mobile settings and not verified optimal values for every device, player, game version, or frame-rate mode. The generator applies small adjustments based on screen size, target frame rate, playstyle, and gyro mode. The brand is recorded in the profile but is not used to invent manufacturer-specific values; an exact device model and player testing would be needed for more tailored tuning. Test values in Training Ground and adjust them to personal control and comfort.

## Service worker updates
The service worker cache is versioned as `sensitivity-pro-v1` in `sw.js`. Increment this name when releasing substantial asset changes so installed/offline copies refresh cleanly.
