import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { BookingRequest } from "./validate-booking";

// The only file that knows where bookings are stored.
// For now that is a JSON file on this computer. Before going live, rewrite
// these three functions to use Supabase. No other file has to change.

export type BookingStatus = "pending" | "approved" | "declined";

export type Booking = BookingRequest & {
  id: string;
  status: BookingStatus;
};

const FILE = path.join(process.cwd(), "data", "bookings.json");

export async function listBookings(): Promise<Booking[]> {
  let text: string;
  try {
    text = await readFile(FILE, "utf8");
  } catch (error) {
    // No file yet means nobody has booked yet. Any other error is real.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }

  const bookings: Booking[] = JSON.parse(text);
  return bookings.sort((a, b) =>
    `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`),
  );
}

async function saveAll(bookings: Booking[]): Promise<void> {
  await mkdir(path.dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify(bookings, null, 2));
}

export async function createBooking(request: BookingRequest): Promise<void> {
  const bookings = await listBookings();
  bookings.push({ ...request, id: randomUUID(), status: "pending" });
  await saveAll(bookings);
}

export async function setBookingStatus(
  id: string,
  status: BookingStatus,
): Promise<void> {
  const bookings = await listBookings();
  await saveAll(
    bookings.map((booking) =>
      booking.id === id ? { ...booking, status } : booking,
    ),
  );
}
