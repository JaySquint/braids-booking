// Creates or updates the bookings table in the database DATABASE_URL points to.
// Run it with: npm run db:setup (it reads DATABASE_URL from .env.local).

import { readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Set DATABASE_URL in .env.local first.");
  process.exit(1);
}

const sql = neon(url);
const setup = await readFile(
  new URL("./bookings.sql", import.meta.url),
  "utf8",
);

// The database takes one statement at a time, so split the file at each ";"
// that ends a line.
const statements = setup
  .split(/;\s*$/m)
  .map((statement) => statement.replace(/^\s*--.*$/gm, "").trim())
  .filter(Boolean);
for (const statement of statements) await sql.query(statement);

const [{ count }] = await sql`select count(*)::int as count from bookings`;
console.log(`The bookings table is ready. It holds ${count} booking(s).`);
