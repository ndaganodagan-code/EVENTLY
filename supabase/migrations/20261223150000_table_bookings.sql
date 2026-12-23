-- Table booking with a minimum deposit.
-- Organizers (or admins) add table types to an event. Members reserve one by paying a deposit
-- of at least min_deposit; the balance is paid at the venue. Members never write bookings directly:
-- the "table-booking" edge function calls reserve_table() and settle_booking() with the service key.

create table public.event_tables (
  id uuid primary key default gen_random_uuid(),
  event_slug text not null references public.events (slug) on delete cascade,
  name text not null check (char_length(name) between 2 and 60),
  details text not null default '' check (char_length(details) <= 200),
  seats int not null check (seats between 1 and 100),
  price int not null check (price between 500 and 100000000),              -- UGX, whole table
  min_deposit int not null check (min_deposit >= 500),                     -- UGX; 500 is the smallest mobile money collection
  quantity int not null check (quantity between 1 and 500),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (min_deposit <= price)
);
create index event_tables_event_idx on public.event_tables (event_slug);
create trigger event_tables_touch before update on public.event_tables
  for each row execute function public.touch_updated_at();

create type public.booking_status as enum ('pending', 'confirmed', 'failed', 'refund_due', 'refunded');

create table public.table_bookings (
  id uuid primary key default gen_random_uuid(),                           -- also the payment reference
  code text not null unique,
  table_id uuid not null references public.event_tables (id) on delete restrict,
  event_slug text not null references public.events (slug) on delete restrict,
  user_id uuid references public.profiles (id) on delete set null,         -- the payment record outlives the account
  name text not null check (char_length(name) between 2 and 60),
  phone text not null check (phone ~ '^2567[0-9]{8}$'),
  guests int not null check (guests >= 1),
  table_name text not null,                                                -- name and price as they were when booked
  price int not null,
  deposit int not null check (deposit >= 500 and deposit <= price),
  status public.booking_status not null default 'pending',
  status_note text,
  test boolean not null default false,                                     -- paid with sandbox keys: no real money moved
  operator_tid text,
  hold_until timestamptz not null default now() + interval '15 minutes',
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index table_bookings_table_idx on public.table_bookings (table_id, status);
create index table_bookings_event_idx on public.table_bookings (event_slug);
create index table_bookings_user_idx on public.table_bookings (user_id);
create trigger table_bookings_touch before update on public.table_bookings
  for each row execute function public.touch_updated_at();

-- ---------- Who can see and change what ----------
create function public.runs_event(event text) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_admin() or exists (
    select 1 from events e join profiles p on p.id = e.submitted_by
    where e.slug = event and e.submitted_by = auth.uid() and not p.suspended);
$$;
revoke execute on function public.runs_event(text) from public;
grant execute on function public.runs_event(text) to anon, authenticated;

alter table public.event_tables enable row level security;
alter table public.table_bookings enable row level security;
revoke all on public.event_tables, public.table_bookings from anon, authenticated;
grant select on public.event_tables to anon, authenticated;
grant insert, update on public.event_tables to authenticated;
grant select on public.table_bookings to authenticated;

create policy "read tables on live events" on public.event_tables for select
  using ((active and exists (select 1 from public.events e where e.slug = event_slug and e.review = 'approved' and not e.removed))
         or public.runs_event(event_slug));
create policy "organizers add tables" on public.event_tables for insert to authenticated
  with check (public.runs_event(event_slug));
create policy "organizers edit tables" on public.event_tables for update to authenticated
  using (public.runs_event(event_slug)) with check (public.runs_event(event_slug));
create policy "own bookings, organizer or admin" on public.table_bookings for select to authenticated
  using (user_id = auth.uid() or public.runs_event(event_slug));

-- ---------- Availability ----------
create function public.tables_taken(t uuid) returns int
language sql stable security definer set search_path = public as $$
  select count(*)::int from table_bookings b
  where b.table_id = t and (b.status = 'confirmed' or (b.status = 'pending' and b.hold_until > now()));
$$;
revoke execute on function public.tables_taken(uuid) from public, anon, authenticated;

create function public.table_options(event text)
returns table (id uuid, name text, details text, seats int, price int, min_deposit int, tables_left int)
language sql stable security definer set search_path = public as $$
  select t.id, t.name, t.details, t.seats, t.price, t.min_deposit, greatest(0, t.quantity - public.tables_taken(t.id))
  from event_tables t join events e on e.slug = t.event_slug
  where t.event_slug = event and t.active and e.review = 'approved' and not e.removed
    and e.status = 'scheduled' and e.recurring is null and e.start_at > now()
  order by t.price, t.name;
$$;
revoke execute on function public.table_options(text) from public;
grant execute on function public.table_options(text) to anon, authenticated;

-- ---------- Called by the edge function only ----------
create function public.reserve_table(p_user uuid, p_table uuid, p_name text, p_phone text, p_guests int, p_deposit int)
returns public.table_bookings
language plpgsql security definer set search_path = public as $$
declare
  t event_tables; e events; b table_bookings; c text;
  abc constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
begin
  if not exists (select 1 from profiles where id = p_user and not suspended) then raise exception 'BOOK:This account cannot book tables.'; end if;
  select * into t from event_tables where id = p_table for update;         -- one booking at a time per table type
  if not found or not t.active then raise exception 'BOOK:This table is no longer offered.'; end if;
  select * into e from events where slug = t.event_slug;
  if e.review <> 'approved' or e.removed or e.status <> 'scheduled' or e.recurring is not null then raise exception 'BOOK:This event is not taking table bookings.'; end if;
  if e.start_at <= now() then raise exception 'BOOK:Bookings closed when the event started.'; end if;
  if p_guests is null or p_guests < 1 or p_guests > t.seats then raise exception 'BOOK:This table seats up to % people.', t.seats; end if;
  if p_deposit is null or p_deposit < t.min_deposit then raise exception 'BOOK:The minimum deposit for this table is UGX %.', to_char(t.min_deposit, 'FM999,999,999'); end if;
  if p_deposit > t.price then raise exception 'BOOK:The deposit cannot be more than the table price.'; end if;
  -- Serialise one member's attempts so a double tap cannot start two payments.
  perform pg_advisory_xact_lock(hashtextextended(p_user::text, 0));
  if exists (select 1 from table_bookings where user_id = p_user and status = 'pending' and hold_until > now()) then
    raise exception 'BOOK:You already have a payment waiting. Approve it on your phone, or wait a few minutes and try again.';
  end if;
  if (select count(*) from table_bookings where user_id = p_user and status = 'failed' and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'BOOK:Too many attempts. Please try again in an hour.';                       -- each attempt sends a prompt to a phone
  end if;
  if public.tables_taken(t.id) >= t.quantity then raise exception 'BOOK:Sorry, the last one was just taken. Choose another table.'; end if;
  loop
    select 'EV-' || string_agg(substr(abc, 1 + floor(random() * length(abc))::int, 1), '') into c from generate_series(1, 6);
    exit when not exists (select 1 from table_bookings where code = c);
  end loop;
  insert into table_bookings (code, table_id, event_slug, user_id, name, phone, guests, table_name, price, deposit)
  values (c, t.id, t.event_slug, p_user, trim(p_name), p_phone, p_guests, t.name, t.price, p_deposit)
  returning * into b;
  return b;
end;
$$;

-- Records the payment provider's final answer. Safe to call more than once.
create function public.settle_booking(p_booking uuid, p_paid boolean, p_amount int, p_operator_tid text, p_note text, p_test boolean)
returns public.table_bookings
language plpgsql security definer set search_path = public as $$
declare
  b table_bookings; t event_tables; e events; ok boolean;
begin
  select * into b from table_bookings where id = p_booking;
  if not found then raise exception 'BOOK:Booking not found.'; end if;
  select * into t from event_tables where id = b.table_id for update;      -- same lock order as reserve_table
  select * into b from table_bookings where id = p_booking for update;
  if b.status not in ('pending', 'failed') then return b; end if;
  if not p_paid then
    if b.status = 'pending' then
      update table_bookings set status = 'failed', status_note = left(p_note, 200) where id = b.id returning * into b;
    end if;
    return b;
  end if;

  select * into e from events where slug = b.event_slug;
  -- A payment can land after the hold ran out: keep the booking only if a table is still free.
  ok := coalesce(p_amount, 0) = b.deposit and e.status <> 'cancelled' and not e.removed
        and (case when b.status = 'pending' and b.hold_until > now() then true else public.tables_taken(t.id) < t.quantity end);
  update table_bookings set
    status = case when ok then 'confirmed'::booking_status else 'refund_due'::booking_status end,
    status_note = case when ok then null
                       when coalesce(p_amount, 0) <> b.deposit then 'Paid UGX ' || coalesce(p_amount, 0) || ', expected UGX ' || b.deposit
                       else 'Payment arrived after the table was gone' end,
    operator_tid = p_operator_tid, test = p_test, paid_at = now()
  where id = b.id returning * into b;

  if b.user_id is not null then
    insert into notifications (user_id, title, body, link) values (b.user_id,
      case when ok then 'Table booked' else 'Deposit to be refunded' end,
      case when ok then 'Table booked: ' || b.table_name || ' at ' || e.title || '. Your booking code is ' || b.code || '.'
           else 'We received your deposit for ' || e.title || ' but could not keep the table. Evently will refund you. Code ' || b.code || '.' end,
      '#my-events');
  end if;
  if ok and e.submitted_by is not null and e.submitted_by is distinct from b.user_id then
    insert into notifications (user_id, title, body, link) values (e.submitted_by, 'New table booking',
      'New table booking: ' || b.table_name || ' at ' || e.title || ' for ' || b.guests || ', ' || b.name || ' (' || b.code || ').', '#organizers');
  end if;
  return b;
end;
$$;
revoke execute on function public.reserve_table(uuid, uuid, text, text, int, int) from public, anon, authenticated;
revoke execute on function public.settle_booking(uuid, boolean, int, text, text, boolean) from public, anon, authenticated;
grant execute on function public.reserve_table(uuid, uuid, text, text, int, int) to service_role;
grant execute on function public.settle_booking(uuid, boolean, int, text, text, boolean) to service_role;
grant select on public.table_bookings, public.event_tables, public.events to service_role;

-- ---------- Refunds (sent by hand; this keeps the record) ----------
create function public.admin_booking(p_booking uuid, p_action text) returns public.table_bookings
language plpgsql security definer set search_path = public as $$
declare b table_bookings;
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  if p_action = 'cancel' then
    update table_bookings set status = 'refund_due', status_note = 'Cancelled by Evently' where id = p_booking and status = 'confirmed' returning * into b;
  elsif p_action = 'refunded' then
    update table_bookings set status = 'refunded' where id = p_booking and status = 'refund_due' returning * into b;
  else raise exception 'unknown action'; end if;
  if b.id is null then raise exception 'That booking has already changed. Reload and check it.'; end if;
  insert into audit_log (actor, action, target) values (auth.uid(), case p_action when 'cancel' then 'Cancelled table booking' else 'Marked deposit refunded' end, b.code);
  if b.user_id is not null then
    insert into notifications (user_id, title, body, link) values (b.user_id, 'Table booking',
      case p_action when 'cancel' then 'Your table booking ' || b.code || ' was cancelled. Your deposit will be refunded.'
                    else 'Your deposit for booking ' || b.code || ' has been refunded.' end, '#my-events');
  end if;
  return b;
end;
$$;
revoke execute on function public.admin_booking(uuid, text) from public, anon;
grant execute on function public.admin_booking(uuid, text) to authenticated;

-- A cancelled event means every paid deposit is owed back.
create function public.refund_cancelled_event() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'cancelled' and old.status <> 'cancelled' then
    with due as (
      update table_bookings set status = 'refund_due', status_note = 'Event cancelled'
      where event_slug = new.slug and status = 'confirmed' returning user_id, code)
    insert into notifications (user_id, title, body, link)
    select user_id, 'Deposit to be refunded', new.title || ' was cancelled. Your table deposit will be refunded. Code ' || code || '.', '#my-events'
    from due where user_id is not null;
  end if;
  return new;
end;
$$;
create trigger refund_cancelled_event after update of status on public.events
  for each row execute function public.refund_cancelled_event();
revoke execute on function public.refund_cancelled_event() from public, anon, authenticated;
