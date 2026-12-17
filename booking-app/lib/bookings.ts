import { neon } from "@neondatabase/serverless";
import type { BookingRequest } from "./validate-booking";

// The only file that knows where bookings are stored: a table in a Neon
// Postgres database. db/bookings.sql creates that table.

export type BookingStatus = "pending" | "approved" | "declined";

export type Booking = BookingRequest & {
  id: string;
  status: BookingStatus;
};

// The connection string can read every booking, so this file must only run
// on the server. Never give DATABASE_URL a NEXT_PUBLIC_ name.
function database() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Set DATABASE_URL first.");
  return neon(url);
}

export async function listBookings(): Promise<Booking[]> {
  // Read the date and time back as text ("2027-01-16", "10:00"), the same
  // shape the form sends, so nothing turns them into time-zone-shifted Dates.
  const rows = await database()`
    select id, status, style, size, length, hair, prep, inspo,
           date::text as date, to_char(time, 'HH24:MI') as time,
           name, contact, notes
    from bookings
    order by date, time`;
  return rows as Booking[];
}

export async function createBooking(request: BookingRequest): Promise<void> {
  // The database fills in the id and the "pending" status.
  const { style, size, length, hair, prep, inspo, date, time } = request;
  const { name, contact, notes } = request;
  await database()`
    insert into bookings
      (style, size, length, hair, prep, inspo, date, time, name, contact, notes)
    values
      (${style}, ${size}, ${length}, ${hair}, ${prep}::text[], ${inspo},
       ${date}, ${time}, ${name}, ${contact}, ${notes})`;
}

export async function setBookingStatus(
  id: string,
  status: BookingStatus,
): Promise<void> {
  await database()`update bookings set status = ${status} where id = ${id}`;
}
