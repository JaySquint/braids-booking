# Booking app

Requires Node.js 20.9 or newer. Run these from this folder:

1. Create a free Neon Postgres database (in Vercel: Storage > Create Database > Neon) and copy its `DATABASE_URL`
2. `npm install`
3. `cp .env.example .env.local`, then set the two values in `.env.local`
4. `npm run db:setup` to create the bookings table
5. `npm run dev`
6. Open `http://localhost:3000` to book, and `http://localhost:3000/owner` to approve
