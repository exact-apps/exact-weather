# Exact Weather

A free, responsive personal weather app built with HTML, CSS and vanilla JavaScript.

## Site
https://exact-apps.github.io/exact-weather/

## Features
- Current conditions, feels-like temperature, daily high/low, sunrise/sunset, humidity, UV, pressure, visibility and wind.
- Scrollable next-24-hour forecast and expandable seven-day forecast.
- Rain probability, hourly precipitation and expected daily rainfall.
- Hay Fever Forecast using available Open-Meteo pollen variables, with clearly documented informational risk bands.
- Air quality using European AQI, PM2.5, PM10, nitrogen dioxide and ozone.
- Data-based daily advice, location search, favourites, default location, geolocation permission, °C/°F, km/h/mph, dark/light theme, refresh and local caching.
- Optional official Met Office warning display through a secure server-side proxy.

## Free data providers
- Weather and geocoding: [Open-Meteo](https://open-meteo.com/) (no API key for the free non-commercial endpoint).
- Air quality and pollen: [Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api). Pollen variables are only returned in supported regions/seasons, so the app reports unavailable rather than inventing readings.
- UK severe weather warnings: [Met Office NSWWS Public API](https://metoffice.github.io/nswws-public-api/). The warning service is free within its published limits, but requires registration and an API key.

## Enable live Met Office warnings (optional; no paid plan selected)

1. Request access to the Met Office NSWWS Public API using the access instructions at https://metoffice.github.io/nswws-public-api/. The Met Office supplies an API key and the Atom feed URL. The official API documentation currently describes the authentication header as `x-api-key`; if your issued v1.1 subscription specifies a different header, use that header name in the Worker configuration.
2. Create a Cloudflare Worker on its free plan (do not select a paid plan). Copy `met-office-worker.js` into the Worker editor and deploy it.
3. In the Worker settings, add `MET_OFFICE_FEED_URL` (the feed URL supplied by Met Office) and `MET_OFFICE_API_KEY` as a secret. Optionally set `MET_OFFICE_API_HEADER` if Met Office tells you to use a different header name. Set `ALLOWED_ORIGIN` to `https://exact-apps.github.io`.
4. Copy the Worker URL, open Exact Weather → Settings, and paste it into **Met Office warnings secure endpoint**. Save preferences.

The API key stays in the Worker and is never placed in this public website. The app will not say “No active weather warnings” when the warning service is not configured or cannot be reached; it will explain that the feed is unavailable and link to the official warning map instead. Do not enable a paid Cloudflare plan or any paid Met Office product without checking the cost first.

## Local development
Open `index.html` in a browser or serve the folder over HTTPS. Geolocation requires a secure context (HTTPS or localhost).

## Deployment
Every push to `main` runs `.github/workflows/deploy.yml` and deploys the static site to GitHub Pages. For a first deployment, GitHub Pages must use **GitHub Actions** as its build source.

## Attribution and limitations
Forecast, geocoding, air-quality and pollen data are provided by Open-Meteo. Open-Meteo data is licensed under CC BY 4.0; see https://open-meteo.com/en/terms. Met Office warning content is provided by the Met Office and must retain its attribution. The pollen bands in the app are a simple informational heuristic, not a medical scale or medical advice. Weather and air-quality forecasts are guidance, not emergency alerts. Always follow official warnings and local emergency advice.
