# SAMVAT — Your Personal Nepali Calendar

A standalone, offline-ready Bikram Sambat (BS) and Gregorian (AD) calendar toolkit with an iOS-inspired responsive interface. Built with Next.js, React, TypeScript and the MIT-licensed `@inicrea/bikram-sambat-core` calendar engine (npm `latest` tag, avoiding a hard-coded unpublished version).

## Features

- Gregorian AD → Bikram Sambat BS conversion
- Bikram Sambat BS → Gregorian AD conversion
- Today's BS and AD date
- Monthly BS calendar with corresponding AD dates
- English and Nepali labels
- Age calculator (AD or BS birth date)
- Date difference calculator
- 2083 BS festivals and public-holiday directory with AD/BS dates, filters and search
- Community/region-specific observance notes and source link
- Panchang/Tithi accuracy notice (no invented astronomical values)
- iOS-inspired clean light theme by default, with optional dark mode and remembered preference
- Mobile-first layout with a floating, thumb-friendly bottom navigation and safe-area spacing
- Weekday displayed for every successful AD ↔ BS conversion and selected calendar date
- Responsive desktop and mobile layout
- Service worker for offline use after the first successful visit

## Requirements

- Node.js 20.9 or newer (LTS recommended)
- npm

## Run locally

1. Extract the project ZIP.
2. Open a terminal in the `nepali-calendar-personal` folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start development mode:

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000

## Create a production build

```bash
npm run build
npx serve out
```

The production build is exported to `out/`. You can also serve that folder with any static web server. The service worker caches the app shell and visited assets for offline use after the first successful load.

## Calendar accuracy and supported range

The conversion engine supports BS 1975-01-01 through BS 2100-12-30 (approximately AD 1918-04-13 through AD 2044-04-12). Dates outside that range are rejected by the library rather than guessed. The engine documents day-by-day verification across its supported range.

The calendar library is an external open-source dependency installed from npm. Once dependencies are installed and the production app is built, date conversion itself makes no API calls. First-time setup requires internet access to download npm packages. The optional Google Fonts import also requires internet; the app falls back to system fonts if unavailable.

## Festival and holiday data

The bundled 2083 BS observance directory is based on Nepal Rastra Bank's published holiday list for 2026-04-14 through 2027-04-13: https://www.nrb.org.np/contents/uploads/2026/03/Holiday-List-2083-English.pdf. Some dates are limited to specific communities, regions or groups, as noted in the app. Government notices can change, so verify before relying on a date for official plans. Daily tithi, nakshatra and sunrise are not included; those require a verified Panchang dataset and location-aware astronomical calculations.

## License notes

This application source is provided for personal use. The calendar engine is `@inicrea/bikram-sambat-core`, MIT licensed by Inicrea Technologies. See https://github.com/Inicrea-Technologies-Pvt-Ltd/bikram-sambat for its license and notices. This project is independent and is not affiliated with Hamro Patro.

## SAMVAT Golden Tradition update

- The original light/iOS-inspired theme is retained.
- Dark mode now uses a deep charcoal/ink palette with antique-gold accents, subtle glowing particles, and low-contrast decorative Devanagari background lettering.
- Weekday names are explicitly localized: English names in English mode and Nepali weekday names (आइतबार through शनिबार) in Nepali mode. This applies to conversion results, calendar headers, selected calendar dates, and festival listings.
- Footer creator credit: Parash Bhattarai.

To update an existing installation, extract this project into a new folder, then run `npm install` and `npm run dev`.

## SAMVAT v5 calendar navigation and weekday update

- The BS monthly calendar now has direct month and year selectors instead of requiring repeated month-by-month swiping.
- The calendar year selector covers the full conversion dataset range: 1975–2100 BS.
- The BS → AD converter year selector also covers 1975–2100 BS.
- Previous/next month controls stop at the supported range boundaries.
- When converting AD → BS, the weekday is displayed in Nepali (for example, सोमबार).
- When converting BS → AD, the weekday is displayed in English (for example, Monday).
- The BS calendar uses Nepali weekday headings; a selected calendar date shows both the BS weekday and its corresponding AD weekday.

To run on Windows:

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
