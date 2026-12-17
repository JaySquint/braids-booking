"use server";

import { revalidatePath } from "next/cache";
import { createBooking, setBookingStatus } from "@/lib/bookings";
import {
  endOwnerSession,
  isOwner,
  startOwnerSession,
} from "@/lib/owner-session";
import { checkPhoto } from "@/lib/inspo-photo";
import { PREP } from "@/lib/options";
import {
  type BookingErrors,
  type BookingRequest,
  nowInNewYork,
  validateBooking,
} from "@/lib/validate-booking";

// These functions run on the server. Forms call them when they're submitted.

export type BookingFormState = {
  sent: boolean;
  errors: BookingErrors;
  values: BookingRequest | null;
};

function readText(form: FormData, field: string): string {
  const value = form.get(field);
  return typeof value === "string" ? value.trim() : "";
}

export async function requestBooking(
  _previous: BookingFormState,
  form: FormData,
): Promise<BookingFormState> {
  const values: BookingRequest = {
    style: readText(form, "style"),
    size: readText(form, "size"),
    length: readText(form, "length"),
    hair: readText(form, "hair"),
    // Checkboxes share one name, so getAll returns every ticked box.
    prep: PREP.filter((item) => form.getAll("prep").includes(item)),
    date: readText(form, "date"),
    time: readText(form, "time"),
    name: readText(form, "name"),
    contact: readText(form, "contact"),
    notes: readText(form, "notes"),
  };

  const upload = form.get("photo");
  const bytes =
    upload instanceof File && upload.size > 0
      ? new Uint8Array(await upload.arrayBuffer())
      : null;
  const { photo, error: photoError } = checkPhoto(bytes, values.style);

  const errors = validateBooking(values, nowInNewYork());
  if (photoError) errors.photo = photoError;
  if (Object.keys(errors).length > 0) return { sent: false, errors, values };

  await createBooking(values, photo);
  return { sent: true, errors: {}, values };
}

export async function signIn(
  _previous: string,
  form: FormData,
): Promise<string> {
  const ok = await startOwnerSession(readText(form, "password"));
  if (!ok) return "That password didn't work. Try again.";
  revalidatePath("/owner");
  return "";
}

export async function signOut(): Promise<void> {
  await endOwnerSession();
  revalidatePath("/owner");
}

export async function decideBooking(form: FormData): Promise<void> {
  // Hiding the buttons isn't protection: anyone can call this function
  // directly, so it checks for itself. Reloading the page shows the sign-in
  // form if her session has run out.
  if (!(await isOwner())) {
    revalidatePath("/owner");
    return;
  }

  const status = readText(form, "status");
  if (status !== "approved" && status !== "declined") return;

  await setBookingStatus(readText(form, "id"), status);
  revalidatePath("/owner");
}
