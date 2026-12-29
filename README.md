# Creative Creation — Handmade Art & Design Studio

A responsive, static brand website for Creative Creation, built with plain HTML, CSS and JavaScript.

## Website sections
- Home / brand introduction
- Studio story and values
- Seven craft disciplines: block printing, batik, fabric painting, hand embroidery, crochet, stitching and custom fashion creations
- Collections: T-shirts & apparel, custom clothing, accessories
- Training and workshop enquiries
- Custom orders and Facebook contact

## Project files
- `index.html` — public website
- `styles.css` — brand theme and responsive layout
- `script.js` — navigation and public catalogue integration
- `admin.html` — private admin interface
- `worker.js` — Cloudflare Worker entry point and API routing
- `functions/[[path]].js` — admin authentication and API routing
- `src/store-admin.js` — D1-backed store management API
- `wrangler.jsonc` — Worker and static asset configuration

## Admin panel
The admin interface is available at `/admin.html`. The Worker serves the existing public site as static assets and routes `/api/*` requests to the admin/store backend.

The feature branch is `feature/creative-creation-admin`. The public `main` branch is not changed by this work.

### Required Cloudflare runtime configuration
After the Worker entry point has been deployed, configure these items on the **Worker**:

1. Add a D1 database binding named `CREATIVE_DB` and select the Creative Creation database.
2. Add encrypted secrets named `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`.
3. Redeploy, then test the admin login and API before promoting the feature branch.

Do not put secret values in Git or share them in chat. The database tables and the seven craft categories are initialized automatically on the first authenticated admin API request.

## Integration status
The admin interface, protected admin API, seven craft-category defaults, and public catalogue read integration are in the feature branch. Checkout/order intake integration and end-to-end deployment verification remain pending. Do not treat the admin as production-ready until these are completed.

## Preview locally
This project uses Cloudflare Worker runtime features for the admin API. Static pages can be previewed in a browser, but full admin/API testing requires the Worker runtime and D1 binding.
