# Rafi & Halima — Wedding Invitation

React + Vite (JavaScript). Requires Node.js 20.19+ or 22.12+.

## Install and run
```bash
npm install
npm run dev        # development: http://localhost:5173
npm run build      # production files in dist/
npm run preview    # check the production build
```
Deploy the `dist/` folder to any static host (Netlify, Vercel, cPanel…).

## Wedding details
Date, time, venue, map and music settings: `src/config/wedding.js`.
Displayed dates, times and all wording (Dari, Pashto, English): `src/i18n/copy.js`.
Fonts are bundled in `src/assets/fonts/`.
The page description in `index.html` also names the date and venue.

- December 30, 2026 (نه جدی ۱۴۰۵ / نهم د جدي ۱۴۰۵), reception 4:00 PM Kabul time
- Hotel Qasr Setareha (هوتل قصر ستاره‌ها / Stars Palace), Kabul

## Music
The song plays from YouTube (`19StO6rP_Q8`) and needs access to YouTube.
Phones only allow sound after a tap, so it starts with "Open the Invitation".
For the most reliable playback, copy an MP3 you have the right to use to
`public/audio/wedding.mp3` and set `MUSIC_FILE = '/audio/wedding.mp3'`.

## Backend (optional)
The RSVP form was removed from the site, so the website needs no server or
database. `server.js` (`npm run server`) is kept unchanged in case you want
RSVPs again; see `.env.example` for its settings. Never share your `.env`.
