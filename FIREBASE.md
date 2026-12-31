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
| `ticket_types` | Tickets an organizer sells for an event |
| `ticket_orders`, `tickets` | One order per payment, and one ticket per person. The ticket's id is the code in its QR |
| `ticket_stock`, `ticket_buyers` | How many are sold or held, and limits on payment attempts. Only the server reads these |

## Adding or changing listings

`Evently/data.js` is still where Evently's own listings are added. The database only sends visitors what changed after `ASOF` in `cloud.js`,
which keeps the free plan's daily reads low. New listings in `data.js` get their database entry the next time an admin opens the site.
Until then people can see them but not save or rate them. An admin's edit on the site wins over `data.js`.

## Notifications

Each member's own browser works out what changed since their last visit (cancelled, moved, new at a followed place, submission approved) and saves it to their notifications.

## Emails and app notifications

Admins send them from **Admin > Emails and notifications**. `api/messages.js` runs on Vercel, not Firebase, so the free Spark plan is enough. It has no
Google key: it acts with the signed-in admin's own token, so `firestore.rules` still decide everything.

| Collection | Holds |
|---|---|
| `push_subs` | One per device that turned notifications on |
| `email_optouts` | Unsubscribe links that were used |
| `messages` | What was sent, by whom, and how many arrived |
| `settings/messages` | `auto: false` stops the alerts for new events |

New events send one notification when an admin approves them, or when an admin's visit adds new `data.js` listings to the database.

Vercel environment variables (project `evently-uganda`): `VAPID_PUBLIC_KEY` and `VAPID_PRIVATE_KEY` for notifications, `RESEND_API_KEY` for email, and optionally
`EMAIL_FROM`. Don't change the VAPID keys: every device would have to turn notifications on again, and old unsubscribe links would stop working.

## Tickets

`api/tickets.js` runs on Vercel, so the free Spark plan is enough. A buyer picks tickets and approves a Nylon Pay request on their phone. When Nylon Pay
confirms the money, one step marks the order paid and makes a ticket per person, each with its own code. The buyer gets one email with a PDF per ticket, and
sees the QR codes in My Events. Organizers sell and check tickets under **For organizers > Tickets**, admins under **Admin > Tickets**. A code lets one person in once.

On the Add event form, paid events choose who sells the tickets, saved as `price.sell`: `evently`, `link` (the organizer's own page) or `door`. With `evently`, the
tickets go on sale when an admin approves the event. Choosing another way later takes them off sale once an admin approves the change. The `evently` choice only shows while sales are open to that person.

Evently receives all the money. Refunds and organizer payouts are sent by hand from Nylon Pay.

### Switching on

1. Publish `firestore.rules` (see below).
2. In Vercel (project `evently-uganda`, production) add:
   - `NYLONPAY_API_KEY` and `NYLONPAY_API_SECRET`
   - `FIREBASE_SERVICE_ACCOUNT`: the whole file from Firebase console > Project settings > Service accounts > Generate new private key. It gives full access to the database, so never put it in this repository
3. In Nylon Pay, set the webhook address to `https://eventlyug.online/api/tickets`.
4. Redeploy. Admins can now buy test tickets with sandbox keys. Nobody else sees them.
5. To sell for real: replace the two Nylon Pay keys with live ones, add `TICKETS_LIVE` = `1`, and redeploy.

Resend's free plan sends 100 emails a day, one per order. If an email fails, the tickets are still in My Events and "Email again" sends them.

## Publishing changes

    npx firebase-tools deploy --only firestore

## Switching on table deposits

1. Upgrade the project to the Blaze plan in the Firebase console.
2. `npx firebase-tools functions:secrets:set NYLONPAY_API_KEY`, then the same for `NYLONPAY_API_SECRET` and `NYLONPAY_WEBHOOK_SECRET`.
3. `npx firebase-tools deploy --only functions`
4. In Nylon Pay, set the webhook address to `https://africa-south1-evently-uganda.cloudfunctions.net/tableBooking`.
5. Set `TABLES_ON` to `true` in `Evently/cloud.js`.

## Testing

`npx firebase-tools emulators:exec --only firestore "node --test api/_lib/messages.test.js"`

`npx firebase-tools emulators:exec --only firestore "node --test api/_lib/tickets.test.js"`

`npx firebase-tools emulators:exec --only firestore "npm test --prefix functions"`
