import { CUSTOM_STYLE } from "./options";

// An inspo pic a client uploads. The browser shrinks it first, so a normal
// photo arrives well under the limit.
export type InspoPhoto = { type: string; bytes: Uint8Array };

export const MAX_PHOTO_BYTES = 3 * 1024 * 1024;

// Reads the file's first bytes to tell what it really is. The type a browser
// reports can be anything, and the owner's browser will open this file.
function photoType(bytes: Uint8Array): string | null {
  const starts = (...values: number[]) =>
    values.every((value, index) => bytes[index] === value);
  const text = (from: number, to: number) =>
    String.fromCharCode(...bytes.slice(from, to));

  if (starts(0xff, 0xd8, 0xff)) return "image/jpeg";
  if (starts(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) {
    return "image/png";
  }
  if (text(0, 4) === "RIFF" && text(8, 12) === "WEBP") return "image/webp";
  return null;
}

// Returns the photo to save, or a message for the client.
export function checkPhoto(
  bytes: Uint8Array | null,
  style: string,
): { photo: InspoPhoto | null; error?: string } {
  if (!bytes) {
    if (style === CUSTOM_STYLE) {
      return {
        photo: null,
        error: "Custom styles need an inspo pic, so she can see the style.",
      };
    }
    return { photo: null };
  }
  if (bytes.length > MAX_PHOTO_BYTES) {
    return { photo: null, error: "That photo is too big. Try a screenshot." };
  }

  const type = photoType(bytes);
  if (!type) {
    return { photo: null, error: "Use a JPEG, PNG or WebP photo." };
  }
  return { photo: { type, bytes } };
}
