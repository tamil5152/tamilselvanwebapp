# Tamil Selvan — Portfolio

Personal portfolio of Tamil Selvan, Software Development Engineer.
Built with **React 19**, **Vite**, **React Router**, **Framer Motion** and **lucide-react**.

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build in /dist
```

## Deploy

Made for **Vercel**: import the repo, keep the defaults (build `npm run build`, output `dist`).
`vercel.json` rewrites every route to `index.html`, so `/projects`, `/experience` and `/contact` work on refresh.
The build also writes `dist/404.html` for static hosts that use it as an SPA fallback.

## Updating the content

All text lives in **`src/data/content.js`** — profile, about, projects, experience, education, tech stack and quote.

- **Photo:** the avatar shows `public/profile.jpg` (replace it to change your photo), then your GitHub picture and the "TS" monogram when clicked. The list is `profile.avatars`; missing images are skipped;
  clicking the avatar cycles through the photos and the "TS" monogram.
- **Rotating titles and quotes:** `profile.roles` and `quotes` in `content.js`.
- **View counter:** uses the free CountAPI service with the key in `profile.viewsKey` (set it to `''` to hide the counter).
- **Résumé:** `public/TamilSelvan_Resume.pdf` is what the Resume links open. Replace it to update.
- **GitHub repos and contribution graph** load live in the visitor's browser; both fall back to a GitHub link if unavailable.

## Buy me a coffee

Set `coffee` in `src/data/content.js` to your support page, e.g. `'https://buymeacoffee.com/yourname'`
(a Ko-fi, PayPal.me or UPI payment link works too). That shows a sunflower-yellow **Buy me a coffee** button next to
**Let's Talk**, a small link in the footer, and a ⌘K palette action. Leave it `''` to hide them all.
Clicks are recorded in Google Analytics as `support_click`.

## Google Analytics

1. In Google Analytics, open **Admin → Data streams → your web stream** and copy the **Measurement ID** (`G-XXXXXXXXXX`).
2. Paste it into `analyticsId` in `src/data/content.js` (or set the `VITE_GA_ID` environment variable in Vercel).
3. Deploy, open the live site, and check **Reports → Realtime** in Google Analytics; your visit should appear within a minute.

Notes:
- Page views, including moves between `/`, `/projects`, `/experience` and `/contact`, are recorded by GA4's
  enhanced measurement (on by default; keep "Page changes based on browser history events" enabled).
- Outbound clicks (GitHub, LinkedIn) and résumé downloads are recorded automatically by enhanced measurement.
- Custom events: `contact_click` (method: `github`, `linkedin`, `mail`, `resume`, `copy_email`) and
  `generate_lead` (message form submitted).
- Nothing loads while the ID is empty, and `localhost` is never tracked, so your own testing doesn't skew the numbers.

## Structure

- Pages: `/` (home), `/projects` (with search + live repo list), `/experience`, `/contact` (with message form)
- Centred column with dashed rails and hatched section bands, sticky Index on wide screens
- ⌘K / Ctrl+K command palette for pages, projects and actions
- Light / dark theme (follows the system, remembers the choice), responsive, respects "reduce motion"
- Small touches: rotating role under the name, chromatic name edge, CRT scanlines on the avatar, live view counter,
  rotating quotes, hover underlines, and a pixel cat that chases the mouse

## Credits

The cursor cat is a React port of [oneko.js](https://github.com/adryd325/oneko.js) by adryd325 (MIT), including its sprite sheet `public/oneko.gif`.
