"use client";

import { useEffect, useState } from "react";

// Phone photos are often 3 to 8 MB. Shrinking them here keeps uploads fast
// on mobile data and under the server's limit.
const LONGEST_SIDE = 1600;
const UPLOAD_LIMIT = 3 * 1024 * 1024; // matches lib/inspo-photo.ts
const SAFE_TYPES = ["image/jpeg", "image/png", "image/webp"];

async function shrinkPhoto(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(
    1,
    LONGEST_SIDE / Math.max(bitmap.width, bitmap.height),
  );
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((done) =>
    canvas.toBlob(done, "image/jpeg", 0.85),
  );
  if (!blob) throw new Error("Could not shrink the photo.");
  return new File([blob], "inspo.jpg", { type: "image/jpeg" });
}

export type PickedPhoto = { file: File; preview: string };

// The chosen photo lives in React state, not in the file box, so it stays
// picked if the server sends the form back with an error.
export function PhotoPicker({
  photo,
  onChange,
  required,
  serverError,
}: {
  photo: PickedPhoto | null;
  onChange: (photo: PickedPhoto | null) => void;
  required: boolean;
  serverError?: string;
}) {
  const [problem, setProblem] = useState("");
  const [working, setWorking] = useState(false);

  // Free the preview's memory when the photo changes or the form goes away.
  useEffect(() => {
    return () => {
      if (photo) URL.revokeObjectURL(photo.preview);
    };
  }, [photo]);

  async function pick(event: React.ChangeEvent<HTMLInputElement>) {
    const original = event.target.files?.[0];
    event.target.value = ""; // so picking the same photo again still works
    if (!original) return;

    setProblem("");
    setWorking(true);
    let file: File;
    try {
      file = await shrinkPhoto(original);
    } catch {
      // Some browsers can't open every format. Send the original if the
      // server can take it.
      if (!SAFE_TYPES.includes(original.type) || original.size > UPLOAD_LIMIT) {
        setWorking(false);
        setProblem("Couldn't open that photo. Try a screenshot of it.");
        return;
      }
      file = original;
    }
    setWorking(false);
    onChange({ file, preview: URL.createObjectURL(file) });
  }

  return (
    <fieldset>
      <legend>
        Inspo pic {required ? "(required for Custom)" : "(optional)"}
      </legend>
      <p className="hint">
        {required
          ? "Show her the style you want. A screenshot works."
          : "Love a look? Add a photo of it. A screenshot works."}
      </p>
      {photo && (
        // A local preview of the client's own photo, so next/image adds nothing.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photo.preview}
          alt="Your inspo pic"
          className="photo-preview"
        />
      )}
      <div className="photo-actions">
        <label className="photo-button">
          {working ? "Opening…" : photo ? "Change photo" : "Add a photo"}
          <input
            type="file"
            accept="image/*"
            onChange={pick}
            disabled={working}
          />
        </label>
        {photo && (
          <button type="button" onClick={() => onChange(null)}>
            Remove
          </button>
        )}
      </div>
      {(problem || serverError) && (
        <span className="error" role="alert">
          {problem || serverError}
        </span>
      )}
    </fieldset>
  );
}
