"use client";

import { useActionState, useState } from "react";
import { formatWhen } from "@/lib/format-when";
import {
  CUSTOM_STYLE,
  HAIR,
  LENGTHS,
  PREP,
  SIZES,
  STYLES,
} from "@/lib/options";
import { type BookingFormState, requestBooking } from "./actions";
import { BraidArt } from "./braid-art";
import { type PickedPhoto, PhotoPicker } from "./photo-picker";

const EMPTY: BookingFormState = { sent: false, errors: {}, values: null };

export function BookingForm() {
  // state is whatever requestBooking last returned.
  // pending is true while the server is working.
  const [state, formAction, pending] = useActionState(requestBooking, EMPTY);
  const { errors, values } = state;
  // Which style is picked, so a Custom style can ask for its photo.
  const [chosenStyle, setChosenStyle] = useState("");
  const [photo, setPhoto] = useState<PickedPhoto | null>(null);
  // Hides the server's photo message once the client picks another photo.
  const [photoChanged, setPhotoChanged] = useState(false);

  function changePhoto(next: PickedPhoto | null) {
    setPhoto(next);
    setPhotoChanged(true);
  }

  // The photo isn't in a named field, so add it to what the form sends.
  function send(form: FormData) {
    if (photo) form.set("photo", photo.file);
    setPhotoChanged(false);
    formAction(form);
  }

  if (state.sent && values) {
    return (
      <section className="sent" role="status">
        <h2>Request sent</h2>
        <p>
          {values.style}, {formatWhen(values.date, values.time)}.
        </p>
        <p>
          This isn&apos;t confirmed yet. You&apos;ll hear back at{" "}
          {values.contact}.
        </p>
      </section>
    );
  }

  return (
    <form action={send} noValidate>
      <fieldset
        onChange={(event) => {
          const target: EventTarget = event.target; // the radio that changed
          if (target instanceof HTMLInputElement) setChosenStyle(target.value);
        }}
      >
        <legend>Style</legend>
        <div className="styles">
          {STYLES.map((style) => (
            <label key={style.name} className="style-card">
              <input
                type="radio"
                name="style"
                value={style.name}
                defaultChecked={values?.style === style.name}
              />
              <BraidArt
                strands={style.strands}
                twisted={style.twisted}
                mixed={style.mixed}
              />
              <span>{style.name}</span>
            </label>
          ))}
        </div>
        <FieldError message={errors.style} />
      </fieldset>

      <Choices
        legend="Size"
        name="size"
        options={SIZES}
        chosen={values?.size}
        error={errors.size}
      />
      <Choices
        legend="Length"
        name="length"
        options={LENGTHS}
        chosen={values?.length}
        error={errors.length}
      />
      <Choices
        legend="Braiding hair"
        name="hair"
        options={HAIR}
        chosen={values?.hair}
        error={errors.hair}
      />

      <fieldset>
        <legend>My hair will arrive</legend>
        <p className="hint">
          Tick all that apply. If it won&apos;t be ready, that&apos;s OK. Your
          appointment will take longer, and washing and detangling is an add-on
          service.
        </p>
        <div className="choices">
          {PREP.map((item) => (
            <label key={item} className="choice">
              <input
                type="checkbox"
                name="prep"
                value={item}
                defaultChecked={values?.prep.includes(item)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <PhotoPicker
        photo={photo}
        onChange={changePhoto}
        required={chosenStyle === CUSTOM_STYLE}
        serverError={photoChanged ? undefined : errors.photo}
      />

      <div className="pair">
        <label>
          Date
          <input type="date" name="date" defaultValue={values?.date} />
          <FieldError message={errors.date} />
        </label>
        <label>
          Time
          <input type="time" name="time" defaultValue={values?.time} />
          <FieldError message={errors.time} />
        </label>
      </div>

      <label>
        Your name
        <input name="name" autoComplete="name" defaultValue={values?.name} />
        <FieldError message={errors.name} />
      </label>
      <label>
        Phone number or Instagram
        <input name="contact" defaultValue={values?.contact} />
        <FieldError message={errors.contact} />
      </label>
      <label>
        Anything else? (optional)
        <textarea name="notes" rows={3} defaultValue={values?.notes} />
        <FieldError message={errors.notes} />
      </label>

      {Object.keys(errors).length > 0 && (
        <FieldError message="Not sent yet. Fix the answers marked in red above." />
      )}
      <button type="submit" className="primary" disabled={pending}>
        {pending ? "Sending…" : "Request appointment"}
      </button>
    </form>
  );
}

function Choices({
  legend,
  name,
  options,
  chosen,
  error,
}: {
  legend: string;
  name: string;
  options: string[];
  chosen?: string;
  error?: string;
}) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="choices">
        {options.map((option) => (
          <label key={option} className="choice">
            <input
              type="radio"
              name={name}
              value={option}
              defaultChecked={chosen === option}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      <FieldError message={error} />
    </fieldset>
  );
}

function FieldError({ message }: { message?: string }) {
  return message ? (
    <span className="error" role="alert">
      {message}
    </span>
  ) : null;
}
