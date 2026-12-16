# Nairobi Gems

Static site (no build step). Deploy with GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.

## Events carousel

The hero shows up to 8 upcoming events, soonest first. Events dated before today (Nairobi time) disappear automatically.

### Option 1: edit `events.json`
Each event: `title`, `date` (YYYY-MM-DD), `time`, `venue`, `price`, `category`, `image`, `ticket_url`.
Remove the `"sample": true` events (they show a "Sample event" tag) before going live.

### Option 2: Google Sheet (update from your phone, no redeploy)
1. Make a sheet with this header row: `title, date, time, venue, price, category, image, ticket_url`
2. File → Share → Publish to web → choose the sheet tab → **CSV** → Publish.
3. Paste the link into `EVENTS_CSV_URL` at the top of the events section in `script.js`.

The published sheet is public. Only put information there that you want visitors to see.
If the sheet can't be reached, the site falls back to `events.json`.

Ticket links open in a new tab and get `utm_source=nairobigems` so organisers and analytics can see the referrals.

## Venue website links

In `script.js`, add the venue id and its link to `gemLinks` (website or Instagram). The link then shows under the description in that venue's pop-up. Venues without a link show nothing.

## Neighbourhood map

Pins sit at the centre of each neighbourhood (approximate) and list the venues in that area. Each venue's **Directions** button opens exact directions in Google Maps. "Find gems near me" works out the closest neighbourhood in the browser; the location is never sent anywhere. If the map library can't load, the neighbourhood list below it still works. Map tiles: OpenStreetMap contributors, CARTO.

## Events carousel auto-scroll

Advances every few seconds. It pauses on hover, focus, touch and when off-screen, there is a pause button, and it's switched off for visitors who prefer reduced motion.

## Weekly events update

Each week the dated events in `events.json` are refreshed from public listing pages (MOOKH, Hustle, Ticketsasa, KenyaBuzz). Each event keeps its `ticket_url`, its poster `image` (linked from the organiser's page, not copied) and a `source` that shows as "Tickets via …" on the card. Past events drop off automatically; weekly venue nights fill the remaining slots.

## Venue menus
`gemMenus` in `script.js` (venue id → `{highlights, url?, file?}`) shows a "Menu highlights" block in the venue modal. Add a `url` (menu page/Instagram) or drop a PDF/image in `menus/` and set `file: 'menus/name.pdf'` to get a "View full menu" button. Venues without an entry show nothing.

**Rule:** every events carousel entry must have a valid `ticket_url` (http/https). Entries without one are skipped, so every card has a "Get tickets" button. Weekly venue nights without an online ticket page belong on the venue cards, not the carousel; a weekly entry with a `ticket_url` still works.
