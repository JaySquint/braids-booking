import { BUSINESS_NAME } from "@/lib/options";
import { BookingForm } from "./booking-form";

export default function HomePage() {
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <h1>{BUSINESS_NAME}</h1>
          <p>Pick your style, choose a time, and send your request.</p>
        </div>
      </header>
      <main className="wrap">
        <BookingForm />
      </main>
    </>
  );
}
