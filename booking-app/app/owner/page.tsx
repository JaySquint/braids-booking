import type { Metadata } from "next";
import { decideBooking, signOut } from "@/app/actions";
import { type Booking, listBookings } from "@/lib/bookings";
import { formatWhen } from "@/lib/format-when";
import { PREP } from "@/lib/options";
import { isOwner } from "@/lib/owner-session";
import { SignInForm } from "./sign-in-form";

export const metadata: Metadata = {
  title: "Appointments",
  robots: { index: false }, // keep this page out of search results
};

export default async function OwnerPage() {
  // Check first, so bookings are never loaded for anyone else.
  if (!(await isOwner())) {
    return (
      <main className="wrap">
        <h1>Owner sign in</h1>
        <SignInForm />
      </main>
    );
  }

  const bookings = await listBookings();

  return (
    <main className="wrap">
      <div className="owner-top">
        <h1>Appointments</h1>
        <form action={signOut}>
          <button type="submit">Sign out</button>
        </form>
      </div>
      <BookingList title="New requests" status="pending" bookings={bookings} />
      <BookingList title="Approved" status="approved" bookings={bookings} />
      <BookingList title="Declined" status="declined" bookings={bookings} />
    </main>
  );
}

// Tells the owner when to plan a longer appointment.
function PrepNote({ done }: { done: string[] }) {
  const missing = PREP.filter((item) => !done.includes(item));
  if (missing.length === 0) return <p>Hair will arrive ready.</p>;
  return (
    <p className="extra-time">
      Plan extra time. Hair won&apos;t be: {missing.join(", ").toLowerCase()}.
    </p>
  );
}

function BookingList({
  title,
  status,
  bookings,
}: {
  title: string;
  status: Booking["status"];
  bookings: Booking[];
}) {
  const matching = bookings.filter((booking) => booking.status === status);

  return (
    <section>
      <h2>
        {title} ({matching.length})
      </h2>
      {matching.length === 0 && <p>Nothing here.</p>}
      <ul className="bookings">
        {matching.map((booking) => (
          <li key={booking.id}>
            <strong>{formatWhen(booking.date, booking.time)}</strong>
            <p>
              {booking.style} · Size: {booking.size} · Length: {booking.length}
            </p>
            <p>Braiding hair: {booking.hair}</p>
            <PrepNote done={booking.prep} />
            {booking.hasPhoto && (
              <a
                href={`/owner/photo/${booking.id}`}
                target="_blank"
                className="inspo-link"
              >
                {/* A private photo behind her sign-in, which next/image
                    can't fetch, so a plain img is right here. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/owner/photo/${booking.id}`}
                  alt={`Inspo pic for ${booking.style}`}
                  className="inspo-thumb"
                  loading="lazy"
                />
                <span>See full inspo pic</span>
              </a>
            )}
            <p>
              {booking.name} · {booking.contact}
            </p>
            {booking.notes && <p>“{booking.notes}”</p>}
            <form action={decideBooking} className="decide">
              <input type="hidden" name="id" value={booking.id} />
              {status !== "approved" && (
                <button
                  type="submit"
                  name="status"
                  value="approved"
                  className="primary"
                >
                  Approve
                </button>
              )}
              {status !== "declined" && (
                <button type="submit" name="status" value="declined">
                  Decline
                </button>
              )}
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
}
