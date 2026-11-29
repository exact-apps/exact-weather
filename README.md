# Exact Weather

A lightweight weather dashboard hosted as a static GitHub Pages site.

## Run locally
Open `index.html` in a browser, or serve this folder over HTTPS.

## Publish with GitHub Pages
1. In this repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then Save.
4. After GitHub finishes deploying, the site will be available at:
   https://exact-apps.github.io/exact-weather/

## Data sources
- Forecast: Open-Meteo Forecast API (no API key).
- Place search: Open-Meteo Geocoding API (no API key).
- Air quality: Open-Meteo Air Quality API (no API key).
- Nearby flood alerts: Environment Agency real-time flood-monitoring API (Beta), England only.
- UK severe-weather warnings: official Met Office warnings map link.

## Important warning limitations
The app links to the official Met Office warning map; it does not currently display Met Office RSS warnings inside the dashboard because the public RSS host does not provide browser CORS access. Environment Agency flood alerts are shown when available for locations in England. Neither feed is a safety-critical notification service. Always follow official emergency alerts and advice.

The Environment Agency requires this attribution: “This uses Environment Agency flood and river level data from the real-time data API (Beta)”.
