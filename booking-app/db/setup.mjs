// Creates the bookings table in the database DATABASE_URL points to.
// Run it with: npm run db:setup (it reads DATABASE_URL from .env.local).

import { readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Set DATABASE_URL in .env.local first.");
  process.exit(1);
}

const sql = neon(url);
const setup = await readFile(new URL("./bookings.sql", import.meta.url), "utf8");
await sql.query(setup);

const [{ count }] = await sql`select count(*)::int as count from bookings`;
console.log(`The bookings table is ready. It holds ${count} booking(s).`);
