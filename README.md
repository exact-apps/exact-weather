# Exact Weather

A lightweight weather dashboard hosted on GitHub Pages and deployed automatically with GitHub Actions.

## Run locally
Open `index.html` in a browser, or serve this folder over HTTPS.

## Deployment
Every push to `main` runs **.github/workflows/deploy.yml**. The workflow builds the static site artifact and deploys it to GitHub Pages. You can also run it manually from the repository's **Actions** tab using **Deploy Exact Weather to GitHub Pages**.

If this is the first deployment, make sure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.

Site URL: https://exact-apps.github.io/exact-weather/

## Data sources
- Forecast: Open-Meteo Forecast API (no API key).
- Place search: Open-Meteo Geocoding API (no API key).
- Air quality: Open-Meteo Air Quality API (no API key).
- Nearby flood alerts: Environment Agency real-time flood-monitoring API (Beta), England only.
- UK severe-weather warnings: official Met Office warnings map link.

## Important warning limitations
The app links to the official Met Office warning map; it does not currently display Met Office RSS warnings inside the dashboard because the public RSS host does not provide browser CORS access. Environment Agency flood alerts are shown when available for locations in England. Neither feed is a safety-critical notification service. Always follow official emergency alerts and advice.

The Environment Agency requires this attribution: “This uses Environment Agency flood and river level data from the real-time data API (Beta)”.
