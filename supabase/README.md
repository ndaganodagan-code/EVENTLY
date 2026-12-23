# Evently database (Supabase)

This folder sets up the Evently back end in Supabase.

- `migrations/20261127000000_init.sql` creates the tables, the access rules and the poster storage.
- `seed.sql` loads the current real events, places, categories and deals. Demo content is left out.
- `make-seed.js` rebuilds `seed.sql` from `Evently/data.js` (`node supabase/make-seed.js`).

## Set it up by hand

1. In Supabase, open your project, then **SQL Editor**, then **New query**.
2. Paste all of `migrations/20261127000000_init.sql` and press **Run**.
3. Open a new query, paste all of `seed.sql` and press **Run**.
4. Sign up on the site once, then make yourself admin in a new query:

   ```sql
   update profiles set role = 'admin'
   where id = (select id from auth.users where email = 'YOUR EMAIL HERE');
   ```

## What the tables are for

| Table | Holds |
|---|---|
| profiles | One row per account: name, role (member, organizer, admin), interests, suspended |
| events | Every listing. Organizer submissions arrive as `review = 'pending'` until an admin approves them |
| categories, venues, deals | The catalogue the site shows |
| saves, attendance, follows | Favourites, going / interested, and followed places, per member |
| event_tables, table_bookings | Tables organizers offer on an event, and members' bookings with the deposit paid |
| notifications | Messages to members, including "New at <place>" when an event at a followed place is approved |
| reports, audit_log | Reports from members, and a record of admin actions |
| event_stats, event_counts() | Anonymous view and share counts, plus public going / interested / saves totals |

## Access rules

- Anyone can read approved events, categories, places, deals and counts.
- Members can only see and change their own favourites, follows, attendance and notifications.
- Members cannot make themselves admin or mark their own events as verified.
- Organizer submissions stay hidden from the public until an admin approves them.
- Only admins can edit any event, suspend accounts, send notifications and read the audit log.
- Evently stores links to official ticket sellers only. It never sells event tickets.
- Organizers add tables to their own events, admins to any event. Only the customer, the organizer and admins can read a booking.
- Nobody can write a booking or mark it paid from the website. Only the `table-booking` function can.

## Table deposits (Nylon Pay)

`functions/table-booking` holds a table for 15 minutes, sends the mobile money prompt, and confirms the booking
once Nylon Pay reports the payment. Refunds and organizer payouts are sent by hand from Nylon Pay.

1. Run `migrations/20261223150000_table_bookings.sql`.
2. Deploy the function with JWT checking off (it checks members itself, and webhooks carry no Supabase token):
   `supabase functions deploy table-booking --no-verify-jwt`
3. In Supabase, **Edge Functions > Secrets**, add `NYLONPAY_API_KEY`, `NYLONPAY_API_SECRET` and `NYLONPAY_WEBHOOK_SECRET`.
   Sandbox keys (`npk_test_...`) work too: those bookings are marked Test and no money moves.
4. In Nylon Pay, set the webhook address to `https://ejrdseczlavbutmwjvyj.supabase.co/functions/v1/table-booking`.
