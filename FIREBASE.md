# Evently back end (Firebase)

Firebase project: `evently-uganda` (Firestore in `africa-south1`, Google and email sign-in). The website itself is hosted on Vercel.

| File | What it does |
|---|---|
| `firestore.rules` | Who may read and change what. The website has no other protection, so change it with care |
| `firestore.indexes.json` | Indexes the site's queries need |
| `functions/` | Table deposits through Nylon Pay. Needs the Blaze plan, not deployed yet |
| `Evently/cloud.js` | The website's side of it |

## What is stored

| Collection | Holds |
|---|---|
| `events` | Every listing. `house: true` are Evently's own, the rest come from organizers and start as `review: "pending"` |
| `event_edits` | Changes an organizer made to an approved event, waiting for an admin. The approved version stays live until then. Cancelling or reinstating an event takes effect straight away |
| `categories`, `venues`, `deals` | The catalogue |
| `profiles/{uid}` | One per account: party name, role, favourites, followed places, and what they last saw. `notifications` sits underneath |
| `attendance`, `reviews` | Going / interested and ratings, one per member per event (`<event>__<uid>`) |
| `stats/all` | Public totals per event: `v` views, `s` shares, `g` going, `i` interested, `f` favourites |
| `posters` | Posters organizers upload, shrunk to fit in the database |
| `reports`, `audit_log` | Messages and reports, and a record of admin actions |
| `event_tables`, `table_bookings` | Tables on offer, and bookings with their deposits |

## Adding or changing listings

`Evently/data.js` is still where Evently's own listings are added. The database only sends visitors what changed after `ASOF` in `cloud.js`,
which keeps the free plan's daily reads low. New listings in `data.js` get their database entry the next time an admin opens the site.
Until then people can see them but not save or rate them. An admin's edit on the site wins over `data.js`.

## Notifications

Each member's own browser works out what changed since their last visit (cancelled, moved, new at a followed place, submission approved) and saves it to their notifications.

## Publishing changes

    npx firebase-tools deploy --only firestore

## Switching on table deposits

1. Upgrade the project to the Blaze plan in the Firebase console.
2. `npx firebase-tools functions:secrets:set NYLONPAY_API_KEY`, then the same for `NYLONPAY_API_SECRET` and `NYLONPAY_WEBHOOK_SECRET`.
3. `npx firebase-tools deploy --only functions`
4. In Nylon Pay, set the webhook address to `https://africa-south1-evently-uganda.cloudfunctions.net/tableBooking`.
5. Set `TABLES_ON` to `true` in `Evently/cloud.js`.

## Testing

`npx firebase-tools emulators:exec --only firestore "npm test --prefix functions"`
