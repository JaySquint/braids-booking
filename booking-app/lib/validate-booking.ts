import { HAIR, LENGTHS, SIZES, STYLES } from "./options";

// What the client fills in.
export type BookingRequest = {
  style: string;
  size: string;
  length: string;
  hair: string;
  prep: string[]; // the PREP items the client ticked
  inspo: string; // a link, or empty
  date: string; // "2026-12-20"
  time: string; // "10:30"
  name: string;
  contact: string;
  notes: string;
};

export type BookingErrors = Partial<Record<keyof BookingRequest, string>>;

// The current New York time as "2026-12-15T10:30". A hosted server usually
// runs on UTC, so we have to ask for the partner's time zone.
export function nowInNewYork(): string {
  return new Date()
    .toLocaleString("sv-SE", { timeZone: "America/New_York" })
    .slice(0, 16)
    .replace(" ", "T");
}

// Returns one message per bad field. An empty object means the request is OK.
// The browser checks fields too, but anyone can skip the browser, so the
// server always runs this.
export function validateBooking(
  request: BookingRequest,
  now: string,
): BookingErrors {
  const errors: BookingErrors = {};

  if (!STYLES.some((style) => style.name === request.style)) {
    errors.style = "Pick a style.";
  }
  if (!SIZES.includes(request.size)) errors.size = "Pick a size.";
  if (!LENGTHS.includes(request.length)) errors.length = "Pick a length.";
  if (!HAIR.includes(request.hair)) errors.hair = "Pick who supplies the hair.";

  // The owner will click this link, so only allow ordinary web addresses.
  if (request.inspo && !/^https?:\/\/\S+$/i.test(request.inspo)) {
    errors.inspo = "Paste the full link, starting with https://";
  } else if (request.inspo.length > 500) {
    errors.inspo = "That link is too long.";
  }

  const isRealDate =
    /^\d{4}-\d{2}-\d{2}$/.test(request.date) &&
    !Number.isNaN(Date.parse(request.date));
  const isRealTime = /^([01]\d|2[0-3]):[0-5]\d$/.test(request.time);

  if (!isRealDate) errors.date = "Pick a date.";
  if (!isRealTime) errors.time = "Pick a time.";
  // Text in this format sorts in time order, so a plain comparison works.
  if (isRealDate && isRealTime && `${request.date}T${request.time}` <= now) {
    errors.date = "Pick a date and time in the future.";
  }

  if (!request.name) errors.name = "Enter your name.";
  else if (request.name.length > 80) errors.name = "Use 80 characters or fewer.";

  if (!request.contact) {
    errors.contact = "Enter a phone number or Instagram handle.";
  } else if (request.contact.length > 80) {
    errors.contact = "Use 80 characters or fewer.";
  }

  if (request.notes.length > 500) errors.notes = "Use 500 characters or fewer.";

  return errors;
}
