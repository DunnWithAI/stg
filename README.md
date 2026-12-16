# St. George’s Episcopal Church · New Orleans

[Visit the parish](https://www.stgeorge-nola.org/) · [Plan a Sunday visit](https://www.stgeorge-nola.org/visit) · [View the calendar](https://www.stgeorge-nola.org/calendar)

## Build and run

Use Node 22.18 or newer. Run `npm test` to build the public site and verify its links, redirects, metadata, images and sitemap. Run `npm start` for the local server on port 4173. The site works from a dated calendar snapshot when the live endpoint is unavailable.

Edit the navigation and destinations in [compact.mjs](compact.mjs), the main content in [content.mjs](content.mjs), and the family and wedding guides in [guides](guides/). The build writes static HTML with immutable assets to `dist`. Run `node check-routes.mjs https://www.stgeorge-nola.org` after a deployment to verify each page, redirect and error response. The script only reads public URLs.

## Hosting

Cloudflare Pages builds the public site from `main` with `npm test`. The Pages Function at `/api/sunday` calls a calendar Worker through the `CALENDAR` service binding. The Worker filters the public calendar to selected event types and times in New Orleans. Keep its public routes disabled. For calendar changes, run `npm ci` in `edge`, then `node --test production/*.test.mjs`. Review `cf deploy --dry-run` in that directory before deploying the Worker separately.

The wedding and event forms prepare local drafts for the visitor’s email application. The website has no submission database. Analytics runs on the canonical hostname only. Use fixed event names and keep names, email addresses and inquiry contents out of event data.

Images and archival material retain their respective ownership. See [credits](assets/credits.md) and the individual font licenses before reusing assets.
