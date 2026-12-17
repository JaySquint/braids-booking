import { neon } from "@neondatabase/serverless";
import type { InspoPhoto } from "./inspo-photo";
import type { BookingRequest } from "./validate-booking";

// The only file that knows where bookings are stored: a table in a Neon
// Postgres database. db/bookings.sql creates that table.

export type BookingStatus = "pending" | "approved" | "declined";

export type Booking = BookingRequest & {
  id: string;
  status: BookingStatus;
  hasPhoto: boolean;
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
  // Photos are large, so the list only says whether there is one.
  const rows = await database()`
    select id, status, style, size, length, hair, prep,
           date::text as date, to_char(time, 'HH24:MI') as time,
           name, contact, notes, photo is not null as "hasPhoto"
    from bookings
    order by date, time`;
  return rows as Booking[];
}

export async function createBooking(
  request: BookingRequest,
  photo: InspoPhoto | null,
): Promise<void> {
  // The database fills in the id and the "pending" status.
  const { style, size, length, hair, prep, date, time } = request;
  const { name, contact, notes } = request;
  // The photo travels as hex text, and decode() turns it back into bytes.
  const photoHex = photo ? Buffer.from(photo.bytes).toString("hex") : null;
  await database()`
    insert into bookings
      (style, size, length, hair, prep, date, time, name, contact, notes,
       photo, photo_type)
    values
      (${style}, ${size}, ${length}, ${hair}, ${prep}::text[], ${date},
       ${time}, ${name}, ${contact}, ${notes},
       decode(${photoHex}, 'hex'), ${photo?.type ?? null})`;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function getPhoto(id: string): Promise<InspoPhoto | null> {
  if (!UUID.test(id)) return null;
  const rows = await database()`
    select photo_type as type, encode(photo, 'base64') as data
    from bookings
    where id = ${id} and photo is not null`;
  if (rows.length === 0) return null;
  return {
    type: rows[0].type,
    bytes: new Uint8Array(Buffer.from(rows[0].data, "base64")),
  };
}

export async function setBookingStatus(
  id: string,
  status: BookingStatus,
): Promise<void> {
  if (!UUID.test(id)) return;
  await database()`update bookings set status = ${status} where id = ${id}`;
}
