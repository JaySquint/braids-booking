// Turns "2027-01-16" and "10:00" into "Sat, Jan 16 at 10:00 AM".
// Reading and writing the date as UTC stops it from shifting by a day or hour.
export function formatWhen(date: string, time: string): string {
  const when = new Date(`${date}T${time}:00Z`);
  const day = when.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  const clock = when.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  });
  return `${day} at ${clock}`;
}
