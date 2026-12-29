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


## Private admin panel (feature branch)

The admin foundation is being developed on `feature/creative-creation-admin`. The existing public site files and `main` branch are left unchanged.

- Admin page: `/admin.html`
- Admin API: Cloudflare Pages Functions in `functions/[[path]].js`
- Store backend: `src/store-admin.js`
- D1 binding name: `CREATIVE_DB` (use a separate database for Creative Creation)

### Cloudflare setup required before login or live data works

1. In Cloudflare, open the Creative Creation Pages project and add a D1 database binding under **Settings → Functions → D1 database bindings**. Set the variable name to `CREATIVE_DB` and select the new Creative Creation database.
2. Under **Settings → Variables and Secrets**, add `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` as encrypted secrets. Do not put either value in Git or share it in chat.
3. Deploy the `feature/creative-creation-admin` branch as a Preview deployment first. Test `/admin.html` and the admin API there before promoting or merging anything into `main`.

The database tables are initialized by the admin API on first authenticated use. The first initialization creates the seven craft categories; it does not create sample products or orders.

**Integration status:** the admin interface, protected admin API, seven craft-category defaults, and public catalogue read integration are in this branch. Products added in Admin are loaded into their matching craft-category panel on the public site. Customer checkout/order intake integration and end-to-end deployment verification are still pending; do not treat the admin as production-ready until those are completed.
