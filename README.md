# Creative Creation — Handmade Art & Design Studio

A responsive, static brand website for Creative Creation, built with plain HTML, CSS and JavaScript. It is designed to deploy directly to Cloudflare Pages without a build step.

## Website sections
- Home / brand introduction
- Studio story and values
- Seven craft disciplines: block printing, batik, fabric painting, hand embroidery, crochet, stitching and custom fashion creations
- Collections: T-shirts & apparel, custom clothing, accessories
- Training and workshop enquiries
- Custom orders and Facebook contact

## Project files
- `index.html` — page structure, copy, SEO metadata and structured data
- `styles.css` — brand theme, layout and responsive styling
- `script.js` — accessible mobile navigation and dynamic footer year
- `favicon.svg` — browser icon
- `404.html` — friendly not-found page
- `_headers` — basic browser security and caching headers
- `robots.txt` — crawler instructions

## Preview locally
Open `index.html` in a browser, or run a local static server from this folder.

## Deploy to Cloudflare Pages
1. Open **Workers & Pages** in Cloudflare.
2. Create a Pages project and choose **Connect to Git**.
3. Select this repository and the `main` branch.
4. Choose **None** as the framework preset.
5. Leave the build command empty.
6. Set the build output directory to `/` (repository root).
7. Deploy.

No package installation or build command is required.

## Content still needed before the final public launch
The site is ready as a brand-site foundation, but these details should be supplied and verified before publishing:
- Original Creative Creation logo and real photos/videos of products, process and workshops. Current Unsplash images are temporary mood images, not studio portfolio work.
- Public contact details (WhatsApp number, email, phone and/or location), if you want them displayed.
- Product categories actually offered, order process, delivery/payment details and any pricing you want public.
- Training topics, online/offline format, location, fees and schedule. The current copy invites enquiries and does not promise availability.
- Any preferred domain name.

## Editing
All website copy and image references are in `index.html`. Colours, typography, spacing and responsive layouts are in `styles.css`.
