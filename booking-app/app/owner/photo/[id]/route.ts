import { getPhoto } from "@/lib/bookings";
import { isOwner } from "@/lib/owner-session";

// Sends one booking's inspo pic, only to the signed-in owner.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isOwner())) return new Response("Not found", { status: 404 });

  const { id } = await params;
  const photo = await getPhoto(id);
  if (!photo) return new Response("Not found", { status: 404 });

  return new Response(new Blob([photo.bytes as Uint8Array<ArrayBuffer>]), {
    headers: {
      // The type was read from the file itself (lib/inspo-photo.ts).
      "Content-Type": photo.type,
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'",
      // Client photos are private: no shared caches.
      "Cache-Control": "private, no-store",
    },
  });
}
