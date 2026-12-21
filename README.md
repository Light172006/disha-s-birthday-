# Disha at 20

A five-page birthday album built with React, React Router, TypeScript, Tailwind CSS, Framer Motion and Vite.

## Personalize the album

Edit [data/config.ts](data/config.ts). The memories, captions, letter and dinner invitation are sample copy. Read them through before sharing.

- Set `birthday` to a display date if you want it printed on the cover. An empty string shows only the age.
- Add images to `public/photos`. Set each `photos` entry’s `src` to a path like `/photos/doorway.webp`, then edit its description, short caption and lightbox line.
- Order the instant prints in `cover`. The archive defaults to every photo in the order listed. Memory cards reuse these same records.
- Update `memories`, `letter` and `vault`. The vault is a playful reveal. Anyone with access to the site can read the coupon in the JavaScript.

The ten original JPEGs remain at the repository root. Only the optimized WebP copies go into the production build. Files committed to this public repository are publicly readable.

## Run locally

Use Node 22.12+ or Node 24 and npm.

```sh
npm ci
npm run dev
```

`npm run build` type-checks the app and writes the production site to `dist/`. Use `npm run preview` to test that build. Deploy `dist/` at the root of a domain with a fallback to `index.html` for client-side routes. The repo includes Vercel and Netlify fallback rules.

## Check the experience

| Route | What to try |
| --- | --- |
| `/` | Flip the prints, toggle the music, then select Start exploring. Music is off by default. |
| `/memories` | Open a card and press Escape. Focus should return to that card. |
| `/gallery` | Open a photo, use the arrow keys to move between photos and press Escape to close. |
| `/note` | Scroll the letter and watch the thin line at the top. |
| `/extras` | Hold the button for 1.2 seconds with touch, mouse, Enter or Space. Release early to cancel. |

## Design references

[Mirelle](https://www.framer.com/marketplace/templates/mirelle/) informed the editorial typography and separate galleries. [Joffrey Spitzer’s Codrops case study](https://tympanus.net/codrops/2026/02/18/joffrey-spitzer-portfolio-a-minimalist-astro-gsap-build-with-reveals-flip-transitions-and-subtle-motion/) inspired the restrained reveals. The lightbox and small interactive reward draw on [Ente Rewind on Awwwards](https://www.awwwards.com/sites/ente-rewind-2026).

DM Sans, Bodoni Moda and Caveat are self-hosted through Fontsource. See [font licenses](public/font-licenses.txt). The audio is generated locally with Web Audio.
